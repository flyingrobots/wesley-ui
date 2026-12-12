# Holmes testimony (labeled sequential; fresh Task aborted)

Case: wesley-ui-pr-29-r1-2026-12-12  
Role: Holmes  
Manner: plain  
Reviewed head (current): `c09b7e2aceae9d5c57fb413353bbc27c9dc859ec`  
Prior sealed ancestor: `c743c6c30c6e18189b246e60e002ac2c98d67a68` (DELTA_ANCESTOR; F2 parity blobs unchanged)  
Author overlap: none (front office did not author PR #29)  
Basis: SOURCE + EXECUTED verify:parity / parity.test on c09b7e2; Moriarty mutant report as REPORTED

## Scope note

Initial Task subagents aborted before filing HOLMES.md. This labeled pass inspects the same sealed F2 surface plus the merge delta (origin/main #28 + conflict resolution).

## Claims

H-C-1. `npm run verify:parity` and CI Dual-compile parity step fail on digest mismatch.  
SUPPORTED. SOURCE: `parity.ts` compareParityDigests; `cli.ts` exit 1; workflow test.yml; EXECUTED mismatch mutants in Moriarty report; EXECUTED green path on c09b7e2.

H-C-2. Comparator docs cite R1 inventory and T1 corpus.  
SUPPORTED. SOURCE: `docs/dual-compile-parity.md` Comparator rules; AGENTS.md F2 bullets.

H-C-3. Gate/fix path does not regenerate T1 fixtures on mismatch.  
SUPPORTED. SOURCE: parity.ts has no fixture writes; parity.test asserts corpus bytes unchanged; EXECUTED mismatch-declared-* corpus_unchanged true.

H-C-4. Bijou production authoring unchanged by this PR.  
SUPPORTED. SOURCE: dual-compile-parity.md; AGENTS.md; no Bijou package edits in PR diff.

H-C-5. Merge c09b7e2 preserves F2 exports and AGENTS F2 validation alongside F3.  
SUPPORTED. SOURCE: index.ts exports verifyDualCompileParity + refusal API; AGENTS.md lists both F2 and F3; diff c743c6c..c09b7e2 leaves parity.ts/parity.test.ts/compile.ts/oracle-adapter/dual-compile-parity.md/workflow/package.json at 0 bytes.

H-C-6. Shipped WUI path computes digests via `emitUiScene` + `wui.hashUiSceneValue` after shared oracle SDL→artifact.  
SUPPORTED for current source. SOURCE: compile.ts; emit-scene.ts has no Bijou imports; docs disclose shared parse.

H-C-7. Path-id / label assertions prevent Bijou-only wrapping false-green.  
REFUTED. REPORTED+SOURCE mutants: `one-path-copy-oracle-to-wui-labels` skips `compileSdl` and greens verify:parity + parity.test; `wrap-oracle-digests-with-wui-labels` copies oracle.digests into wuiDigests and greens; `compileSdl-wraps-oracle-skips-emit` returns oracle digests from compileSdl and greens full npm test. Docs claim path-id assertions would fail a Bijou-twice gate (`docs/dual-compile-parity.md`).

H-C-8. Deferred Wesley parse replacement fails issue #11 “WUI path distinctly.”  
REFUTED as automatic fail for F2. SOURCE: #11 out of scope includes parser retirement; Approach is dual compile on pinned inputs; F1 already used temporary oracle for SDL→artifact; F2 docs disclose deferred Wesley parse. Distinctness owed at lower/emit+hash layer for this slice—not full dual parse—subject to H-C-7.

## Findings

H-F-1. Anti-wrapping assurance is label-only; Bijou-digest wrapping greens the gate.  
Status: CONFIRMED. Severity: HIGH. Origin: INTRODUCED.  
Basis: SOURCE + REPORTED (Moriarty mutants report.json / summary.json).  
Impact: If parity/compile are edited to reuse oracle digests under `wui` labels (or skip `compileSdl`), CI `verify:parity` and the test titled to prevent false-green stay green → merge-gate audience accepts false parity → violates #11 risk/acceptance that wrapping Bijou-only is forbidden.  
Decision relevance: acceptance “Gate invokes WUI path distinctly / false green via wrapping Bijou only is forbidden.”

H-F-2. Stale “until F2” / `replacedBy` #11 wording remains after F2 ships.  
Status: CONFIRMED. Severity: LOW. Disposition candidate: FOLLOW_UP.  
Evidence: docs/compile-profile.md Table 2; profile JSON replacedBy.

## Coverage limits

- No sealed Docker gate in this repo; local/CI npm only.  
- Fresh Holmes Task packet not completed; this is labeled sequential with prior front-office exposure to Watson deposition and Moriarty mutant outputs.  
- Blind pass on repair not applicable (no heal authorized).
