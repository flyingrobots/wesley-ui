# Holmes — Verification testimony (sequential labeled pass)

**Manner:** plain  
**Role:** Holmes  
**Basis note:** Fresh Task investigator was commissioned (`f41403c5-…`) but had not filed this path when the front office completed the case. This is a **labeled sequential Holmes pass** by the front office with prior sealing exposure. Not sibling-blind relative to front-office prep; no Watson/Moriarty testimony was read before drafting claims (Moriarty mutant results were executed by front office under Moriarty evidence paths and are labeled EXECUTED separately in Moriarty’s paper).

**Sealed head verified:** `b5d0af3ae28d242a41d21f010d11e5b341b4ab72` (worktree + `gh pr view 28`).  
**Bijou pin verified:** `~/git/bijou` @ `21ec943e107cbbbc3aa574309aee210e9758050d`.  
**Dirty/untracked:** NONE.

## Reading / execution basis
- SOURCE: matrix, fixture index/JSON, refusal modules, `refusal-parity.test.ts`, `index.ts` / AGENTS / matrix pointer diff vs `c1b371a9b0546a36146d0c006b423fc1d2cf5875`.
- EXECUTED: `BIJOU_ROOT=~/git/bijou npm test -- packages/wesley-ui/src/refusal-parity.test.ts` → 18/18 pass; full `npm test` → 36/36 pass. Logs under `evidence/front-office/`.

## Claims

### H-C-1 — Every non-Deferred Bijou-oracle D7 matrix case has a fixture catalog entry
**Proposition:** For each Table 2 case whose Bijou oracle cell starts with Refuse/Admit, `docs/oracle/refusal-fixtures.json` contains at least one fixture whose `matrixCase` equals that case string.  
**Assessment:** SUPPORTED  
**Basis:** SOURCE + EXECUTED (suite catalog test) + independent Python cross-check (12 rows, missing=[]).  
**Evidence:** `docs/residuals-refusal-matrix.md` Table 2; `docs/oracle/refusal-fixtures.json`; `refusal-parity.test.ts` “catalog covers every Bijou-oracle matrix case…”; front-office script output.  
**Limits:** Equality is exact string match to the Case column; Deferred second-endpoint column excluded by design.

### H-C-2 — Each such fixture declares an expected typed outcome / codes
**Proposition:** Catalog fixtures for those rows carry `expectedOutcome` and (for Refuse rows) `expectedCodes` (or residual text for admit-with-residual), and the suite asserts corresponding typed codes/outcomes.  
**Assessment:** SUPPORTED with a scoped caveat on `expansion-budget-documented`  
**Basis:** SOURCE  
**Evidence:** fixture JSON; index Table 1; per-describe assertions in `refusal-parity.test.ts`.  
**Limits:** Suite hardcodes expectations rather than reading `expectedCodes` from JSON for most tests; catalog and tests can drift. See H-F-1.

### H-C-3 — Successful degrade without typed refusal fails the suite
**Proposition:** Dropping authored identities without `origin-coverage-failure` (or equivalent Refuse) causes `refusal-parity.test.ts` to fail.  
**Assessment:** SUPPORTED  
**Basis:** SOURCE (silent-degrade-guard + origin-coverage tests) + EXECUTED green suite; corroborating mutant under Moriarty evidence (FAILED with Admit vs Refuse) when `evaluateOriginCoverage` always Admits.  
**Evidence:** `refusal-parity.test.ts` L368–381; mutant `silent-degrade-admits` result in `evidence/moriarty/mutants/out-silent-degrade-v2/`.  
**Limits:** Guard is origin-coverage shaped; it does not mutate every refusal code path.

### H-C-4 — Production Bijou path / oracle-adapter happy path unchanged
**Proposition:** Relative to merge-base `c1b371a…`, this head does not modify `packages/wesley-ui/src/oracle-adapter/**`, `compile.ts`, `emit-scene.ts`, or profile assets; changes are additive refusal module + docs + re-exports.  
**Assessment:** SUPPORTED  
**Basis:** SOURCE (`git diff --name-only` empty for those paths).  
**Evidence:** front-office path-scope note; diffstat.  
**Limits:** Malformed-SDL fixture still *calls* existing `compileSdl` / oracle-adapter (unchanged code) to observe `invalid-sdl`. That is use, not rewrite, of the temporary oracle.

### H-C-5 — Expansion budget: no silent default when absent; refuse when explicit budget exhausted
**Proposition:** Absent `policy.expansionBudget` admits without inventing a limit; exhausted explicit budget refuses with `expansion-budget-exhausted`.  
**Assessment:** SUPPORTED  
**Basis:** SOURCE (`evaluateExpansionBudget`) + EXECUTED tests.  
**Evidence:** `bloom-preflight.ts` L122–163; tests under “Expansion budget exhausted”.

## Findings

### H-F-1
**Related:** H-C-2; W-F-1  
**Mechanism:** Fixture id `expansion-budget-documented` records `expectedOutcome: "Refuse"` while the suite asserts Admit when budget is absent; notes/index prose explain documentation of the code without a silent default.  
**Status:** CONFIRMED  
**Basis:** SOURCE  
**Severity:** LOW  
**Impact:** Catalog consumer treating JSON `expectedOutcome` as executable oracle → wrong expectation for that fixture id → maintainer confusion. Suite still enforces the intended law.  
**Origin:** INTRODUCED (this PR’s catalog).  
**Intentionality:** YES (notes disclose admit-when-absent).  
**Disclosure:** DISCLOSED in notes/index, UNDISCLOSED if reading `expectedOutcome` alone.  
**Disposition:** FOLLOW_UP (DOC/TEST catalog alignment).  
**Decision relevance:** Does not leave Acceptance unpaid; matrix row still has fixture + typed code + exhausted Refuse fixture.

### H-F-2
**Mechanism:** Machine catalog is not the runtime oracle for most assertions (hardcoded expects).  
**Status:** CONFIRMED  
**Severity:** INFORMATIONAL  
**Impact:** Future matrix edits could update JSON without failing until the markdown coverage test or hand-updated expects catch them. Coverage test binds case *names*.  
**Disposition:** FOLLOW_UP  
**Decision relevance:** None for current head green state.

## Coverage limits
- Did not re-derive Bijou `UiSceneIssueCode` parity against Bijou pin sources line-by-line (WUI reimplementation claimed; spot-checked code shapes only).
- Did not assess F2 dual-compile (excluded).
- Fresh blind Holmes Task deposition not filed in time; sequential pass disclosed.

## Next checks (for Moriarty / checker)
- Mutant silent-degrade-admits (done under Moriarty evidence).
- Confirm no HIGH/CRITICAL acceptance gaps.
