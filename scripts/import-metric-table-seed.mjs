#!/usr/bin/env node
// One-time seed of the reviewed historical US SaaS comps (2020-06 … 2026-05) into
// metric-table/v1 records. The input is a machine-local, Git-ignored snapshot
// (input/feishu-import/: raw export, normalized rows, context corrections); later
// weeks arrive as screenshots through the metric-table Adapter. Records still pass
// the same checks as every other record (pnpm verify:metric-tables).
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { rootDir } from './lib/project.mjs';
import { METRIC_TABLE_PROTOCOL, metricTableFindings, readSeries, updateMetricTables } from './lib/metric-table.mjs';

const args = process.argv.slice(2).filter((arg) => arg !== '--');
const snapshot = path.resolve(rootDir, args[0] || 'input/feishu-import');
const SERIES = 'us-saas-comps-weekly';
const TABLES = {
  tblGGjc5LP5YUaLL: `${SERIES}-2020-06-2025-04`,
  tblJQc3pvfoHOjwu: `${SERIES}-2025-05-2026-05`,
};
// normalized snapshot column → series metric id
const COLUMNS = {
  market_cap_usd_m: 'market_cap', enterprise_value_usd_m: 'enterprise_value', ev_to_ltm_revenue_x: 'ev_ltm_revenue',
  ev_to_ntm_revenue_x: 'ev_ntm_revenue', next_year_revenue_multiple_x: 'ev_next_fy_revenue', ltm_fcf_multiple_x: 'ev_ltm_fcf',
  ntm_fcf_multiple_x: 'ev_ntm_fcf', ltm_revenue_growth: 'revenue_growth_ltm', ntm_revenue_growth: 'revenue_growth_ntm',
  ltm_revenue_usd_m: 'ltm_revenue', gross_margin: 'gross_margin', operating_margin: 'operating_margin',
  fcf_margin_ltm: 'fcf_margin_ltm', fcf_margin_ntm: 'fcf_margin_ntm', rule_of_40_ltm: 'rule_of_40_ltm', rule_of_40_ntm: 'rule_of_40_ntm',
  sm_pct_revenue: 'sm_pct_revenue', rd_pct_revenue: 'rd_pct_revenue', ga_pct_revenue: 'ga_pct_revenue', sbc_pct_revenue: 'sbc_pct_revenue',
  net_revenue_retention: 'net_expansion', gm_adj_payback_months: 'gm_adj_payback', share_price_usd: 'share_price',
  price_perf_week: 'price_change_week', price_perf_30d: 'price_change_30d', price_perf_ytd: 'price_change_ytd',
};

function csvRows(text) {
  const rows = []; let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') quoted = false; else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (ch !== '\r') cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return body.map((values) => Object.fromEntries(head.map((name, index) => [name, values[index] ?? ''])));
}
const round = (value) => Math.round(value * 1e4) / 1e4;

const [series] = (await readSeries(rootDir)).filter((item) => item.id === SERIES);
if (!series) throw new Error(`Missing series ${SERIES}`);
const kind = Object.fromEntries(series.metrics.map((metric) => [metric.id, metric.kind]));
const toSeries = (id, value) => (value === null || value === '' || value === undefined ? null : kind[id] === 'percent' ? round(Number(value) * 100) : round(Number(value)));

const normalized = (await readFile(path.join(snapshot, 'us-saas-comps-weekly.ndjson'), 'utf8')).split('\n').filter(Boolean).map((line) => JSON.parse(line));
const corrections = csvRows(await readFile(path.join(snapshot, 'corrections.csv'), 'utf8'));
const anomalies = csvRows(await readFile(path.join(snapshot, 'anomalies.csv'), 'utf8'));
const manifest = JSON.parse(await readFile(path.join(snapshot, 'manifest.json'), 'utf8'));
const metrics = series.metrics.map((metric) => metric.id);

