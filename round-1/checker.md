# Decision check

Reviewer basis: SEQUENTIAL_SELF_CHECK (front office; no fresh checker agent).  
Prior exposure: authored case.json synthesis; read Watson first, Holmes labeled, Moriarty labeled, mutant summaries.  
Author overlap with PR #29: none.

## Mandatory checks

| ID | Result | Notes |
| --- | --- | --- |
| Acceptance: mismatch fails | HOLDS | CI + verify:parity + mutants mismatch-declared / break-* |
| Acceptance: cite R1/T1 | HOLDS | dual-compile-parity.md + AGENTS.md |
| Acceptance: no fixture regen | HOLDS | parity.ts; corpus_unchanged on mismatch mutants |
| Acceptance: distinct WUI / no wrap false-green | FAILS | F-1/F-2; one-path and wrap mutants green the gate |
| Acceptance: Bijou authoring unchanged | HOLDS | docs + no Bijou edits |
| Deferred Wesley parse OK for F2 | HOLDS | ruling-1; #11 out of scope parser retirement |
| Merge conflict resolution | HOLDS | ruling-2; F2+F3 kept |
| Required repairs F-1/F-2 | HOLDS obligation | path_to_ready |
| Follow-ups F-3/F-4 | HOLDS as non-blocking | |
| Probe P-1/P-2 | HOLDS dispositions | P-1 PROPOSED |
| Draft decision CHANGES_REQUIRED | HOLDS | open HIGH F-1 |

## Recommendation

Issue CHANGES_REQUIRED as drafted for head `c09b7e2aceae9d5c57fb413353bbc27c9dc859ec`.  
Do not undraft until R-1/R-2 land and wrap/one-path mutants are killed.
