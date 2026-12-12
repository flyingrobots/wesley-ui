<!-- case-input-sha256: 74d794c8523273ab324fcbed212983a8c1fd3580440ef4481d8cf37127f64a99 -->

# Case wesley-ui-pr-29-r1-2026-12-12

Decision: CHANGES_REQUIRED.

## Case header

```json
{
  "acceptance_criteria": [
    "CI or documented command fails on digest mismatch",
    "Comparator rules cite R1 and T1",
    "No fixture regeneration in the fix path for a mismatch",
    "Gate invokes WUI path distinctly (false green via wrapping Bijou only is forbidden)",
    "Bijou production authoring unchanged"
  ],
  "audience": [
    "Taskalisk merge-gate coordinator",
    "wesley-ui maintainers",
    "operators running verify:parity / CI"
  ],
  "authorized_actions": [
    "inspect",
    "bounded probes",
    "case files",
    "file/post on PR"
  ],
  "authorized_tools": [
    "Read",
    "Grep",
    "Glob",
    "Shell",
    "case-store Write",
    "gh",
    "baker-street scripts"
  ],
  "budget": "Focused F2 parity decision; stop when merge-readiness supported or required repairs named",
  "capabilities": {
    "continuation": true,
    "fresh_contexts": true,
    "remote_gh": true
  },
  "case_id": "wesley-ui-pr-29-r1-2026-12-12",
  "evidence_locations": {
    "case_root": "baker-street case store wesley-ui-pr-29-r1-2026-12-12",
    "ledger": "baker-street findings.jsonl",
    "subject": "wesley-ui-11 worktree"
  },
  "execution": {
    "probes": "bounded npm verify:parity and fair-copy mutants",
    "subject_writes": "FORBIDDEN"
  },
  "phase": "issue",
  "plain": true,
  "prior_case": "NONE",
  "requested_decision": "Merge readiness of head against flyingrobots/wesley-ui#11 Acceptance (F2 dual-compile parity)",
  "review_series": "github:flyingrobots/wesley-ui/pull/29",
  "round": 1,
  "round_budget": 2,
  "scope": "Focused F2 dual-compile parity gate + tests; conflict resolution after #28; WUI-path distinctness vs wrap false-green",
  "sealed_basis": {
    "base": "5f353ccb3741b6bcf286d4107d897d6e9c896c29",
    "bijou_oracle_pin": "21ec943e107cbbbc3aa574309aee210e9758050d",
    "dirty_untracked": "NONE",
    "front_office_authored_target": false,
    "head": "c09b7e2aceae9d5c57fb413353bbc27c9dc859ec",
    "merge_base": "5f353ccb3741b6bcf286d4107d897d6e9c896c29",
    "pr_is_draft": true,
    "prior_reviewed_ancestor": "c743c6c30c6e18189b246e60e002ac2c98d67a68",
    "review_basis": {
      "from_head": "c743c6c30c6e18189b246e60e002ac2c98d67a68",
      "method": "DELTA_ANCESTOR",
      "to_head": "c09b7e2aceae9d5c57fb413353bbc27c9dc859ec"
    }
  },
  "separation": "Watson first deposition fresh; Holmes/Moriarty Task aborted then labeled sequential completion with disclosed exposure; checker SEQUENTIAL_SELF_CHECK",
  "target": "github:flyingrobots/wesley-ui/pull/29",
  "tier": "focused",
  "timestamp": "2026-12-12T07:25:00-08:00",
  "write_directory": "case store outside subject"
}
```

## Findings reckoning

- CRITICAL: 0
- HIGH: 1
- MODERATE: 1
- LOW: 2
- INFORMATIONAL: 0
- UNKNOWN: 0

## Why READY is withheld

```json
[
  "F-1",
  "F-2"
]
```

## Findings

