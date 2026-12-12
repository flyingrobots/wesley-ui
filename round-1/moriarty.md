# Moriarty — Falsification testimony (sequential labeled pass)

**Manner:** plain  
**Role:** Moriarty  
**Basis note:** Fresh Task investigator (`df14b3bb-…`) had not filed this path when the case was completed. This is a **labeled sequential Moriarty pass**. Front office executed probes into this evidence directory. Prior sealing exposure disclosed. Sibling Holmes/Watson papers not used as premises for attempt outcomes.

**Head verified:** `b5d0af3ae28d242a41d21f010d11e5b341b4ab72`

## Execution / isolation
- Mutant runner: `scripts/run_mutant.py` fair copy under `evidence/moriarty/mutants/out-silent-degrade-v2/`.
- First trial (`out-silent-degrade/`) outcome FAILED with exit 127 `vitest: command not found` — **setup failure**, not diagnostic RED. Archived.
- Second trial linked host `node_modules` into the fair copy via command wrapper; recorded as weaker isolation (shared dependency tree). Still a fair source tree + applied patch.

## Attempts

### M-A-1 — Matrix row without fixture
**Hypothesis:** At least one non-Deferred Bijou-oracle matrix case lacks a catalog `matrixCase` match.  
**Method:** Parse Table 2; set-compare to JSON (SOURCE); suite catalog test (EXECUTED green).  
**Oracle:** missing must be empty for Acceptance.  
**Outcome:** NOT_REPRODUCED  
**Artifacts:** front-office Python print (`missing []`, 12 rows).

### M-A-2 — Silent degrade admits (mutant `silent-degrade-admits`)
**Hypothesis:** If `evaluateOriginCoverage` always returns Admit, the suite still passes (Acceptance unpaid).  
**Method:** Patch `bloom-preflight.ts` origin coverage to unconditional Admit; `run_mutant.py` @ head; command runs refusal-parity tests with `BIJOU_ROOT`.  
**Oracle / expected_red:** tests requiring Refuse on dropped identities must fail.  
**Outcome:** CONFIRMED_FINDING against the *mutant* (safeguard holds): runner outcome FAILED, exit 1; 2 failed tests — `refuses when bloomed nodes drop authored identities` and `Silent degrade guard` — Expected Refuse / Received Admit.  
**Reviewer call:** KILLED (diagnostic RED matches expected_red).  
**Artifacts:**  
- patch sha256 `6b3f3a6b6b40680b2076e66d9d1938ce46ffec85d6812d6991c2e2d3cfbd0a1e`  
- `mutants/silent-degrade-admits.patch`  
- `mutants/out-silent-degrade-v2/result.json` + stdout/stderr  
**Limits:** Shared host node_modules; does not prove every other refusal path is mutation-tested.

### M-A-3 — Production Bijou / oracle-adapter rewritten
**Hypothesis:** Diff silently changes oracle-adapter or compile happy path.  
**Method:** `git diff --name-only` base..head for `oracle-adapter`, `compile.ts`, `emit-scene.ts`, profile.  
**Outcome:** NOT_REPRODUCED (empty).  
**Limits:** New refusal exports on `index.ts` are additive API surface, not Bijou authoring rewrite.

### M-A-4 — Catalog `expectedOutcome` lies for expansion-budget-documented
**Hypothesis:** JSON says Refuse while behavior/tests Admit when budget absent — decision-relevant Acceptance gap.  
**Method:** SOURCE compare JSON vs test vs `evaluateExpansionBudget`.  
**Outcome:** CONFIRMED_FINDING as catalog/label inconsistency; **not** a silent product degrade (absent budget Admit is the documented law; exhausted path still Refuses).  
**Finding:** M-F-1.

### M-A-5 — Weak settings refusal (only requiredOutputMode)
**Hypothesis:** “Unsupported settings combination” matrix row is under-implemented (only one policy key), so many unsupported mixes Admit.  
**Method:** SOURCE of `unsupportedSettingsIssues`.  
**Outcome:** INCONCLUSIVE for Acceptance — matrix cites refuse for required constraint vs target; implemented check matches the suite fixture. Broader mixes are not promised by #12 Acceptance text.  
**Finding:** M-F-2 (FOLLOW_UP scope).

## Findings

### M-F-1
**Mechanism:** `expansion-budget-documented` catalog `expectedOutcome: "Refuse"` disagrees with Admit-when-absent behavior the fixture documents.  
**Status:** CONFIRMED  
**Severity:** LOW  
**Basis:** SOURCE  
**Impact:** Tooling/readers that trust JSON outcome alone → wrong expectation. Suite still green for intended law.  
**Disposition:** FOLLOW_UP  
**Corroboration:** aligns with H-F-1 / W-F-1.

### M-F-2
**Mechanism:** Unsupported-settings preflight only checks `policy.requiredOutputMode` vs `outputMode`.  
**Status:** CONFIRMED (narrow implementation)  
**Severity:** INFORMATIONAL for #12 Acceptance; may be MODERATE if someone claims full RFC settings closure.  
**Impact:** Other impossible settings mixes may Admit until extended.  
**Disposition:** FOLLOW_UP (out of Acceptance literal if fixture for the named case exists).  
**Decision relevance:** Does not withhold READY for stated Acceptance.

### M-F-3
**Mechanism:** None found that production Bijou path changed.  
**Status:** WITHDRAWN as attack / NOT_REPRODUCED — no product finding.

## Untried vectors
- Mutating catalog coverage parser to skip rows while suite stays green.
- Fair-copy `npm ci` isolation without host node_modules link.
- Cross-checking every `UiSceneIssueCode` against Bijou pin validators.

## Limits
Stateful code review matrix: N/A (no polling/readiness/recovery command surface in this change).