for (const [table, key] of Object.entries(TABLES)) {
  const raw = await readFile(path.join(snapshot, 'records', `${table}.raw.ndjson`));
  const own = normalized.filter((row) => row.source_table === table).sort((a, b) => a.date.localeCompare(b.date) || a.company.localeCompare(b.company));
  const rows = [], sourceRowIds = [], nullReasons = {};
  const rowOf = new Map();
  for (const item of own) {
    const subject = series.subjects[item.company_raw] || series.subjects[item.company];
    if (!subject) throw new Error(`No series subject for ${item.company_raw}`);
    const values = Object.fromEntries(Object.entries(COLUMNS).map(([column, id]) => [id, toSeries(id, item.metrics[column])]));
    for (const [column, status] of Object.entries(item.status || {})) {
      if (status === 'NM' && values[COLUMNS[column]] === null) (nullReasons.NM ||= []).push([rows.length, COLUMNS[column]]);
    }
    rowOf.set(item.record_id, rows.length);
    rows.push([item.date, subject, ...metrics.map((id) => values[id])]);
    sourceRowIds.push(item.record_id);
  }
  const ownCorrections = corrections
    .filter((item) => item.source_table === table && item.status !== 'unparsed' && rowOf.has(item.record_id))
    .map((item) => {
      const metric = item.metric === '(row)' ? '(row)' : COLUMNS[item.metric];
      const value = item.repaired_value === '' ? null : toSeries(metric, item.repaired_value);
      return { row: rowOf.get(item.record_id), metric, literal: item.literal, value, rule: item.rule, confidence: item.confidence, evidence: item.evidence };
    })
    .sort((a, b) => a.row - b.row || a.metric.localeCompare(b.metric));
  const dropped = corrections.filter((item) => item.source_table === table && item.status === 'dropped')
    .map((item) => ({ sourceRowId: item.record_id, reason: `${item.rule}: ${item.evidence}` }));
  const flags = anomalies.filter((item) => item.source_table === table && rowOf.has(item.record_id))
    .map((item) => ({ row: rowOf.get(item.record_id), metric: 'ev_ltm_revenue', flag: item.flags.split(':')[0], note: item.flags }));
  const dates = rows.map((row) => row[0]).sort();
  const tableInfo = manifest.source.tables.find((item) => item.table_id === table);
  const record = {
    protocol: METRIC_TABLE_PROTOCOL,
    key,
    series: SERIES,
    period: { from: dates[0], to: dates.at(-1) },
    source: {
      medium: 'table-snapshot',
      locator: `input/feishu-import/records/${table}.raw.ndjson`,
      digest: `sha256:${createHash('sha256').update(raw).digest('hex')}`,
      availability: 'local-only',
      publisher: series.publisher.name,
      transcription: `Private team spreadsheet transcription of the weekly ${series.publisher.name} tables (${tableInfo.records} rows), exported ${manifest.pulled_at.slice(0, 10)}`,
    },
    lineage: 'Text cells parsed by the series kinds; unreadable cells repaired from the same row and neighbouring weeks (corrections); spreadsheet formula columns ignored. One-time seed via scripts/import-metric-table-seed.mjs.',
    metrics,
    rows,
    sourceRowIds,
    ...(Object.keys(nullReasons).length ? { nullReasons } : {}),
    ...(flags.length ? { flags } : {}),
    corrections: ownCorrections,
    ...(dropped.length ? { droppedSourceRows: dropped } : {}),
    questions: [],
  };
  // The seed's open within-row findings become explicit flags so review sees them.
  const flagged = new Set(flags.map((flag) => `${flag.row}|${flag.metric}`));
  const index = new Map(rows.map((row, i) => [`${row[0]}|${row[1]}`, i]));
  for (const finding of metricTableFindings(record, series)) {
    const row = index.get(`${finding.date}|${finding.subject}`);
    if (flagged.has(`${row}|${finding.metric}`)) continue;
    (record.flags ||= []).push({ row, metric: finding.metric, flag: 'source_check_finding', note: finding.message });
    flagged.add(`${row}|${finding.metric}`);
  }
  record.flags?.sort((a, b) => a.row - b.row || a.metric.localeCompare(b.metric));
  await writeFile(path.join(rootDir, 'data/metric-tables', `${key}.json`), JSON.stringify(record) + '\n');
  console.log(`${key}: ${rows.length} rows, ${ownCorrections.length} corrections, ${record.flags?.length || 0} flags`);
}
await updateMetricTables(rootDir);
