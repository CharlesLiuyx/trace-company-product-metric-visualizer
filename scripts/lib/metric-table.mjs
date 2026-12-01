// Metric Table: many subjects × many metrics on one date, read from a table
// Source (a weekly comps screenshot) or seeded from a reviewed transcription.
// The series definition (data/metric-tables/series/<id>.json) owns metric
// definitions, printed headers and subject names, so a Source's facts carry only
// the date and the rows exactly as printed. Field format: data/schema/metric-table.md.
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

export const METRIC_TABLE_PROTOCOL = 'metric-table/v1';
export const METRIC_TABLE_SERIES_PROTOCOL = 'metric-table-series/v1';
export const METRIC_TABLE_DIR = 'data/metric-tables';
export const METRIC_TABLE_SERIES_DIR = 'data/metric-tables/series';
export const METRIC_TABLE_PROJECTION = 'data/metric-tables.js';
const KEY = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const KINDS = new Set(['money', 'price', 'percent', 'multiple', 'months']);
const NULL_REASONS = new Set(['NA', 'NM']);

export function metricTableError(message, code = 'METRIC_TABLE_INVALID') {
  return Object.assign(new Error(message), { code });
}
function requireThat(ok, message, code) {
  if (!ok) throw metricTableError(message, code);
}

// ---- printed cells ---------------------------------------------------------------------

/**
 * Parse one printed cell. Returns { value, reason } where value is the printed
 * number (46% → 46, $1,234 → 1234, 12.3x → 12.3) or null with reason NA/NM.
 * Anything else throws: a screenshot cell that does not read cleanly must be
 * transcribed again, never guessed.
 */
export function parseCell(literal, kind) {
  requireThat(KINDS.has(kind), `Unknown metric kind ${kind}`);
  const text = String(literal ?? '').trim();
  if (NULL_REASONS.has(text)) return { value: null, reason: text };
  let body = text;
  let negative = false;
  if (/^\(.*\)$/.test(body)) { negative = true; body = body.slice(1, -1).trim(); }
  if (body.startsWith('-')) { negative = !negative; body = body.slice(1); }
  const patterns = {
    money: /^\$-?(\d{1,3}(?:,\d{3})*|\d+)$/,
    price: /^\$(\d{1,3}(?:,\d{3})*(?:\.\d+)?|\d+(?:\.\d+)?)$/,
    percent: /^(\d+(?:\.\d+)?)%$/,
    multiple: /^(\d+(?:\.\d+)?)x$/,
    months: /^(\d+) Months?$/,
  };
  if (kind === 'money' && /^\$-/.test(body)) { negative = !negative; body = '$' + body.slice(2); }
  const match = body.match(patterns[kind]);
  requireThat(match, `Cell "${text}" does not read as ${kind}`, 'METRIC_TABLE_CELL_UNREADABLE');
  const value = Number(match[1].replace(/,/g, ''));
  return { value: negative && value !== 0 ? -value : value, reason: null };
}

// ---- series ------------------------------------------------------------------------------

export function validateSeries(series) {
  requireThat(series?.protocol === METRIC_TABLE_SERIES_PROTOCOL, `Series needs ${METRIC_TABLE_SERIES_PROTOCOL}`);
  requireThat(KEY.test(series.id || ''), 'Series id must be lowercase kebab-case');
  requireThat(series.name && series.publisher?.name && series.basis, `${series.id}: name, publisher and basis are required`);
  requireThat(Array.isArray(series.metrics) && series.metrics.length > 0, `${series.id}: metrics are required`);
  const ids = new Set();
  for (const metric of series.metrics) {
    requireThat(/^[a-z0-9]+(?:_[a-z0-9]+)*$/.test(metric.id || '') && !ids.has(metric.id), `${series.id}: metric id ${metric.id} must be unique snake_case`);
    ids.add(metric.id);
    requireThat(KINDS.has(metric.kind) && metric.unit && metric.name && metric.definition, `${series.id}.${metric.id}: kind, unit, name and definition are required`);
    requireThat(Array.isArray(metric.header) && metric.header.length >= 1, `${series.id}.${metric.id}: header is required`);
    requireThat(metric.i18n?.zh?.name && metric.i18n?.zh?.definition, `${series.id}.${metric.id}: zh name and definition are required`);
  }
  requireThat(series.subjects && typeof series.subjects === 'object', `${series.id}: subjects map is required`);
  for (const [name, key] of Object.entries(series.subjects)) requireThat(KEY.test(key), `${series.id}: subject ${name} needs a kebab-case company key`);
  return series;
}

