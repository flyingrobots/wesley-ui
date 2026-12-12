<!-- case-input-sha256: 74d794c8523273ab324fcbed212983a8c1fd3580440ef4481d8cf37127f64a99 -->

# Provisional findings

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