```json
[
  {
    "basis": [
      "SOURCE",
      "EXECUTED",
      "REPORTED"
    ],
    "disposition": "REQUIRED_REPAIR",
    "id": "F-1",
    "mechanism": "Parity gate and anti-wrapping test accept path-id labels while Bijou oracle digests are reused as wui (one-path skip compileSdl; wrap/copy oracle digests; compileSdl returns oracle digests)",
    "notes": "Maps H-F-1 / M-F-1. Deferred Wesley parse is disclosed and in F2 scope; this finding is about wrapping false-green, not parse replacement.",
    "severity": "HIGH",
    "sources": [
      "evidence/moriarty/mutants/summary.json",
      "evidence/moriarty/mutants/report.json",
      "repo:packages/wesley-ui/src/parity.ts",
      "repo:packages/wesley-ui/src/parity.test.ts",
      "repo:docs/dual-compile-parity.md"
    ],
    "status": "CONFIRMED"
  },
  {
    "basis": [
      "SOURCE",
      "EXECUTED"
    ],
    "disposition": "REQUIRED_REPAIR",
    "id": "F-2",
    "mechanism": "Docs claim path-id assertions alone would fail a Bijou-digests-twice gate; mutants refute that reassurance",
    "notes": "Paired with F-1; false operator reassurance.",
    "severity": "MODERATE",
    "sources": [
      "repo:docs/dual-compile-parity.md",
      "evidence/moriarty/mutants/summary.json"
    ],
    "status": "CONFIRMED"
  },
  {
    "basis": [
      "SOURCE"
    ],
    "disposition": "FOLLOW_UP",
    "id": "F-3",
    "mechanism": "Stale until-F2 / replacedBy #11 wording after F2 ships",
    "severity": "LOW",
    "sources": [
      "repo:docs/compile-profile.md",
      "repo:packages/wesley-ui/profile/wui-compile-profile.json"
    ],
    "status": "CONFIRMED"
  },
  {
    "basis": [
      "SOURCE"
    ],
    "disposition": "FOLLOW_UP",
    "id": "F-4",
    "mechanism": "Mismatch fix-path guidance does not name allowed repair surfaces vs profile declaredDigests",
    "severity": "LOW",
    "sources": [
      "repo:docs/dual-compile-parity.md",
      "evidence/watson/WATSON_FIRST.md"
    ],
    "status": "CONFIRMED"
  }
]
```

## Rulings

```json
[
  {
    "basis": "Issue #11 out of scope includes parser retirement; Approach is dual compile on pinned inputs; docs disclose temporary adapter; distinctness owed at lower/emit+hash layer",
    "id": "ruling-1",
    "proposition": "Deferred Wesley parse / shared oracle-adapter for SDL→bijou-block/1 does not by itself fail #11 distinct-WUI acceptance for F2",
    "result": "HELD"
  },
  {
    "basis": "git diff c743c6c..c09b7e2 leaves parity/compile/oracle-adapter/dual-compile-parity/workflow/package.json unchanged; AGENTS/index show both surfaces",
    "id": "ruling-2",
    "proposition": "Merge c09b7e2 conflict resolution kept F2 and F3 AGENTS lines and index exports without altering F2 parity implementation blobs",
    "result": "HELD"
  }
]
```

## Path to READY

```json
[
  "F-1",
  "F-2"
]
```

## Batched follow-ups

```json
[
  "F-3",
  "F-4"
]
```

## Probe triage

```json
[
  {
    "disposition": "MINIMIZE_THEN_PROMOTE",
    "id": "P-1",
    "originating": "M-A-2/M-A-3/M-A-4",
    "rationale": "Wrap/one-path detection must become a maintained parity regression",
    "validation": "PROPOSED"
  },
  {
    "disposition": "ARCHIVE",
    "id": "P-2",
    "originating": "M-A-6/M-A-7/M-A-8",
    "rationale": "Shows genuine emit/hash/oracle divergence is detected when digests are used"
  }
]
```

## Coverage matrix

```json
[]
```

## Notes

```json
[
  "Acceptance met except distinct-WUI / anti-wrapping: mismatch fail-closed, R1/T1 cites, no fixture regen, Bijou authoring unchanged — EXECUTED/SOURCE on c09b7e2.",
  "Fresh blind code pass: not performed (no repair integrated this round). Coverage limit.",
  "Checker: SEQUENTIAL_SELF_CHECK by front office."
]
```

Valid only for the recorded artifacts, environment, and examined scope. Reassess affected claims when these change.