export async function readSeries(root) {
  const directory = path.join(root, METRIC_TABLE_SERIES_DIR);
  if (!existsSync(directory)) return [];
  const names = (await readdir(directory)).filter((name) => name.endsWith('.json')).sort();
  return Promise.all(names.map(async (name) => {
    const series = validateSeries(JSON.parse(await readFile(path.join(directory, name), 'utf8')));
    requireThat(name === `${series.id}.json`, `Series file ${name} must be named after its id`);
    return series;
  }));
}

export async function readMetricTableRecords(root) {
  const directory = path.join(root, METRIC_TABLE_DIR);
  if (!existsSync(directory)) return [];
  const names = (await readdir(directory)).filter((name) => name.endsWith('.json')).sort();
  return Promise.all(names.map(async (name) => {
    const record = JSON.parse(await readFile(path.join(directory, name), 'utf8'));
    requireThat(name === `${record.key}.json`, `Metric table key/path mismatch: ${name}`);
    return record;
  }));
}

/** Map one printed header (["Rev Multiple", "2027"] or "Rev Multiple / 2027") to a series metric. */
export function metricForHeader(series, header) {
  const parts = (Array.isArray(header) ? header : String(header).split('/')).map((part) => String(part).trim()).filter(Boolean);
  return series.metrics.find((metric) => metric.header.length === parts.length && metric.header.every((expected, index) => (
    expected === '<year>' ? /^\d{4}$/.test(parts[index]) : expected.toLowerCase() === parts[index].toLowerCase()
  ))) || null;
}

// ---- compile facts (screenshot) ----------------------------------------------------------

/**
 * Compile `source-facts/v1` with `signals: ["tabular-metric-observations"]` into a
 * metric-table/v1 record and its flat source-objects/v1 list (one value object per
 * printed number). Facts:
 *   { series, date, table: { columns: [<printed header>...], rows: [[<subject>, <cell>...]] },
 *     aggregateRows: [<label>...], confirmations: [{ subject, metric, reason }],
 *     corrections: [{ row, metric, literal, subject | value, rule, confidence, evidence }],
 *     lineage?: <text>, questions: [] }
 * A correction targets one facts row (0-based index into table.rows): metric "(row)"
 * assigns the printed row name to another subject, a metric id replaces the printed
 * cell with `value`. `literal` repeats the printed text it overrides.
 */
