import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  compileTableFacts,
  metricForHeader,
  metricTableFindings,
  parseCell,
  previousRowsFor,
  projectMetricTables,
  validateSeries,
  verifyMetricTableCorpus,
} from '../scripts/lib/metric-table.mjs';

const series = validateSeries(JSON.parse(await readFile(new URL('../data/metric-tables/series/us-saas-comps-weekly.json', import.meta.url), 'utf8')));
const COLUMNS = series.metrics.map((metric) => metric.header.map((part) => (part === '<year>' ? '2027' : part)));
// Palantir and Cloudflare rows of the 2026-06-05 screenshot, as printed.
const PALANTIR = ['Palantir', '$339,699', '$331,991', '63.5x', '39.2x', '29.9x', '123x', '71x', '68%', '62%', '$5,224', '84%', '38%', '51%', '55%', '119%', '117%', '22%', '11%', '13%', '14%', 'NA', 'NA', '$142', '(1%)', '4%', '(20%)'];
const CLOUDFLARE = ['Cloudflare', '$94,955', '$94,316', '40.5x', '31.6x', '26.4x', '323x', '245x', '32%', '28%', '$2,329', '73%', '(9%)', '13%', '13%', '44%', '41%', '42%', '24%', '17%', '20%', '118%', '42 Months', '$269', '18%', '10%', '36%'];
const facts = (rows, extra = {}) => ({ protocol: 'source-facts/v1', signals: ['tabular-metric-observations'], series: series.id, date: '2026-06-05', table: { columns: COLUMNS, rows }, questions: [], ...extra });
const SOURCE = { locator: 'input/processed/x.png', digest: 'sha256:' + '0'.repeat(64), availability: 'local-only', width: 10, height: 10 };

test('cells parse exactly as printed or fail', () => {
  assert.deepEqual(parseCell('$339,699', 'money'), { value: 339699, reason: null });
  assert.deepEqual(parseCell('-$165', 'money'), { value: -165, reason: null });
  assert.deepEqual(parseCell('($58)', 'money'), { value: -58, reason: null });
  assert.deepEqual(parseCell('(20%)', 'percent'), { value: -20, reason: null });
  assert.deepEqual(parseCell('(0%)', 'percent'), { value: 0, reason: null });
  assert.deepEqual(parseCell('63.5x', 'multiple'), { value: 63.5, reason: null });
  assert.deepEqual(parseCell('42 Months', 'months'), { value: 42, reason: null });
  assert.deepEqual(parseCell('NM', 'multiple'), { value: null, reason: 'NM' });
  assert.deepEqual(parseCell('$86.5', 'price'), { value: 86.5, reason: null });
  for (const [literal, kind] of [['$1', 'percent'], ['7200%', 'multiple'], ['(11%6)', 'percent'], ['24 Mth', 'months'], ['Ox', 'multiple'], ['YTD', 'percent']]) {
    assert.throws(() => parseCell(literal, kind), { code: 'METRIC_TABLE_CELL_UNREADABLE' }, literal);
  }
});

test('headers map to series metrics, including the fiscal-year column', () => {
  assert.equal(metricForHeader(series, ['Rev Multiple', '2027']).id, 'ev_next_fy_revenue');
  assert.equal(metricForHeader(series, 'Share Price Performance / % Week').id, 'price_change_week');
  assert.equal(metricForHeader(series, ['Rev Multiple', 'Next']), null);
});

test('compile writes one row per subject, skips aggregates and emits one value object per number', () => {
  const { record, objects } = compileTableFacts(facts([PALANTIR, CLOUDFLARE, ['Overall Median', ...PALANTIR.slice(1)]]), { key: 'us-saas-comps-weekly-2026-06-05-p1', source: SOURCE, series });
  assert.equal(record.rows.length, 2);
  assert.deepEqual(record.rows[0].slice(0, 5), ['2026-06-05', 'palantir', 339699, 331991, 63.5]);
  assert.deepEqual(record.excluded, [{ label: 'Overall Median', reason: 'aggregate row computed by the publisher' }]);
  assert.equal(objects.length, 2 * 26 - 2);
  assert.ok(objects.every((item) => /^[a-z0-9]+(?:[._:-][a-z0-9]+)*$/.test(item.id)));
  assert.throws(() => compileTableFacts(facts([['Palantr', ...PALANTIR.slice(1)]]), { key: 'k', source: SOURCE, series }), { code: 'METRIC_TABLE_SUBJECT_UNKNOWN' });
  assert.throws(() => compileTableFacts(facts([PALANTIR.slice(0, 20)]), { key: 'k', source: SOURCE, series }), { code: 'METRIC_TABLE_ROW_WIDTH' });
});

