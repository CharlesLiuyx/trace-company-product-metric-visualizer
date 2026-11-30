# Dataset Lifecycle Architecture

This document owns the lifecycle model for turning one Source into a validated
dataset contribution. It defines the three state scopes, the build-local
`FidelityRun`, the durable objects shared between Modules, and the input-type
Adapter Seam. Verification and canonical write semantics are owned by
[`verification-publication.md`](verification-publication.md).

The operational entry point is [asset-workflow.md](../asset-workflow.md):
`record:workflow` drives every new Build through the states below. Metric
Observation keeps real text/image anchors in its metric record and derives the
same flat Source object list. Historical protocol readers are recorded in the
[archive](../archive/migration-milestones.md).

## Scope model

### 1. DatasetBuild

`DatasetBuild` is the transaction for one stable dataset key and one immutable
Source identity.

```text
INTAKED -> AUTHORED -> CLOSED -> BASELINE_STAGED -> SEALED
```

| state | meaning | required durable result |
| --- | --- | --- |
| `INTAKED` | key, Source digest, dimensions, provenance, availability, whole-Source Type Gate, selected Adapter, and base canonical snapshot are fixed; intake also claims the working Source locator | intake record with `SourceClassification` |
| `AUTHORED` | the selected Adapter accepts the Source objects and authored contribution | `ArtifactManifest` |
| `CLOSED` | every check of the Adapter's fixed Plan has current evidence and the operator accepted the authored snapshot | closure digest plus the accepted `FidelityResult` reference |
| `BASELINE_STAGED` | a future-regression record has been derived from the closed candidate but is not canonical | staged baseline artifact bound to the closure digest |
| `SEALED` | the exact build inputs and publication contribution are re-hashed under the write lock and the Adapter final profile passes; by default it reuses the accepted consistency and per-locale render evidence on the same authored snapshot (`--fresh-checks` / `--fresh-render` re-run them) | seal digest and `acceptedAt` |

States are append-only facts, not mutable labels. Rework records a new
`AUTHORED` receipt with `reopenedFrom` when it follows `CLOSED`,
`BASELINE_STAGED`, or `SEALED`; it retains the prior evidence and seal for
audit, while making that earlier closure ineligible for the new authored
snapshot.

### Source identity and working locator

The Source digest identifies immutable bytes. A filesystem path locates or
projects those bytes; moving an exact digest does not create a lifecycle state,
rewrite Source identity, or invalidate evidence by itself.

- `input/pending/` is the unclaimed, Git-tracked discovery queue;
- `input/processing/` is the Build-local working locator and filesystem lease.
  `record:workflow start` durably fixes Source identity and claims the selected
  file here (no-clobber, digest-checked) before authoring; claims are also
  Git-tracked;
- `input/processed/` is the operator-managed stable locator and a Git-ignored,
  machine-local archive. Relocation into it follows only the operator signal
  owned by [`asset-workflow.md`](../asset-workflow.md) §7 and records no Build
  transition or receipt.

Git visibility is collaboration transport, not lifecycle authority. Directory
existence is never authoritative state: recovery reconciles a locator and its
Build record by Build ID, key, and digest without inferring a transition, and a
missing working file, a destination collision, or changed bytes is a hard
recovery/freshness failure. Publication owns the canonical Source
locator/digest projection; the local archive is not a canonical visibility
boundary (ADR-0002).

### 2. PublicationBatch

`PublicationBatch` owns one atomic change to the canonical namespace. It may
contain one or several fresh sealed builds.

```text
PLANNED -> PUBLISHED
        -> CONFLICTED
```

`CONFLICTED` is terminal for that plan. The caller reads the new canonical
snapshot, creates a new plan, and reseals affected builds against the new base.
The old plan is never silently rebased.

### 3. ReleaseAttempt

`ReleaseAttempt` owns building or deploying an external artifact from one
published canonical digest.

```text
PENDING -> RELEASED
        -> RELEASE_FAILED
```