export function compileTableFacts(input, { key, source, series }) {
  requireThat(KEY.test(key), 'Dataset key must be lowercase kebab-case');
  requireThat(series && series.id === input.series, `Unknown series ${input.series}; add data/metric-tables/series/${input.series}.json first`);
  requireThat(DATE.test(input.date || ''), 'date must be the snapshot date YYYY-MM-DD printed with or given for the Source');
  const table = input.table || {};
  requireThat(Array.isArray(table.columns) && table.columns.length > 0, 'table.columns must list every printed column header left to right');
  const columns = table.columns.map((header) => {
    const metric = metricForHeader(series, header);
    requireThat(metric, `Column header "${Array.isArray(header) ? header.join(' / ') : header}" is not defined in series ${series.id}`, 'METRIC_TABLE_COLUMN_UNKNOWN');
    return metric;
  });
  requireThat(new Set(columns.map((metric) => metric.id)).size === columns.length, 'A metric column appears twice');
  requireThat(Array.isArray(table.rows) && table.rows.length > 0, 'table.rows must list every printed subject row');
  const aggregates = new Set(series.aggregateRows || []);
  const corrections = Array.isArray(input.corrections) ? input.corrections : [];
  for (const item of corrections) {
    const printed = table.rows[item?.row];
    requireThat(Number.isInteger(item?.row) && Array.isArray(printed), `Correction row ${item?.row} is not a table row`, 'METRIC_TABLE_CORRECTION_INVALID');
    requireThat(item.rule && item.confidence && item.evidence, `Correction for row ${item.row} needs rule, confidence and evidence`, 'METRIC_TABLE_CORRECTION_INVALID');
    if (item.metric === '(row)') {
      requireThat(KEY.test(item.subject || '') && item.literal === String(printed[0]).trim(), `Row correction ${item.row} needs the printed name as literal and a subject key`, 'METRIC_TABLE_CORRECTION_INVALID');
    } else {
      const column = columns.findIndex((metric) => metric.id === item.metric);
      requireThat(column >= 0 && item.literal === String(printed[column + 1] ?? '').trim(), `Cell correction ${item.row}/${item.metric} needs a table metric and the printed cell as literal`, 'METRIC_TABLE_CORRECTION_INVALID');
      requireThat(item.value === null || Number.isFinite(item.value), `Cell correction ${item.row}/${item.metric} needs a numeric value or null`, 'METRIC_TABLE_CORRECTION_INVALID');
    }
  }
  const correctionFor = (row, metric) => corrections.find((item) => item.row === row && item.metric === metric);
  const recordCorrections = [];
  const rows = [], objects = [], nullReasons = {}, excluded = [];
  const seen = new Set();
  const unknown = [];
  for (const [index, printed] of table.rows.entries()) {
    requireThat(Array.isArray(printed) && printed.length === columns.length + 1, `Row ${index + 1} needs the subject name plus ${columns.length} cells`, 'METRIC_TABLE_ROW_WIDTH');
    const name = String(printed[0]).trim();
    if (aggregates.has(name)) { excluded.push({ label: name, reason: 'aggregate row computed by the publisher' }); continue; }
    const relabel = correctionFor(index, '(row)');
    const subject = relabel ? relabel.subject : series.subjects[name];
    if (!subject) { unknown.push(name); continue; }
    if (relabel) recordCorrections.push({ ...relabel, row: rows.length });
    requireThat(!seen.has(subject), `Subject ${name} appears twice`);
    seen.add(subject);
    const values = columns.map((metric, column) => {
      const cell = printed[column + 1];
      const fix = correctionFor(index, metric.id);
      let parsed;
      if (fix) { parsed = { value: fix.value, reason: null }; recordCorrections.push({ ...fix, row: rows.length }); }
      else try { parsed = parseCell(cell, metric.kind); } catch (error) { throw metricTableError(`${name} / ${metric.header.join(' ')}: ${error.message}`, error.code); }
      if (parsed.reason === 'NM') (nullReasons.NM ||= []).push([rows.length, metric.id]);
      if (parsed.value !== null) {
        objects.push({ id: `${subject}.${metric.id.replace(/_/g, '-')}`, class: 'value', label: `${relabel ? `${name} (${subject})` : name} ${metric.name}`, literal: String(cell).trim() || '(unreadable)',
          value: String(parsed.value), unit: metric.unit, ssotRef: { family: 'metric-table', date: input.date, subject, metric: metric.id } });
      }
      return parsed.value;
    });
    rows.push([input.date, subject, ...values]);
  }
  requireThat(!unknown.length, `Subject names not in series ${series.id}: ${unknown.join(', ')}. Add them to the series subjects map (and company metadata) first.`, 'METRIC_TABLE_SUBJECT_UNKNOWN');
  for (const label of input.aggregateRows || []) requireThat(aggregates.has(label), `Aggregate row "${label}" is not declared in the series`);
  const record = {
    protocol: METRIC_TABLE_PROTOCOL,
    key,
    series: series.id,
    period: { from: input.date, to: input.date },
    source: { ...source, publisher: series.publisher.name },
    lineage: input.lineage || `Transcribed from the Source image with columns mapped by series ${series.id}; cells parsed by scripts/lib/metric-table.mjs.`,
    metrics: columns.map((metric) => metric.id),
    rows,
    ...(Object.keys(nullReasons).length ? { nullReasons } : {}),
    ...(excluded.length ? { excluded } : {}),
    ...(recordCorrections.length ? { corrections: recordCorrections } : {}),
    ...(input.confirmations?.length ? { confirmations: input.confirmations } : {}),
    questions: Array.isArray(input.questions) ? input.questions : [],
  };
  return { record, objects };
}