test('facts corrections relabel a misprinted row and fill an unreadable cell', () => {
  const misprinted = ['Palantir', ...CLOUDFLARE.slice(1, -1), ''];
  const ytd = series.metrics.at(-1).id;
  const corrections = [
    { row: 1, metric: '(row)', literal: 'Palantir', subject: 'cloudflare', rule: 'publisher_label_error', confidence: 'high', evidence: 'values continue Cloudflare' },
    { row: 1, metric: ytd, literal: '', value: 36, rule: 'occluded_cell_recomputed', confidence: 'high', evidence: 'close / prior year-end close' },
  ];
  const { record, objects } = compileTableFacts(facts([PALANTIR, misprinted], { corrections }), { key: 'k', source: SOURCE, series });
  assert.deepEqual(record.rows.map((row) => row[1]), ['palantir', 'cloudflare']);
  assert.equal(record.rows[1].at(-1), 36);
  assert.deepEqual(record.corrections.map(({ row, metric }) => [row, metric]), [[1, '(row)'], [1, ytd]]);
  assert.equal(objects.find((item) => item.ssotRef.subject === 'cloudflare' && item.ssotRef.metric === ytd).literal, '(unreadable)');
  assert.throws(() => compileTableFacts(facts([PALANTIR, misprinted]), { key: 'k', source: SOURCE, series }), { code: 'METRIC_TABLE_INVALID' });
  assert.throws(() => compileTableFacts(facts([PALANTIR, misprinted], { corrections: [{ ...corrections[0], literal: 'HubSpot' }] }), { key: 'k', source: SOURCE, series }), { code: 'METRIC_TABLE_CORRECTION_INVALID' });
});

test('identity and week-over-week findings block until confirmed', () => {
  const companyKeys = new Set(['palantir', 'cloudflare']);
  const broken = [...PALANTIR]; broken[2] = '$33,991'; // dropped digit in EV
  const prior = compileTableFacts({ ...facts([PALANTIR, CLOUDFLARE]), date: '2026-05-29' }, { key: 'w1', source: SOURCE, series }).record;
  const current = compileTableFacts(facts([broken, CLOUDFLARE]), { key: 'w2', source: SOURCE, series }).record;
  const findings = metricTableFindings(current, series, previousRowsFor([prior], series.id, '2026-06-05'));
  assert.deepEqual([...new Set(findings.map((item) => item.metric))].sort(), ['enterprise_value', 'ev_ltm_revenue']);
  assert.throws(() => verifyMetricTableCorpus([prior, current], [series], companyKeys), { code: 'METRIC_TABLE_CHECK_FAILED' });
  current.confirmations = findings.map(({ subject, metric }) => ({ subject, metric, reason: 'printed this way' }));
  assert.equal(verifyMetricTableCorpus([prior, current], [series], companyKeys).rows, 4);
  assert.throws(() => verifyMetricTableCorpus([prior, { ...prior, key: 'w3' }], [series], companyKeys), { code: 'METRIC_TABLE_DUPLICATE' });
});

test('the projection carries an index of subjects and dates', () => {
  const { record } = compileTableFacts(facts([PALANTIR]), { key: 'w', source: SOURCE, series });
  const context = {};
  new Function('window', projectMetricTables([series], [record]))(context);
  assert.deepEqual(context.METRIC_TABLE_INDEX, [{ id: series.id, subjects: ['palantir'], dates: ['2026-06-05', '2026-06-05'] }]);
  assert.equal(context.METRIC_TABLES.series[0].subjects, undefined);
});
