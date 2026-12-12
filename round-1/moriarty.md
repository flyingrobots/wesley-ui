# Moriarty testimony (labeled sequential completion)

Case: wesley-ui-pr-29-r1-2026-12-12  
Role: Moriarty  
Manner: plain  
Subject head at probe time: `c743c6c…` (F2 blobs identical on `c09b7e2…`; DELTA_ANCESTOR)  
Front-office re-run of green path on `c09b7e2…`: EXECUTED (verify:parity exit 0; parity.test 5/5)

## Execution basis

Fair-copy mutants under `evidence/moriarty/mutants/` with `BIJOU_ROOT` pin `21ec943e107cbbbc3aa574309aee210e9758050d`. Summary: `mutants/summary.json`, `mutants/report.json`.

## Attempts

M-A-1 control-unmutated — NOT_REPRODUCED defect. verify:parity 0; parity 5/5.

M-A-2 wrap-oracle-digests-with-wui-labels — CONFIRMED_FINDING. Patch copies `oracle.digests` into `wuiDigests` labels. verify:parity 0; parity 5/5; full npm test 23/23.

M-A-3 one-path-copy-oracle-to-wui-labels — CONFIRMED_FINDING. Skips `compileSdl`; fabricates wui digests from oracle. verify:parity 0; parity 5/5.

M-A-4 compileSdl-wraps-oracle-skips-emit — CONFIRMED_FINDING. Returns oracle digests from compileSdl (emitUiScene still called). verify:parity 0; parity 5/5; npm test 23/23.

M-A-5 compileSdl-copies-oracle-no-emit — INCONCLUSIVE for parity gate alone (parity greens) but corpus fails. Shows parity gate alone does not require a real scene.

M-A-6 break-emit-scene-extra-metadata — NOT_REPRODUCED as escape (KILLED). verify:parity 1; parity fails.

M-A-7 break-wui-hash-constant — KILLED. verify:parity 1.

M-A-8 oracle-skips-lower-hashes-artifact-as-scene — KILLED. verify:parity 1.

M-A-9 mismatch-declared-sceneHash / artifactHash — fail closed; corpus fixture file SHA unchanged.

## Findings

M-F-1. Same as H-F-1: wrapping / one-path false-green of `verify:parity` and the anti-wrapping parity test. HIGH. CONFIRMED.

M-F-2. Digest mismatch and declared-digest disagreement fail closed without regenerating T1 corpus bytes. INFORMATIONAL positive control. No product defect.

## Distinct-WUI claim

Survives only as a description of the unmutated source graph (emitUiScene + wui.hash after shared SDL parse). Does not survive as a gate property under wrap/one-path mutants. Deferred Wesley parse is in-scope disclosure for F2, not the false-green vector that landed.
