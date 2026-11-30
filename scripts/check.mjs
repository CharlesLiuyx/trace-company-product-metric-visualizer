#!/usr/bin/env node
// Aggregate fast gate (pnpm check): native syntax parsing and bounded,
// independent consistency checks. No rendering, no browser — suitable before
// every commit. Render-level gates stay separate (verify:dataset,
// verify:d3, verify:app, verify:standalone).
import os from 'node:os';
import path from 'node:path';
import { rootDir } from './lib/project.mjs';
import { runCheckProcess, runChecks } from './lib/check-runner.mjs';
import { checkPendingQueue, pendingCheckReport } from './lib/pending-queue.mjs';

// Every step finishes in well under a minute; the bound turns a hang into a
// named failure. A single test is cancelled earlier by --test-timeout.
const STEP_TIMEOUT_MS = 5 * 60 * 1000;
const TEST_TIMEOUT_MS = 2 * 60 * 1000;
const timedOut = (name, result) => result.timedOut ? `${name} timed out after ${STEP_TIMEOUT_MS / 1000}s\n` : '';

async function runVerifier(script, args = [], nodeArgs = []) {
  const result = await runCheckProcess(process.execPath, [...nodeArgs, path.join(rootDir, 'scripts', script), ...args], {
    cwd: rootDir,
    encoding: 'utf8',
    timeoutMs: STEP_TIMEOUT_MS,
  });
  if (result.status !== 0) {
    throw new Error(`${script} failed:\n${timedOut(script, result)}${(result.stdout + result.stderr).trim()}`);
  }
  const lastLine = result.stdout.trim().split('\n').filter(Boolean).pop() || 'ok';
  return lastLine.length > 100 ? `${lastLine.slice(0, 97)}...` : lastLine;
}

async function runUnitTests() {
  const result = await runCheckProcess(process.execPath, ['--test', `--test-timeout=${TEST_TIMEOUT_MS}`, '--test-reporter=tap', 'tests/*.test.mjs'], {
    cwd: rootDir,
    encoding: 'utf8',
    timeoutMs: STEP_TIMEOUT_MS,
  });
  const summary = {};
  for (const line of result.stdout.split('\n')) {
    const match = line.match(/^# (tests|pass|fail) (\d+)$/);
    if (match) summary[match[1]] = Number(match[2]);
  }
  if (result.status !== 0) {
    const failures = result.stdout
      .split('\n')
      .filter((line) => line.startsWith('not ok'))
      .slice(0, 10)
      .join('\n');
    throw new Error(`${timedOut('unit tests', result)}unit tests failed (${summary.fail ?? '?'} failing):\n${failures || result.stderr.trim()}`);
  }
  return `${summary.pass ?? '?'} unit tests passed`;
}

// The shared input/pending/ queue is inspected in-process: duplicates, key
// collisions and already-claimed Sources block before any Build starts.
async function runPendingCheck() {
  const report = pendingCheckReport(checkPendingQueue({ projectRoot: rootDir }));
  if (!report.ok) throw new Error(`pending queue check failed:\n${report.lines.join('\n')}`);
  return report.lines[0];
}

const steps = [
  ['syntax', () => runVerifier('check-syntax.mjs', [], ['--experimental-vm-modules'])],
  ['test', runUnitTests],
  ['check:pending', runPendingCheck],
  ['verify:architecture', () => runVerifier('verify-architecture-contract.mjs')],
  ['verify:app-globals', () => runVerifier('verify-app-globals.mjs')],
  ['verify:dataset-manifest', () => runVerifier('update-dataset-manifest.mjs', ['--check'])],
  ['verify:render-baselines', () => runVerifier('verify-render-regression.mjs', ['--structure-only'])],
  ['verify:workflow', () => runVerifier('update-workflow-reference.mjs', ['--check'])],
  ['verify:workflow-graph', () => runVerifier('update-workflow-graph.mjs', ['--check'])],
  ['verify:asset-catalog', () => runVerifier('update-asset-catalog.mjs', ['--check'])],
  ['verify:metrics', () => runVerifier('verify-metrics.mjs')],
  ['verify:metric-tables', () => runVerifier('verify-metric-tables.mjs')],
  ['verify:ssot', () => runVerifier('verify-ssot.mjs')],
  ['verify:i18n', () => runVerifier('verify-i18n.mjs')],
  ['verify:dataset-file-metadata', () => runVerifier('update-dataset-file-metadata.mjs', ['--check'])],
];

// Four matches GitHub's ubuntu-latest vCPUs; two keeps small machines overlapping.
const workers = Math.min(4, Math.max(2, os.availableParallelism()));
const startedAt = Date.now();
const results = await runChecks(steps, workers, (result) => {
  if (result.passed) console.log(`ok   ${result.name} (${result.elapsedMs}ms) — ${result.summary}`);
  else console.error(`FAIL ${result.name}: ${result.error}`);
});
console.log(`\ncheck ${results.every((result) => result.passed) ? 'passed' : 'FAILED'} (${Date.now() - startedAt}ms wall; ${workers} workers)`);
if (results.some((result) => !result.passed)) process.exitCode = 1;
