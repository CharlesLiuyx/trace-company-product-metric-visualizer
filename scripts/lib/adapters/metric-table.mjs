// Metric Table: many companies × many metrics on one date, printed as a table
// (a weekly comps screenshot, or a UTF-8 text reconstruction of one). The series definition owns metric definitions,
// printed headers and company names, so facts carry only the date and the rows
// as printed; compile parses every cell and writes one per-key JSON record. No
// index registration: the generated data/metric-tables.js is the viewer projection.
import { compileTableFacts, readSeries, updateMetricTables } from '../metric-table.mjs';

const recordPath = (key) => `data/metric-tables/${key}.json`;

function reviewRows(record) {
  const rows = [];
  const name = (id) => id;
  for (const [index, id] of record.metrics.entries()) {
    const values = record.rows.map((row) => row[index + 2]).filter((value) => value !== null).sort((a, b) => a - b);
    const median = values.length ? values[Math.floor(values.length / 2)] : '—';
    rows.push([record.series, `${record.period.from}…${record.period.to}`, name(id), `${values.length}/${record.rows.length} rows`, values.length ? `${values[0]} / ${median} / ${values.at(-1)}` : '—', 'min / median / max']);
  }
  for (const item of record.confirmations || []) rows.push([item.subject, record.period.from, item.metric, 'confirmed as printed', '', item.reason]);
  return rows;
}

export default Object.freeze({
  id: 'metric-table',
  label: 'Metric Table',
  media: Object.freeze(['image', 'text']),
  signature: Object.freeze({
    required: Object.freeze(['tabular-metric-observations']),
    optional: Object.freeze([]),
  }),
  facts: 'metric-table',
  async compile(input, { key, source, root }) {
    const series = (await readSeries(root)).find((item) => item.id === input.series);
    return compileTableFacts(input, { key, source: { medium: source?.format === 'text' ? 'text' : 'image', ...source }, series });
  },
  afterCompile: (root) => updateMetricTables(root),
  checklist: Object.freeze(['data-consistency', 'human-review']),
  requiredLocales: Object.freeze(['en']),
  view: null,
  ssot: Object.freeze({ family: 'metric-table', recordPath }),
  indexRegistration: false,
  records: (loaded) => loaded.metricTableRecords,
  artifacts: (key) => [{ path: recordPath(key), role: 'metric-ssot' }],
  displayTimeKey: () => null,
  reviewRows,
});
