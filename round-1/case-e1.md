<!-- case-input-sha256: dafa2f39a6fb3f36ca81f8d25b6bbcb264d87d519031f074a7edb8770ee6b0a0 -->

# Case wesley-ui-pr-28-r1-2026-12-12

Decision: READY.

## Case header

```json
{
  "acceptance_criteria": [
    "Each D7 refusal row has a fixture and expected typed outcome (docs/residuals-refusal-matrix.md)",
    "Successful degrade without refusal fails the suite",
    "Production Bijou path unchanged"
  ],
  "audience": [
    "Taskalisk merge gate / maintainer",
    "F5 refusal-suite consumers"
  ],
  "author_overlap": "Front office did not author PR. Sequential labeled inquiries due to delayed Task depositions.",
  "authorized_actions": [
    "review",
    "bounded probes",
    "file/post case on PR"
  ],
  "authorized_tools": [
    "read",
    "shell",
    "gh",
    "baker-street scripts"
  ],
  "budget": "focused three inquiries + recall + check",
  "capabilities": {
    "fresh_contexts": true,
    "sequential_fallback": true,
    "task_depositions_filed_in_time": false
  },
  "case_id": "wesley-ui-pr-28-r1-2026-12-12",
  "evidence_locations": {
    "case": "~/.grok/baker-street-cases/wesley-ui-pr-28-r1-2026-12-12",
    "worktree": "~/git/wesley-ui-12"
  },
  "exclusions": "F2 dual-compile; host receipts; security-release; merge/undraft",
  "execution": "Source + BIJOU_ROOT npm test + run_mutant fair copy",
  "phase": "decision",
  "plain": true,
  "prior_case": "NONE",
  "requested_decision": "Merge readiness of PR #28 head against issue #12 Acceptance (D7 fixtures+typed outcomes; silent degrade fails suite; production Bijou path unchanged).",
  "review_basis": "FULL",
  "review_series": "github:flyingrobots/wesley-ui/pull/28",
  "round": 1,
  "round_budget": 2,
  "scope": "Focused F3 refusal parity vs #12 Acceptance",
  "sealed_basis": {
    "base": "c1b371a9b0546a36146d0c006b423fc1d2cf5875",
    "bijou_pin": "21ec943e107cbbbc3aa574309aee210e9758050d",
    "dirty_untracked": "NONE",
    "head": "b5d0af3ae28d242a41d21f010d11e5b341b4ab72",
    "merge_base": "c1b371a9b0546a36146d0c006b423fc1d2cf5875",
    "repository": "flyingrobots/wesley-ui",
    "worktree": "~/git/wesley-ui-12"
  },
  "separation": "Task agents commissioned; depositions completed as sequential labeled front-office passes with disclosed exposure when Task papers were not yet filed.",
  "target": "github:flyingrobots/wesley-ui/pull/28",
  "tier": "focused",
  "timestamp": "2026-12-12T07:20:00Z",
  "write_directory": "~/.grok/baker-street-cases/wesley-ui-pr-28-r1-2026-12-12"
}
```

## Findings reckoning

- CRITICAL: 0
- HIGH: 0
- MODERATE: 2
- LOW: 1
- INFORMATIONAL: 3
- UNKNOWN: 0

## Why READY is withheld

```json
[]
```

## Findings