// ---- record validation --------------------------------------------------------------------

function cellIndex(record) {
  const columns = new Map(record.metrics.map((id, index) => [id, index + 2]));
  return (row, id) => (columns.has(id) ? row[columns.get(id)] : undefined);
}

/** Shape, series and company checks shared by every record. */
export function validateMetricTableRecord(record, { series, companyKeys }) {
  const label = record?.key || '<record>';
  requireThat(record?.protocol === METRIC_TABLE_PROTOCOL, `${label}: protocol must be ${METRIC_TABLE_PROTOCOL}`);
  requireThat(KEY.test(record.key || ''), `${label}: key must be lowercase kebab-case`);
  requireThat(series && series.id === record.series, `${label}: unknown series ${record.series}`);
  requireThat(record.source?.locator && record.source?.digest && record.source?.availability && record.source?.publisher, `${label}: source needs locator, digest, availability and publisher`);
  requireThat(record.lineage, `${label}: lineage is required`);
  requireThat(!record.questions?.length, `${label}: unresolved questions: ${(record.questions || []).join('; ')}`);
  const known = new Set(series.metrics.map((metric) => metric.id));
  requireThat(Array.isArray(record.metrics) && record.metrics.length && record.metrics.every((id) => known.has(id)), `${label}: metrics must be series metric ids`);
  requireThat(new Set(record.metrics).size === record.metrics.length, `${label}: duplicate metric column`);
  requireThat(Array.isArray(record.rows) && record.rows.length > 0, `${label}: rows are required`);
  const seen = new Set();
  let from = null, to = null;
  for (const [index, row] of record.rows.entries()) {
    requireThat(Array.isArray(row) && row.length === record.metrics.length + 2, `${label}: row ${index} width`);
    const [date, subject] = row;
    requireThat(DATE.test(date) && KEY.test(subject), `${label}: row ${index} needs date and subject key`);
    requireThat(companyKeys.has(subject), `${label}: ${subject} has no data/company-metadata record`);
    requireThat(!seen.has(`${date}|${subject}`), `${label}: duplicate row ${date} ${subject}`);
    seen.add(`${date}|${subject}`);
    for (const value of row.slice(2)) requireThat(value === null || Number.isFinite(value), `${label}: row ${index} has a non-numeric cell`);
    from = !from || date < from ? date : from;
    to = !to || date > to ? date : to;
  }
  requireThat(record.period?.from === from && record.period?.to === to, `${label}: period must be ${from}..${to}`);
  if (record.sourceRowIds) requireThat(record.sourceRowIds.length === record.rows.length, `${label}: sourceRowIds must align with rows`);
  for (const [reason, cells] of Object.entries(record.nullReasons || {})) {
    requireThat(NULL_REASONS.has(reason), `${label}: null reason ${reason}`);
    const at = cellIndex(record);
    for (const [row, id] of cells) requireThat(record.rows[row] && at(record.rows[row], id) === null, `${label}: ${reason} marks a non-empty cell`);
  }
  for (const item of record.corrections || []) {
    requireThat(Number.isInteger(item.row) && record.rows[item.row] && (item.metric === '(row)' || known.has(item.metric)), `${label}: correction target`);
    requireThat(item.rule && item.confidence && item.evidence && 'literal' in item, `${label}: corrections need literal, rule, confidence and evidence`);
  }
  return { rows: record.rows.length, cells: record.rows.length * record.metrics.length };
}

