#!/usr/bin/env node
// Read-only check of every metric-table/v1 record: series, company metadata,
// cross-record identity, in-row identities and week-over-week continuity
// (findings must be flagged in the seed or confirmed by a new Source's facts),
// Source digests where the local Source exists, and projection freshness.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { COMPANY_METADATA_SCRIPT_DIR } from './script-sources.mjs';
import { listScripts, rootDir } from './lib/project.mjs';
import { loadClassicScripts } from './lib/vm-browser.mjs';
import { resolveSourcePath } from './lib/source-lifecycle.mjs';
import { readMetricTableRecords, readSeries, updateMetricTables, verifyMetricTableCorpus } from './lib/metric-table.mjs';

const args = process.argv.slice(2).filter((arg) => arg !== '--');
if (args.length > 1 || args.some((arg) => arg.startsWith('-'))) throw new Error('Usage: verify:metric-tables [key]');
const context = loadClassicScripts(listScripts(COMPANY_METADATA_SCRIPT_DIR));
const companyKeys = new Set((context.COMPANY_METADATA?.companies || []).map((company) => company.key));
const [seriesList, records] = await Promise.all([readSeries(rootDir), readMetricTableRecords(rootDir)]);
const result = verifyMetricTableCorpus(records, seriesList, companyKeys);
if (args[0] && !records.some((record) => record.key === args[0])) throw new Error(`Metric table not registered: ${args[0]}`);
for (const record of records.filter((item) => !args[0] || item.key === args[0])) {
  const file = resolveSourcePath(record.source.locator, { projectRoot: rootDir });
  if (existsSync(file)) {
    const digest = `sha256:${createHash('sha256').update(await readFile(file)).digest('hex')}`;
    if (digest !== record.source.digest) throw new Error(`${record.key}: Source bytes changed (${record.source.locator})`);
  } else if (record.source.availability === 'public') {
    throw new Error(`${record.key}: public Source missing: ${record.source.locator}`);
  }
}
await updateMetricTables(rootDir, { check: true });
console.log(JSON.stringify(result));
