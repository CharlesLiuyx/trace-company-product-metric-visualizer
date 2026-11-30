// Build-only Pages projection. Authored SSOTs and their registration stay
// unchanged. JSON chunks are immutable, version-bound derivatives.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function pick(record, fields) {
  return Object.fromEntries(fields.filter((key) => Object.hasOwn(record, key)).map((key) => [key, record[key]]));
}

function companySummary(record) {
  const fields = ['key', 'name', 'displayName', 'legalName', 'aliases', 'ticker', 'exchange', 'founded', 'marketCap'];
  const result = pick(record, fields);
  if (record.i18n) result.i18n = Object.fromEntries(Object.entries(record.i18n).map(([code, overlay]) => [code, pick(overlay, fields)]));
  return { ...result, __runtimeSummary: true };
}

function financialSummary(record) {
  return {
    ...pick(record, ['key', 'company', 'period', 'periodNote', 'currency', 'unit', 'decimals']),
    revenue: { total: record.revenue?.total },
    profit: { net: { value: record.profit?.net?.value } },
    __runtimeSummary: true,
  };
}

// The catalog repeats one of a few entry shapes per Adapter or summary row,
// so field names outweighed values. Store each shape's leaf paths once and
// each entry as a row of values; the bootstrap rebuilds identical objects in
// order. An entry with arrays or empty objects stays a plain object row.
function columnarRows(entries) {
  const shapes = [], shapeIndex = new Map();
  const leaves = (value, prefix = []) => Object.entries(value).flatMap(([key, child]) => (
    child !== null && typeof child === 'object' ? leaves(child, [...prefix, key]) : [[[...prefix, key], child]]
  ));
  const encodable = (value) => Object.values(value).every((child) => child === null || typeof child !== 'object'
    || (!Array.isArray(child) && Object.keys(child).length > 0 && encodable(child)));
  const rows = entries.map((entry) => {
    if (!encodable(entry)) return entry;
    const pairs = leaves(entry), signature = JSON.stringify(pairs.map(([path]) => path));
    if (!shapeIndex.has(signature)) { shapeIndex.set(signature, shapes.length); shapes.push(pairs.map(([path]) => path)); }
    return [shapeIndex.get(signature), ...pairs.map(([, value]) => value)];
  });
  return { shapes, rows };
}

export function columnarManifest(datasetManifest) {
  const { datasets, ...rest } = datasetManifest;
  return { ...rest, ...columnarRows(datasets) };
}

export function columnarSsot(ssot, field) {
  const { [field]: entries, ...rest } = ssot;
  return { ...rest, ...columnarRows(entries) };
}

// Inverse of columnarRows for one global, inlined into the catalog before any reader.
const restoreColumnar = (global, field) => `window.${global}=(function(m){var r={};for(var k in m)if(k!=="shapes"&&k!=="rows")r[k]=m[k];r.${field}=m.rows.map(function(row){if(!Array.isArray(row))return row;var o={},paths=m.shapes[row[0]];for(var i=0;i<paths.length;i++){var t=o,p=paths[i];for(var j=0;j<p.length-1;j++)t=t[p[j]]||(t[p[j]]={});t[p[p.length-1]]=row[i+1];}return o;});return r;})(window.${global});`;