Release is intentionally outside Publication. `RELEASED` and
`RELEASE_FAILED` are terminal for one Attempt. Retrying a failed standalone
build or deployment creates a new `ReleaseAttempt` with `retryOf` pointing to
the failed Attempt and the same published digest; it never changes the
`PUBLISHED` state.

## Build-local FidelityRun

A `FidelityRun` is a child transaction of one `AUTHORED` snapshot, not a
fourth global state scope.

```text
OPEN -> EVIDENCE_READY -> REVIEWED -> ACCEPTED
                              |----> REJECTED
OPEN --------------------------------> ABORTED
```

Every run pins `buildId`, `authoredDigest`, Source/reference digests,
renderer digest, protocol digest, required locales, and Verification Plan
digest. Evidence from different authored digests or plan versions cannot be
combined. Multiple runs may exist, but `CLOSED` names the exact accepted run
or compatible accepted evidence set it consumes.

The current review-evidence protocol is `fidelity-run/2`. Its durable
automatic terminal is `EVIDENCE_READY`, not human acceptance; the operator
acceptance is joined later by the Dataset Build Module. Finalization is owned by
[verification-publication.md](verification-publication.md#fidelityrun-finalization).

## Durable lifecycle objects

### SourceClassification

The pre-intake Type Gate records an explicit, Source-bound classification, not
a claim that a vision model inferred the input type. `record:workflow start`
derives exactly one Adapter from the facts' top-level `signals` (facts contract:
[dynamic-dataset-workflow.md](../dynamic-dataset-workflow.md)); there is no
Adapter flag. The record binds the locator, digest, stable dataset key,
confirmed status, review method (`full-source-type-gate`), signals, and derived
Adapter, plus the complete native Source scope. The media format selects the
protocol:

| protocol | Source | complete-Source scope | Adapters |
| --- | --- | --- | --- |
| `source-classification/v1` | PNG (`width`, `height`) | `fullImageBBox: [0, 0, width, height]` | any |
| `source-classification/v2` | UTF-8 text (`format: 'text'`, `charLength`) | `fullTextRange: [0, charLength]` | Metric Observation only |

Each Adapter signature requires and forbids signals; the signatures do not
overlap, so a signal set matches at most one Adapter:

| Adapter | required Source signals | forbidden Source signals |
| --- | --- | --- |
| Income Statement | `income-statement-values`, `sankey-flow-topology` | `revenue-metric-definition`, `time-series-observations`, `metric-observations` |
| Revenue Metric | `revenue-metric-definition`, `time-series-observations` | `income-statement-values`, `sankey-flow-topology`, `metric-observations`, `supplemental-operating-metrics` |
| Metric Observation | `metric-observations` | every other signal |
| Metric Table | `tabular-metric-observations` | every other signal |

Income Statement optionally accepts `supplemental-operating-metrics` when the
Source includes separate operating cards; this signal alone cannot select an
Adapter. Each card is one `value` Source object bound to `operatingMetrics`
on the same SSOT record (fields: `data/schema.md`); cards stay out of accounting sums and node
faces, need one dedicated value text per locale, and are reconciled with their
exact values, comparison operators, labels and quotes against the loaded
SSOT/View.

A signal set that matches no Adapter or more than one fails before a Build is
initialized or the Source is claimed. Legacy Builds without a classification
remain inspectable but cannot prepare new Source objects. Changing an intake
classification requires a successor Build with a new immutable intake fact.

### SourceObjects

