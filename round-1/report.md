## Current findings and repairs

### F-1 HIGH — REQUIRED_REPAIR

Path-id / label checks do not prevent Bijou-only wrapping. Fair-copy mutants `one-path-copy-oracle-to-wui-labels` (skips `compileSdl`), `wrap-oracle-digests-with-wui-labels`, and `compileSdl-wraps-oracle-skips-emit` leave `verify:parity` and `parity.test.ts` green, including the test titled to stop false-green. Genuine emit/hash divergence is detected when digests are used (`break-emit-scene-*`, `break-wui-hash-*` killed).

**Repair R-1:** Make wrapping / one-path false-green fail the gate and suite (instrument or equivalent observable that WUI digests come from `compileSdl` → `emitUiScene` + `wui.hashUiSceneValue`).

### F-2 MODERATE — REQUIRED_REPAIR

`docs/dual-compile-parity.md` claims path-id assertions alone defeat a Bijou-digests-twice gate. That reassurance is false under F-1 mutants.

**Repair R-2:** Correct the how-to (and the misleading test title) to match the real assurance after R-1.

### Batched follow-ups

- **F-3 LOW:** Stale “until F2” / `replacedBy` #11 in `docs/compile-profile.md` and profile JSON.
- **F-4 LOW:** Mismatch fix-path docs do not name allowed repair surfaces vs forbidden T1 regen.

## Checks that passed

- Digest mismatch fails closed; T1 corpus bytes not rewritten.
- Comparator cites R1 + T1.
- Bijou production authoring unchanged.
- Merge `c09b7e2` keeps F2 + F3 AGENTS lines and index exports; F2 parity blobs unchanged vs `c743c6c`.
- Green path: `verify:parity` and `parity.test.ts` on reviewed head.

## Checks that failed / open

- Distinct-WUI anti-wrapping acceptance (F-1/F-2).

## Coverage limits

Labeled sequential Holmes/Moriarty after Task abort; SEQUENTIAL_SELF_CHECK; no fresh blind pass (no heal this round).