```json
[
  {
    "basis": [
      "SOURCE"
    ],
    "disposition": "FOLLOW_UP",
    "id": "F-1",
    "mechanism": "Fixture expansion-budget-documented catalogs expectedOutcome Refuse while suite/law Admit when policy.expansionBudget is absent; notes disclose intent.",
    "notes": "Does not unpaid Acceptance; exhausted-budget fixture remains Refuse.",
    "severity": "LOW",
    "sources": [
      "repo:docs/oracle/refusal-fixtures.json@b5d0af3ae28d242a41d21f010d11e5b341b4ab72",
      "repo:packages/wesley-ui/src/refusal-parity.test.ts@b5d0af3ae28d242a41d21f010d11e5b341b4ab72",
      "evidence/holmes/HOLMES.md#H-F-1",
      "evidence/moriarty/MORIARTY.md#M-F-1",
      "evidence/watson/WATSON_FIRST.md#W-F-1"
    ],
    "status": "CONFIRMED"
  },
  {
    "basis": [
      "SOURCE"
    ],
    "disposition": "FOLLOW_UP",
    "id": "F-2",
    "mechanism": "residuals-refusal-matrix.md frontmatter still presents Q5 as awaiting maintainer merge / draft though decision #6 landed; F3 only adds fixture pointer.",
    "severity": "INFORMATIONAL",
    "sources": [
      "repo:docs/residuals-refusal-matrix.md@b5d0af3ae28d242a41d21f010d11e5b341b4ab72",
      "evidence/watson/WATSON_FIRST.md#W-F-2"
    ],
    "status": "CONFIRMED"
  },
  {
    "basis": [
      "SOURCE"
    ],
    "disposition": "FOLLOW_UP",
    "id": "F-3",
    "mechanism": "Most suite assertions are hardcoded rather than driven by refusal-fixtures.json expectedCodes.",
    "severity": "INFORMATIONAL",
    "sources": [
      "evidence/holmes/HOLMES.md#H-F-2",
      "repo:packages/wesley-ui/src/refusal-parity.test.ts@b5d0af3ae28d242a41d21f010d11e5b341b4ab72"
    ],
    "status": "CONFIRMED"
  },
  {
    "basis": [
      "SOURCE"
    ],
    "disposition": "FOLLOW_UP",
    "id": "F-4",
    "mechanism": "unsupported-settings preflight only checks policy.requiredOutputMode versus outputMode.",
    "severity": "INFORMATIONAL",
    "sources": [
      "evidence/moriarty/MORIARTY.md#M-F-2",
      "repo:packages/wesley-ui/src/refusal/bloom-preflight.ts@b5d0af3ae28d242a41d21f010d11e5b341b4ab72"
    ],
    "status": "CONFIRMED"
  },
  {
    "basis": [
      "SOURCE"
    ],
    "disposition": "FOLLOW_UP",
    "id": "F-5",
    "mechanism": "Presentation-theme digest test hashes the same scene twice and varies settings chrome; does not apply a theme mutation through a bloom path (Task Watson W-F-5).",
    "severity": "MODERATE",
    "sources": [
      "evidence/watson/WATSON_FIRST.md#W-F-5",
      "repo:packages/wesley-ui/src/refusal-parity.test.ts@b5d0af3ae28d242a41d21f010d11e5b341b4ab72"
    ],
    "status": "CONFIRMED"
  },
  {
    "basis": [
      "SOURCE"
    ],
    "disposition": "FOLLOW_UP",
    "id": "F-6",
    "mechanism": "Static-action golden names static/pipe/inspection; suite exercises static outputMode only (Task Watson W-F-6).",
    "severity": "MODERATE",
    "sources": [
      "evidence/watson/WATSON_FIRST.md#W-F-6"
    ],
    "status": "CONFIRMED"
  }
]
```

## Rulings

```json
[
  {
    "assessment": "SUPPORTED",
    "evidence": [
      "12/12 matrix cases covered in refusal-fixtures.json",
      "refusal-parity.test.ts catalog coverage test + per-row asserts",
      "docs/oracle/refusal-fixture-index.md"
    ],
    "id": "ruling-acceptance-fixtures",
    "proposition": "Each D7 Bijou-oracle refusal/admit row has a fixture and expected typed outcome."
  },
  {
    "assessment": "SUPPORTED",
    "evidence": [
      "silent-degrade-guard test",
      "mutant silent-degrade-admits KILLED (exit 1, Admit vs Refuse)"
    ],
    "id": "ruling-silent-degrade",
    "proposition": "Successful degrade without typed refusal fails the suite."
  },
  {
    "assessment": "SUPPORTED",
    "evidence": [
      "empty diff on oracle-adapter/compile/emit/profile",
      "AGENTS.md statement; additive refusal exports only"
    ],
    "id": "ruling-bijou-path",
    "proposition": "Production Bijou path unchanged."
  }
]
```

## Path to READY

```json
[]
```

## Batched follow-ups

```json
[
  "F-1",
  "F-2",
  "F-3",
  "F-4",
  "F-5",
  "F-6"
]
```

## Probe triage

```json
[
  {
    "disposition": "ARCHIVE",
    "id": "P-1",
    "origin": "M-A-2 silent-degrade-admits",
    "rationale": "Contract already in maintained silent-degrade-guard and origin-coverage tests; mutant killed."
  }
]
```

## Coverage matrix

```json
[]
```

## Notes

```json
"Valid only for head b5d0af3ae28d242a41d21f010d11e5b341b4ab72, Bijou pin 21ec943e107cbbbc3aa574309aee210e9758050d, examined scope. Sequential inquiry fallback disclosed. Fresh blind code pass: not separately required (no post-investigation repairs). Decision check SEQUENTIAL_SELF_CHECK. E-1: late Task Watson first deposition preserved; READY unchanged."
```

Valid only for the recorded artifacts, environment, and examined scope. Reassess affected claims when these change.