/**
 * Identity checks inside each row and against the subject's previous row in the
 * series. Returns findings; the caller decides whether they block (a new Source)
 * or must already be listed as flags (the reviewed seed).
 */
export function metricTableFindings(record, series, previousRows = new Map()) {
  const at = cellIndex(record);
  const checks = series.checks || {};
  const findings = [];
  const add = (row, metric, message) => findings.push({ date: row[0], subject: row[1], metric, message });
  for (const row of record.rows) {
    const ident = checks.evRevenueIdentity;
    if (ident) {
      const ev = at(row, ident.ev), revenue = at(row, ident.revenue), multiple = at(row, ident.multiple);
      if ([ev, revenue, multiple].every((value) => typeof value === 'number') && revenue) {
        const implied = ev / revenue;
        if (Math.abs(implied - multiple) > Math.max(0.15, 0.03 * Math.abs(multiple))) add(row, ident.multiple, `EV ${ev} / LTM revenue ${revenue} = ${implied.toFixed(2)}, printed ${multiple}`);
      }
    }
    for (const rule of checks.ruleOf40 || []) {
      if (rule.from && row[0] < rule.from) continue;
      const total = at(row, rule.total), parts = rule.parts.map((id) => at(row, id));
      if (typeof total === 'number' && parts.every((value) => typeof value === 'number')) {
        const sum = parts.reduce((a, b) => a + b, 0);
        if (Math.abs(sum - total) > 1.5) add(row, rule.total, `${rule.parts.join(' + ')} = ${sum}, printed ${total}`);
      }
    }
    const wow = checks.weekOverWeek;
    const prev = previousRows.get(row[1]);
    if (wow && prev) {
      const before = (id) => prev.values[id];
      const mc = at(row, wow.marketCap), mc0 = before(wow.marketCap);
      const px = at(row, wow.price), px0 = before(wow.price);
      const ev = at(row, wow.enterpriseValue), ev0 = before(wow.enterpriseValue);
      const rev = at(row, wow.revenue), rev0 = before(wow.revenue);
      if ([mc, mc0, px, px0].every((value) => typeof value === 'number') && mc0 > 0 && px0 >= 5 && px > 0) {
        const shareDrift = (mc / px) / (mc0 / px0) - 1;
        if (Math.abs(shareDrift) > 0.15) add(row, wow.marketCap, `market cap / price implies share count changed ${(shareDrift * 100).toFixed(0)}% since ${prev.date}`);
      }
      // Net debt moves with the balance sheet, which updates together with LTM revenue.
      if ([mc, mc0, ev, ev0].every((value) => typeof value === 'number') && rev === rev0) {
        const debtChange = (ev - mc) - (ev0 - mc0);
        if (Math.abs(debtChange) > 0.1 * Math.max(Math.abs(mc), 1) + 5) add(row, wow.enterpriseValue, `EV − market cap moved ${debtChange.toFixed(0)} since ${prev.date}`);
      }
      if (typeof rev === 'number' && typeof rev0 === 'number' && rev0 > 0 && Math.abs(rev / rev0 - 1) > 0.3) add(row, wow.revenue, `LTM revenue ${rev0} → ${rev} since ${prev.date}`);
    }
  }
  return findings;
}

/** Latest row before `date` for each subject of a series, across records. */
export function previousRowsFor(records, seriesId, date, excludeKey = null) {
  const latest = new Map();
  for (const record of records) {
    if (record.series !== seriesId || record.key === excludeKey) continue;
    for (const row of record.rows) {
      if (row[0] >= date) continue;
      const current = latest.get(row[1]);
      if (current && current.date >= row[0]) continue;
      latest.set(row[1], { date: row[0], values: Object.fromEntries(record.metrics.map((id, index) => [id, row[index + 2]])) });
    }
  }
  return latest;
}