`source-objects/v1` is the single Source-to-authored bridge required by a new
review preparation: the author's flat `source-facts/v1` `objects[]` list
(metric-observation facts compile into the same list), one entry per
independent Source object with a stable ID and one class — `value`, `flow`,
`label`, `asset`, or `residual`. The Build Module binds the list to
`SourceClassification` and the Build Source digest; entries carry no Source
pixel evidence. Review preparation validates the list and reconciles every
value against the actually loaded SSOT (and, for an Income Statement financial
value, exactly one Adapter node or non-node metric) before it records
`AUTHORED`. It also derives `Other` identities, value node IDs, non-node metric
IDs, the declared `shortNodes`, and the opt-in T18 label groups. The authoring
invariants (rounding interval, `precisionRecovery`, `authoritativeCorrection`,
Other/T22, `shortNodes`) are owned by
[`dynamic-dataset-workflow.md`](../dynamic-dataset-workflow.md); fidelity
definitions and thresholds by [`fidelity-loop-rules.md`](../fidelity-loop-rules.md).

### ChangeImpact

`ChangeImpact` replaces ambiguous phrases such as “new or materially
changed.” It is explicit input to Verification Plan selection.

```text
new-dataset
financial-data-only
company-metadata-only
geometry
render-engine
interaction
localized-layout
display-text-only
asset
docs-only
```

More than one impact may apply. A classifier may derive impacts from a diff,
but the accepted value is durable and reviewable. Unknown changes select the
strictest applicable plan rather than silently skipping work.

### VerificationPlan

`verification-plan/v6` is a fixed per-Adapter checklist. Income Statement
plans require `data-consistency` (G11), one `render-fidelity` evidence run per
required locale, and a global `human-review` check that only the operator
acceptance satisfies; Revenue Metric and Metric Observation plans require
`data-consistency` and `human-review`. The render check lists the always-on and
attribute-driven gates, plus T18 when the source objects declare a label
position. The Plan binds the source-objects digest, the immutable Source
digest, the required locales, and the recorded `ChangeImpact`. Plans also carry
`checkpointProtocol: review-candidate/v1` and the derived dependency scopes: one
all-locale review candidate and no stage freezes.

Local execution and CI consume the same plan. A plan change invalidates any
closure or seal that depended on its old digest. Historical Plans are
re-prepared by `record:workflow continue` or `refresh`.

### ReviewPacket

`review-packet/v5` is the content-addressed handoff from authored preparation to
automatic and human review. It binds `buildId`, authored digest, Verification
Plan digest, source-objects digest, required locales, and references to the
recorded source objects and Plan. `record:workflow continue --json` (and
`show --json`) return its digest as `reviewToken`; `accept` consumes that token.
The token identifies the packet and cannot select a different Build.

### DatasetVerification

`dataset-verification/v1` is Build-bound, non-render consistency evidence
recorded by the `verify` step of `record:workflow continue`. It runs the current
dataset profile for syntax, SSOT, strict i18n, and generated metadata with
rendering skipped, then binds the pass to the Build, Adapter, authored digest,
and Verification Plan digest. A failed check records no ready object; a Build
or authored-file change during the run invalidates the result. Closure for
every Adapter requires this evidence; Sankey render evidence remains an
additional Income Statement obligation.

### ArtifactManifest

`ArtifactManifest` is the immutable inventory of build inputs and outputs:

```text
build/key/input type + Adapter version
Source, SourceClassification, and SourceObjects references
SSOT, View, company, i18n, icon, and annotation artifacts
canonical contributions and path claims
runtime, renderer, protocol, and schema dependencies
ChangeImpact and VerificationPlan digests
availability policy for every Source/evidence artifact
```

Each reference is content-addressed. A filesystem path may be a locator or a
future projection path, but never the evidence identity. The working and stable
Source paths follow the locator/projection rules above.

The `AUTHORED` receipt does not embed the SourceObjects or the VerificationPlan.
Each is recorded once as a build-local object, and the receipt keeps
`{ digest, protocol, object: { kind, digest, path } }`; recording fails unless
the object reference matches the content digest. Readers resolve the reference
and re-check the object digest.

### FidelityResult

`fidelity-result/v3` is the immutable record of one accepted review closure:

- `subject`: Build ID, dataset key, Adapter, authored digest, and Verification
  Plan digest;