export function buildSiteData({ root, sources, version, assetPrefix }) {
  const context = { console };
  context.window = context;
  vm.createContext(context);
  for (const source of ['src/trace-domain.js', ...sources]) {
    vm.runInContext(readFileSync(path.join(root, source), 'utf8'), context, { filename: source });
  }
  const datasetManifest = JSON.parse(JSON.stringify(context.__DATASET_MANIFEST__));
  // An Adapter at its conventional path needs no stored src; the bootstrap
  // restores it from the key (see the restore line below).
  datasetManifest.datasets.forEach((entry) => { if (entry.src === `data/datasets/${entry.key}.js`) delete entry.src; });
  const financial = JSON.parse(JSON.stringify(context.INCOME_STATEMENT_SSOT?.records || []));
  const companies = JSON.parse(JSON.stringify(context.COMPANY_METADATA?.companies || []));
  const companyIndex = context.TraceDomain.buildCompanyMetadataIndex(companies);
  const financialByCompany = new Map(companies.map((company) => [company.name, []]));
  for (const record of financial) {
    const company = companyIndex.get(context.TraceDomain.normalize(record.company));
    if (!company) throw new Error(`Financial record has no company: ${record.key}`);
    financialByCompany.get(company.name).push(record);
  }
  const chunks = new Map();
  const manifest = { schema: 'trace-runtime-data/v1', version, companies: {}, families: {}, chunks: {} };
  function chunk(id, filename, data) {
    const body = JSON.stringify({ schema: 'trace-runtime-chunk/v1', version, id, ...data });
    const src = `${assetPrefix}/data/${filename}.json`;
    chunks.set(src, body);
    manifest.chunks[id] = { src, sha256: sha256(body) };
    return id;
  }
  for (const company of companies) {
    manifest.companies[company.name] = chunk(`company:${company.key}`, `companies/${company.key}`, {
      companyMetadata: [company], financialRecords: financialByCompany.get(company.name),
    });
  }
  manifest.families.company = chunk('family:company', 'tables/company', { companyMetadata: companies });
  manifest.families.statement = chunk('family:statement', 'tables/statement', { financialRecords: financial });
  // This small family stays complete in the bootstrap, preserving historical
  // observation/source search and avoiding an unnecessary extra request.
  manifest.families.revenue = null;
  manifest.families.metrics = chunk('family:metrics', 'metrics', { metricObservations: context.METRIC_OBSERVATIONS || [] });
  // Metric tables (weekly comps) are large: the catalog keeps only the subject/date
  // index; trend and cross-section views load the whole family on demand.
  manifest.families.metricTables = chunk('family:metricTables', 'metric-tables', { metricTables: context.METRIC_TABLES || null });
  const globals = {
    // Round-trip first so absent summary values stay absent instead of
    // becoming null row cells.
    INCOME_STATEMENT_SSOT: columnarSsot(JSON.parse(JSON.stringify({ schemaVersion: 1, records: financial.map(financialSummary) })), 'records'),
    COMPANY_METADATA: { schemaVersion: 1, companies: companies.map(companySummary) },
    REVENUE_METRIC_SSOT: context.REVENUE_METRIC_SSOT || { schemaVersion: 1, records: [] },
    DATASET_FILE_METADATA: {
      files: Object.fromEntries(Object.entries(context.DATASET_FILE_METADATA?.files || {}).map(([key, entry]) => [key, { updatedAtMs: context.TraceDomain.timestampMs(entry.updatedAtMs ?? entry.updatedAt) }])),
      sourceFiles: context.DATASET_FILE_METADATA?.sourceFiles || {},
    },
    PRODUCT_CATALOG: context.PRODUCT_CATALOG || {},
    METRIC_OBSERVATIONS: [],
    METRIC_TABLE_INDEX: context.METRIC_TABLE_INDEX || [],
    METRIC_TABLES: null,
    __DATASET_MANIFEST__: columnarManifest(datasetManifest),
  };
  const source = [
    '/* Generated Pages data projection; edit the authored SSOTs. */',
    ...Object.entries(globals).map(([key, value]) => `window.${key}=${JSON.stringify(value)};`),
    restoreColumnar('INCOME_STATEMENT_SSOT', 'records'),
    restoreColumnar('__DATASET_MANIFEST__', 'datasets'),
    // Store the shared version path once, then restore complete loader URLs
    // before the registry consumes the manifest.
    `window.__DATASET_MANIFEST__.datasets.forEach(function(entry){entry.src=${JSON.stringify(`${assetPrefix}/`)}+(entry.src||'data/datasets/'+entry.key+'.js');});`,
    'window.TraceDatasetRegistry.installManifest(window.__DATASET_MANIFEST__);',
    `window.TraceRuntimeData.install(${JSON.stringify(manifest)});`,
  ].join('\n');
  return { source, chunks, manifest };
}
