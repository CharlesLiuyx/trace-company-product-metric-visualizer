# Metric Table records

This file owns the field format of a Metric Table: many companies × many
metrics on one date, printed as a table (for example the weekly Clouded
Judgement SaaS comps). Two kinds of files live in `data/metric-tables/`:

- `series/<series-id>.json` (`metric-table-series/v1`): the series definition.
  It owns metric definitions, printed headers, company names and checks, so a
  Source only carries the date and the rows as printed.
- `<key>.json` (`metric-table/v1`): one record per Source key.

The generated `data/metric-tables.js` (`pnpm update:metric-tables`) is the viewer
projection, not another editable SSOT. `pnpm verify:metric-tables` (part of
`pnpm check`) checks every record. Shared contracts are in the
[schema index](../schema.md); how a Source is read is owned by
[dynamic-dataset-workflow.md](../../docs/dynamic-dataset-workflow.md).

## Series

```json
{
  "protocol": "metric-table-series/v1",
  "id": "us-saas-comps-weekly",
  "name": "US public SaaS comps (weekly)",
  "publisher": { "name": "Clouded Judgement", "author": "Jamin Ball", "url": "https://cloudedjudgement.substack.com/" },
  "subjectType": "company",
  "timeGrain": "week",
  "basis": "Third-party weekly compilation; values as printed.",
  "aggregateRows": ["Overall Average", "Overall Median"],
  "checks": {
    "evRevenueIdentity": { "ev": "enterprise_value", "revenue": "ltm_revenue", "multiple": "ev_ltm_revenue" },
    "ruleOf40": [{ "total": "rule_of_40_ltm", "parts": ["revenue_growth_ltm", "fcf_margin_ltm"], "from": "2021-01-01" }],
    "weekOverWeek": { "marketCap": "market_cap", "enterpriseValue": "enterprise_value", "price": "share_price", "revenue": "ltm_revenue" }
  },
  "metrics": [
    { "id": "ev_next_fy_revenue", "name": "EV / next fiscal year revenue", "group": "Rev Multiple",
      "header": ["Rev Multiple", "<year>"], "kind": "multiple", "unit": "x", "currency": null,
      "definition": "…", "i18n": { "zh": { "name": "…", "group": "…", "definition": "…" } } }
  ],
  "subjects": { "Palo Alto": "palo-alto", "8X8": "8x8", "SurveyMonkey": "momentive" },
  "i18n": { "zh": { "name": "…", "basis": "…" } }
}
```

- `header` is the printed column header, group first. `<year>` matches any
  four-digit fiscal year (the column title changes every year).
- `kind` fixes how a printed cell parses: `money` (`$1,234`, `($58)`, `-$165`;
  USD millions), `price` (`$142`, `$86.5`), `percent` (`46%`, `(20%)`),
  `multiple` (`63.5x`), `months` (`42 Months`). `NA` and `NM` are empty cells
  with that reason. Anything else fails; a cell is never guessed.
- `subjects` maps every printed company name to a `data/company-metadata` key.
  A new name is added here (and its company record created) before the Source
  that prints it.
- `aggregateRows` are publisher statistics (averages, medians, percentiles);
  Sources may list them under `aggregateRows` and they are not stored.
- `checks` name the identities and week-over-week continuity rules below.

## Record

```json
{
  "protocol": "metric-table/v1",
  "key": "us-saas-comps-weekly-2026-06-05-p1",
  "series": "us-saas-comps-weekly",
  "period": { "from": "2026-06-05", "to": "2026-06-05" },
  "source": { "medium": "image", "locator": "input/processed/<key>.png", "digest": "sha256:…",
              "availability": "local-only", "publisher": "Clouded Judgement", "width": 2000, "height": 873 },
  "lineage": "…",
  "metrics": ["market_cap", "enterprise_value", "…"],
  "rows": [["2026-06-05", "palantir", 339699, 331991, 63.5, "…"]],
  "nullReasons": { "NM": [[0, "ev_ltm_fcf"]] },
  "flags": [{ "row": 12, "metric": "ev_ltm_revenue", "flag": "source_definition_variance", "note": "…" }],
  "corrections": [{ "row": 3, "metric": "gross_margin", "literal": "$1", "value": 89, "rule": "carry_equal_neighbours",
                    "confidence": "high", "evidence": "…" }],
  "confirmations": [{ "subject": "yext", "metric": "enterprise_value", "reason": "printed this way" }],
  "excluded": [{ "label": "Overall Median", "reason": "aggregate row computed by the publisher" }],
  "questions": []
}
```

- `rows` are `[date, companyKey, …values]` in `metrics` order. Values are the
  printed numbers in the metric's unit (`46%` → `46`); `null` is an empty cell
  (`NA` unless `nullReasons` says otherwise).
- A record never repeats a company/date already present in another record of
  the same series.
- `corrections` are the only way a stored value differs from the Source text.
  Each names the rule and evidence (same row, neighbouring weeks, a stated
  identity) and a confidence. The reviewed 2020-06 … 2026-05 seed carries its
  context repairs here; a screenshot Source normally has none. When the operator
  directs one, the facts carry it as
  `corrections: [{ row, metric, literal, subject | value, rule, confidence, evidence }]`
  (`row` indexes `table.rows`; `literal` repeats the printed text): metric
  `"(row)"` assigns a misprinted row name to `subject`, a metric id replaces an
  unreadable or wrong cell with `value`. Compile copies them to the record with
  the record row index.
- A Source may also be UTF-8 text (a table reconstructed from other material).
  Its facts map each column to the series' printed header and normalize cells
  to the printed formats; an optional facts `lineage` replaces the default
  lineage sentence and says how the table was built.
- `flags` mark values kept as printed although a check disagrees (for example a
  publisher multiple on a different revenue base). Viewers leave flagged points
  out of trend lines.

## Checks

For every row, and against the company's latest earlier row in the series:

| check | rule |
| --- | --- |
| EV / revenue identity | `EV / LTM revenue` equals the printed multiple within max(0.15x, 3%) |
| Rule of 40 | total equals the sum of its parts within 1.5 points (from the rule's `from` date) |
| share count | market cap / price moves less than 15% week over week (prices of $5 and up) |
| net debt | `EV − market cap` moves less than 10% of market cap + 5, unless LTM revenue changed that week (new balance sheet) |
| LTM revenue | moves less than 30% week over week |

A finding on a new Source blocks review until the cell is transcribed again or
the Source's facts confirm it (`confirmations`). Findings in the multi-week seed
are recorded as `flags`.

A `value` Source object references one cell as
`{ family: 'metric-table', date, subject, metric }`; facts compile one object per
printed number.