- `acceptance`: the operator's `{ reviewer, decision: "accepted", note,
  reviewedAt, previewId? }`;
- `evidence`: for Income Statement, one entry per required locale with the run
  manifest locator, evidence digest, candidate PNG digest, full-image
  similarity/MAE/size, and the per-gate summary that run recorded;
- `automatic`: the dataset-consistency digest and the per-locale gate verdicts;
- `resultDigest`.

It contains facts and one human decision, not canonical mutations.
`accept` creates it only from an explicit acceptance on fresh
inputs and never records a pending or rejected result. A missing acceptance, a
required locale without evidence-ready render evidence on the current authored
snapshot, a recorded failed gate, or missing or stale consistency evidence
fails the operation and leaves the Build `AUTHORED`. Render gates decided
pass/fail when the run was recorded, so the result does not re-judge them;
everything outside the machine gates is covered by the operator's acceptance,
not by per-check entries. A new closure requires VerificationPlan v6 and
ReviewPacket v5.

### FeedbackNote

`feedback-note/v1` records what the operator said about the current review
candidate: `{ note, date, locales?, objectIds? }` plus the Build ID and record
time. `record:workflow feedback` stores it as a build-local object, expires the
current review candidate (the review context is a semantic input of the Build
workspace, so the next `continue` re-prepares and re-renders), and lists the
other Builds of the same batch for a same-pattern sweep. A note carries no
disposition, recurrence count, or escalation state; closure later depends only
on a new candidate and a new acceptance. Whether a defect also lands a machine
gate follows the feedback protocol in
[`fidelity-loop-rules.md`](../fidelity-loop-rules.md) §4.

## Input-type Adapter Seam

Input type is the real extension Seam. There are already four Adapters, so
the Seam is not hypothetical.

| Adapter | authoring contribution | verification profile |
| --- | --- | --- |
| Income Statement | company record, financial SSOT, Sankey View, i18n, optional icon/raster assets | data consistency, one evidence-ready render per required locale that passes the d3 gates, operator acceptance |
| Revenue Metric | company record and revenue Metric observations with source, definition, conditions, confidence, and lineage | data/schema/source/i18n consistency and operator acceptance; no Sankey or d3 fidelity unless a later View requires it |
| Metric Observation | company/product metric observations with exact decimal values, units/basis, and real Source anchors | data consistency and operator acceptance; no Sankey render |
| Metric Table | one date of a many-company × many-metric table, compiled through its series definition | record, series, company and continuity checks and operator acceptance; no Sankey render |

An Adapter owns classification signatures, the Source object classes and typed
SSOT references it accepts, authored validation, its fixed Verification Plan
checklist, and semantic canonical contributions. It must not write
canonical files, update global manifests, or declare a build sealed. Those
rules remain inside the deep Build and Publication Modules, which preserves
Locality.

A future input type adds an Adapter plus its schemas and verification profile;
it does not add a parallel workflow or branch every caller.

### Adapter registry

The Seam is implemented as one module per Adapter in `scripts/lib/adapters/`
and the registry `scripts/lib/adapters/index.mjs`. Each module declares what
differs between Adapters: accepted Source media, Type Gate signature (required
and optional signals; every other signal is forbidden), facts shape, fixed
checklist, default review locales, rendered View, SSOT family and locations,
index registration, authored artifacts, display-time key and review rows.
Adapters whose facts are compiled rather than authored as objects (Metric
Observation, Metric Table) also declare `compile(input, context)` → `{ record,
objects }` and `afterCompile(root)`, which regenerates their viewer projection.
Lifecycle, workflow, review and publication code read those declarations
through the registry (`adapterFor`, `adapterRequiresRender`,
`adapterHasSankeyView`, …) and never compare Adapter ids;
`tests/adapter-seam.test.mjs` fails on any such branch outside the registry and
on a module missing part of the contract. Source object rules stay keyed by the
SSOT family an Adapter declares (`scripts/lib/source-objects.mjs`), so a new
family needs its typed `ssotRef` form and reconciliation before the Adapter can
register. Source media (extensions, classification protocol, reference role)
are registered once in `scripts/lib/source-media.mjs`.

The Metric Table history before its first screenshot Source (weekly comps
2020-06 … 2026-05) was not read from a Source in this repository: a one-time
seed (`scripts/import-metric-table-seed.mjs`) wrote two records from a reviewed,
machine-local transcription, with every repaired cell listed under
`corrections`. The seed records, the series definition and the company records
they need entered the canonical tree as contributions of the first Metric Table
Build; later weeks enter only through Builds.

## Hashes, time, and invalidation

`acceptedAt` is recorded once when a seal succeeds and is stable lifecycle
data. It replaces commit-time/mtime feedback loops in authoring closure.
Commit history may still be displayed separately, but it cannot determine
whether a build is complete.

`baseCanonicalDigest` identifies the canonical snapshot against which the
build was authored and sealed. The seal binds at least:

```text
Source + SourceClassification + SourceObjects + ArtifactManifest
Adapter/schema + renderer/runtime + protocol/rules
required locales + closure + staged baseline
canonical contributions/path claims + baseCanonicalDigest
```

Invalidation is explicit:

| changed input | effective recovery point |
| --- | --- |
| Source bytes, key, availability identity, or intake classification | create a successor build; do not mutate the old Source/intake fact |
| Source objects or authored contribution | `AUTHORED`; prepare a fresh v6 Plan/v5 packet, then rerun closure, baseline staging, and seal |
| Adapter/schema, renderer, protocol, required locale, or Verification Plan | `AUTHORED`; existing authored artifacts may be reused only if the new Adapter accepts them |
| accepted closure | `CLOSED`; restage baseline and reseal |
| staged baseline content or policy | `BASELINE_STAGED`; reseal without using it as proof |
| canonical base before publish | Publication becomes `CONFLICTED`; replan and reseal against the new base |

Relocating the exact Source bytes from `pending/` to `processing/`, or from
`processing/` to the stable projection, is not a changed input. The Build keeps
the intake digest identity; every claim and recovery must verify
the bytes against it. A digest mismatch follows the Source-bytes row above.

Queries must report both the historical state and effective freshness. A
historical `SEALED` label with mismatched current digests is stale and cannot
be published.

This distinction is implemented for authored files: inspection re-hashes the
current bytes. If any recorded artifact is missing or its digest changes, the
historical `SEALED` receipt remains auditable while `effectiveState` becomes
`AUTHORED` and `fresh` becomes false.

## Transition invariants

- One Build is serial by version; different Builds may run in parallel.
- The `processing/` locator is a per-key working lease, not a state transition;
  intake claims are no-clobber and digest-checked, and relocation follows
  [`asset-workflow.md`](../asset-workflow.md) §7 without lifecycle receipts.
- Every state-changing operation has an idempotency identity and an expected
  aggregate version.
- Artifacts are stored and hash-verified before a state event references
  them; failed state recording may leave garbage-collectable blobs, not a
  partial canonical change.
- Build-local evidence never writes canonical state.
- A new `AUTHORED` review snapshot requires the complete flat Source object
  list and successful reconciliation against the actually loaded authored SSOT/View;
  declared intent cannot substitute for the authored values.
- `CLOSED` requires current evidence for every check in the Adapter's fixed
  Plan plus the operator acceptance; absence is not success.
- `SEALED` is fresh only for its exact digest set.
- Only fresh sealed contributions enter Publication.

## Workspace storage

`trace-record-list/v1` (chunked large record arrays) and `workspace-storage/v1`
(immutable base plus independently writable local changes) are storage
encodings only: logical JSON, receipt chains, object digests and lifecycle
protocols are unchanged, and compaction never accepts, closes, seals, publishes
or relocates a Source. Operations (`compact`, `materialize`, `share-assets`) are
owned by [`local-environments.md`](../local-environments.md); retention by
[`artifact-retention.md`](../artifact-retention.md).
