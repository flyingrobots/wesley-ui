# Watson recall

Case: wesley-ui-pr-29-r1-2026-12-12  
Frozen first deposition: evidence/watson/WATSON_FIRST.md (head c743c6c; F2 docs unchanged on c09b7e2; AGENTS.md blob advanced by merge)  
Manner: plain  
Phase: recall after Holmes + Moriarty freeze

## Preserve first deposition

Unchanged. Delta note: on c09b7e2, AGENTS.md keeps F2 verify:parity bullets and adds F3 refusal line; index.ts exports both F2 parity and F3 refusal APIs. First-deposition AGENTS blob id is historical.

## Repair Menu

W-R-1 (→ R-1). TEST/CODE: Make Bijou-only wrapping fail the gate. Kill mutants equivalent to `one-path-copy-oracle-to-wui-labels` and `compileSdl-wraps-oracle-skips-emit` (instrument that WUI digests come from compileSdl/emitUiScene/wui.hash, or equivalent observable). Audience: merge-gate / maintainers. Disposition: REQUIRED_REPAIR. Scope: THIS_CHANGE. Validation: PROPOSED until RED on wrap mutant and GREEN on control.

W-R-2 (→ R-2). DOC: Retract or narrow `docs/dual-compile-parity.md` claim that path-id assertions alone defeat Bijou-twice wrapping; align test title with actual assurance. Disposition: REQUIRED_REPAIR (supports R-1 / corrects false reassurance). Scope: THIS_CHANGE.

W-R-3. DOC: Replace “until F2” / `replacedBy` #11 leftovers in compile-profile Table 2 and profile JSON. Disposition: FOLLOW_UP. Finding W-F-stale / H-F-2.

W-R-4. DOC: State allowed mismatch fix surfaces (emit/hash/oracle/pin/declaredDigests) vs forbidden T1 golden regen. Disposition: FOLLOW_UP (Watson W-O-20 ambiguity).

W-R-5. DOC: Local Bijou pin checkout steps. Disposition: FOLLOW_UP.

## Probe triage

W-P-1. Promote wrap/one-path detection into maintained parity suite (MINIMIZE_THEN_PROMOTE from Moriarty mutants). Depends on R-1. PROPOSED.

W-P-2. Archive break-emit / break-hash / oracle-skips-lower as investigative evidence that genuine divergence is detected when digests are used. ARCHIVE.

## Adverse consequence

R-1/R-2 meet records adverse-consequence rule: acceptance risk forbids wrapping false-green; docs reassure readers path-ids prevent it; mutants refute that reassurance → wrong merge-gate action.
