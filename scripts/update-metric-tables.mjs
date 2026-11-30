#!/usr/bin/env node
import { rootDir } from './lib/project.mjs';
import { updateMetricTables } from './lib/metric-table.mjs';
if (process.argv.slice(2).some((arg) => arg !== '--check' && arg !== '--')) throw new Error('Usage: update:metric-tables [--check]');
const { records } = await updateMetricTables(rootDir, { check: process.argv.includes('--check') });
console.log(`metric tables: ${records.length} Sources`);
