No REQUIRED_REPAIR findings on this head.

### Batched follow-ups

**F-1 (LOW, FOLLOW_UP)** — Fixture `expansion-budget-documented` sets catalog `expectedOutcome: "Refuse"` while the suite asserts Admit when `policy.expansionBudget` is absent (notes disclose the intent). Align JSON/index labels in a later docs touch; Acceptance still covered by the exhausted-budget Refuse fixture and documented code.

**F-2 (INFORMATIONAL, FOLLOW_UP)** — `docs/residuals-refusal-matrix.md` frontmatter still says the Q5 decision awaits merge; pre-existing relative to F3’s pointer-only doc edit.

**F-3 (INFORMATIONAL, FOLLOW_UP)** — Most assertions are hardcoded rather than driven by `refusal-fixtures.json` `expectedCodes`.

**F-4 (INFORMATIONAL, FOLLOW_UP)** — Unsupported-settings preflight currently checks `policy.requiredOutputMode` vs `outputMode` only.

### Checks that held
- Catalog covers 12/12 non-Deferred Bijou-oracle matrix cases (`refusal-parity.test.ts` + independent parse).
- `BIJOU_ROOT` refusal suite 18/18; full `npm test` 36/36.
- Mutant `silent-degrade-admits` KILLED (Admit vs expected Refuse on origin-coverage / silent-degrade-guard).
- No diff to `packages/wesley-ui/src/oracle-adapter/**`, `compile.ts`, `emit-scene.ts`, or profile vs merge-base.