/**
 * Whole-corpus check: every record valid, no subject/date overlap across records of
 * a series, and every finding either flagged (seed) or confirmed (screenshot).
 */
export function verifyMetricTableCorpus(records, seriesList, companyKeys) {
  const seriesById = new Map(seriesList.map((series) => [series.id, series]));
  const identities = new Map();
  let cells = 0;
  for (const record of records) {
    const series = seriesById.get(record.series);
    cells += validateMetricTableRecord(record, { series, companyKeys }).cells;
    for (const row of record.rows) {
      const identity = `${record.series}|${row[1]}|${row[0]}`;
      requireThat(!identities.has(identity), `${record.key}: ${row[1]} ${row[0]} already in ${identities.get(identity)}`, 'METRIC_TABLE_DUPLICATE');
      identities.set(identity, record.key);
    }
    const accepted = new Set([
      ...(record.flags || []).map((flag) => `${record.rows[flag.row]?.[0]}|${record.rows[flag.row]?.[1]}|${flag.metric}`),
      ...(record.confirmations || []).map((item) => `${record.period.from}|${item.subject}|${item.metric}`),
    ]);
    const previous = record.rows.length && record.period.from === record.period.to
      ? previousRowsFor(records, record.series, record.period.from, record.key)
      : new Map();
    const open = metricTableFindings(record, series, previous).filter((item) => !accepted.has(`${item.date}|${item.subject}|${item.metric}`));
    // A multi-week seed checks only within rows: its week-over-week history was repaired before seeding.
    requireThat(!open.length, `${record.key}: ${open.length} unconfirmed check finding(s): ${open.slice(0, 5).map((item) => `${item.subject} ${item.date} ${item.metric}: ${item.message}`).join('; ')}`, 'METRIC_TABLE_CHECK_FAILED');
  }
  return { records: records.length, series: seriesList.length, rows: identities.size, cells };
}

// ---- viewer projection --------------------------------------------------------------------

/** Compact viewer projection: series definitions, per-record columns and rows. */
export function projectMetricTables(seriesList, records) {
  const index = seriesList.map((series) => {
    const own = records.filter((record) => record.series === series.id);
    const subjects = [...new Set(own.flatMap((record) => record.rows.map((row) => row[1])))].sort();
    const dates = [...new Set(own.flatMap((record) => record.rows.map((row) => row[0])))].sort();
    // The index ships in the startup catalog: keep it independent of how many weekly Sources exist.
    return { id: series.id, subjects, dates: dates.length ? [dates[0], dates.at(-1)] : [] };
  });
  const view = {
    series: seriesList.map(({ subjects, checks, aggregateRows, ...rest }) => rest),
    index,
    records: records.map((record) => ({
      key: record.key, series: record.series, period: record.period,
      source: { publisher: record.source.publisher, medium: record.source.medium, availability: record.source.availability },
      metrics: record.metrics, rows: record.rows,
      nullReasons: record.nullReasons || {},
      flags: (record.flags || []).map(({ row, metric, flag }) => [row, metric, flag]),
      corrections: (record.corrections || []).map(({ row, metric, rule, confidence }) => [row, metric, rule, confidence]),
    })),
  };
  return '// Generated by update:metric-tables. Do not edit.\n'
    + `window.METRIC_TABLE_INDEX = ${JSON.stringify(index)};\n`
    + `window.METRIC_TABLES = ${JSON.stringify(view).replace(/</g, '\\u003c')};\n`;
}

export async function updateMetricTables(root, { check = false } = {}) {
  const [seriesList, records] = await Promise.all([readSeries(root), readMetricTableRecords(root)]);
  const expected = projectMetricTables(seriesList, records);
  const file = path.join(root, METRIC_TABLE_PROJECTION);
  if (check) {
    requireThat(existsSync(file) && await readFile(file, 'utf8') === expected, 'Metric table projection is stale: run pnpm update:metric-tables', 'METRIC_TABLE_PROJECTION_STALE');
  } else {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, expected);
  }
  return { seriesList, records };
}
