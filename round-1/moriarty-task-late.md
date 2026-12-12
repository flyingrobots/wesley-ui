# MORIARTY testimony

Case: `wesley-ui-pr-28-r1-2026-12-12`  
Role: Moriarty (falsification)  
Timestamp: 2026-12-12T07:18:15Z  
Voice: plain  
Author overlap: this investigator did not author PR #28.  
This paper does not issue a case decision.

## Header facts observed

| Field | Observed |
| --- | --- |
| Target | `github:flyingrobots/wesley-ui/pull/28` |
| Worktree | `~/git/wesley-ui-12` |
| HEAD | `b5d0af3ae28d242a41d21f010d11e5b341b4ab72` on `feature/12-refusal-parity` |
| Base / merge-base | `c1b371a9b0546a36146d0c006b423fc1d2cf5875` |
| Dirty / untracked | none (`git status --porcelain=v1 --untracked-files=all` empty) |
| Bijou pin | `~/git/bijou` at `21ec943e107cbbbc3aa574309aee210e9758050d`, clean |
| Requested decision | Merge readiness of PR #28 against issue #12 Acceptance |
| Scope | F3 negative fixtures and typed refusal parity vs D7 matrix |
| Write root | `evidence/moriarty/` |

HEAD, branch, merge-base, clean status, and Bijou pin matched the sealed basis at the start of inquiry and again after probes.

## What was read

- Packet `packets/moriarty.md`
- Case `header.json`
- Snapshots: `pr-28.json`, `issue-12.json`, `pr28.diff`, `residuals-refusal-matrix.md`, `refusal-fixture-index.md`, `refusal-fixtures.json`
- Subject sources at the sealed HEAD: refusal module, `refusal-parity.test.ts`, `compile.ts`, `index.ts`, oracle-adapter files, `hash.ts`, `settings.ts`, `types.ts`, `package.json`, `vitest.config.ts`, `.github/workflows/test.yml`, `AGENTS.md`, D7 matrix, fixture index/catalog, lowering-settings decision, identity ADR
- Bijou pin sources used as oracle comparison: `ui-scene-validation.ts`, `ui-scene-contract.ts`, `ui-scene-lowering.ts`, `ui-scene-lowering-utils.ts`, `ui-scene-target-profile.ts`
- Baker Street `SKILL.md` and `references/stateful-code-review.md`
- Workspace memory notes for Baker Street and wesley-ui, then verified against live files

Sibling Holmes/Watson outputs were not read.

## Execution and isolation

| Control | Actual |
| --- | --- |
| Subject writes | None. Worktree remained at sealed HEAD with empty porcelain status. |
| Fair copies | `git archive` of sealed HEAD into `evidence/moriarty/baseline`; mutant runner exported tracked files into case-owned scratch |
| Dependencies | Baseline and mutant commands used a symlink to the subject's existing `node_modules` |
| Bijou input | `BIJOU_ROOT=~/git/bijou` at the sealed pin |
| Network | Not used by these probes |
| Sandbox | None beyond fair-copy directories and the mutant runner's process-group kill. Commands could have written outside the copy; they were inspected first and limited to Vitest / tsx reads plus case-local output |
| Node | v26.13.1 |
| Mutant runner | Python 3.12.16, `PYTHONPATH=~/.agents/skills/baker-street` |

CI SUCCESS on the head is REPORTED by the case header and was not re-fetched.

## Evidence manifest

| ID | Locator | Saved path | Digest / object | Bytes |
| --- | --- | --- | --- | --- |
| E-M-1 | `repo:packages/wesley-ui/src/refusal-parity.test.ts@b5d0af3ae28d242a41d21f010d11e5b341b4ab72` | subject blob `db1188d2c025f807dd277fa17ee659739fefbe71` | SHA-256 `df19100e0aff29488346b4fe1d2a07f2c31ccacccaa6d1d7495b6ba947f8e13f` | 13449 |
| E-M-2 | `repo:packages/wesley-ui/src/refusal/bloom-preflight.ts@b5d0af3ae28d242a41d21f010d11e5b341b4ab72` | subject blob `e186ff3a82913dac36a12cfe63c60d9cd8582ed7` | SHA-256 `1a97fde2adf721c80e94a664bd66e1ace1ce18a7defd32d570ab69f9d26bbb06` | UNKNOWN exact size not separately recorded |
| E-M-3 | `repo:docs/oracle/refusal-fixtures.json@b5d0af3ae28d242a41d21f010d11e5b341b4ab72` | subject blob `a958d925f59c40d8acce3ff7fb86b946a05cacca` | SHA-256 `fa67770141aaee981974bfb165cf6599e460af95b34daecd91cebdd6e616e8d9` | 5466 |
| E-M-4 | `repo:docs/residuals-refusal-matrix.md@b5d0af3ae28d242a41d21f010d11e5b341b4ab72` | snapshot matches worktree | SHA-256 `144d59f12bf3da54e7b0d23aad4c5534faaaf3bb5f91241e9e9eaaeed9018db7` | UNKNOWN |
| E-M-5 | baseline `npm test` | `evidence/moriarty/baseline-npm-test.stdout.txt` | see `manifest/evidence-sha256.txt` | see file |
| E-M-6 | independent probe | `evidence/moriarty/probes/independent-refusal-probe.stdout.json` | see manifest | 15509 |
| E-M-7 | mutant artifacts | `evidence/moriarty/mutants/` | patch digests recorded per attempt | see files |
| E-M-8 | artifact hash list | `evidence/moriarty/manifest/evidence-sha256.txt` | generated after probes, before this paper | 272 lines |

Temporary fair-copy paths under `evidence/moriarty/baseline` and `evidence/moriarty/mutants/*/scratch` are copies of sealed HEAD, not additional subject inputs.

## Claims

### M-C-1

- Proposition: Each D7 Bijou-oracle matrix row has a fixture and expected typed outcome wired into the refusal suite.
- Asserting source: issue #12 Acceptance; case acceptance criteria; PR #28 body.
- Assessment: SUPPORTED, with catalog-binding limits recorded in M-F-1.
- Basis: SOURCE, EXECUTED
- Evidence: matrix Table 2 has 12 Bijou-oracle rows. Catalog `docs/oracle/refusal-fixtures.json` names a fixture for each of those `matrixCase` strings. `refusal-parity.test.ts` asserts typed outcomes for those rows. Mutant `catalog-drops-unsupported-node-kind-row` FAILED because the coverage test reported missing case `Node kind the terminal cannot draw`.
- Reasoning: The suite does not load fixture ids or `expectedCodes` from the catalog. It still executes corresponding cases and asserts typed codes or admit/residual outcomes. Dropping a unique matrix-case fixture fails the suite. Changing a catalog `expectedCodes` value does not.
- Limits: One fixture per row satisfies the stated acceptance wording. Subcases named inside a row (unparseable SDL, duplicate `@bijou*`, pipe/inspection, motion preference) are not all executed. Catalog expected codes are documentary relative to the suite.

### M-C-2

- Proposition: A successful degrade that drops required facts or unsupported behavior without typed refusal fails the suite.
- Asserting source: issue #12 Acceptance; PR known-failure-mode checkbox.
- Assessment: SUPPORTED for the exercised degrade paths.
- Basis: EXECUTED, SOURCE
- Evidence: Mutant `origin-coverage-admits-dropped-facts` FAILED with `expected 'Admit' to be 'Refuse'` in Origin coverage failure and Silent degrade guard. Mutant `unsupported-node-kind-admits-undrawable` FAILED with `expected 'Admit' to be 'Refuse'` in the markdown node-kind test.
- Reasoning: Those two successful-admit forgeries are detected by the current suite.
- Limits: The silent-degrade guard itself only covers origin-coverage drop through `evaluateBloomPreflight`. Unsupported-behavior detection depends on the dedicated node-kind and requirement tests. No Surface Bloom is invoked.

### M-C-3

- Proposition: Production Bijou path is unchanged; oracle-adapter happy path is untouched.
- Asserting source: PR #28 body; issue #12 safe intermediate state; case acceptance criteria.
- Assessment: SUPPORTED
- Basis: SOURCE, EXECUTED
- Evidence: `git diff c1b371a9...HEAD` is empty for `compile.ts`, `emit-scene.ts`, `hash.ts`, `settings.ts`, and oracle-adapter files. Blob IDs of those files match base. `index.ts` only adds refusal exports. Refusal sources do not import Bijou or the oracle-adapter. Independent probe compiled `navigation-list.graphql` to declared `sceneHash` `sha256:5c62f424bcd6ab52e22f3fdd3299e9a3c12acdc8fba1d119c07565135334c709`, matching `sourceHash` and `artifactHash` as well. Baseline `npm test` passed 11 files / 36 tests, including corpus and oracle-adapter checks.
- Reasoning: The compile happy path still goes through the unchanged oracle-adapter. Refusal helpers are not inserted into `compileSdl`.
- Limits: "Production Bijou path" is read as Bijou remaining production authoring and the wesley-ui oracle-adapter happy path remaining unchanged. Bijou itself was not modified.

### M-C-4

- Proposition: Expansion-budget handling documents `expansion-budget-exhausted` without inventing a silent default when `policy.expansionBudget` is absent, and refuses when an explicit budget is present and exhausted.
- Asserting source: PR test plan; D7 expansion-budget note.
- Assessment: SUPPORTED for the implemented helper and the suite's absent/explicit cases.
- Basis: SOURCE, EXECUTED
- Evidence: Absent budget with usage `{99,99,99}` admits. Explicit depth exhaustion refuses with `expansion-budget-exhausted`. Independent probe also saw work and output-size exhaustion refuse. Mutant `expansion-budget-invents-default-when-absent` FAILED because absent-budget usage 99 refused instead of admitting.
- Limits: A present `expansionBudget` object with missing or non-numeric limits admits high usage. `evaluateBloomPreflight` checks budget only when `expansionUsage` is supplied.

### M-C-5

- Proposition: Presentation-only settings do not rewrite the authored scene digest; the settings digest changes.
- Asserting source: PR golden; D7 presentation-only row; issue #12 edge.
- Assessment: SUPPORTED for `hashUiSceneValue(scene)` independence from theme, with a weak suite oracle.
- Basis: SOURCE, EXECUTED
- Evidence: `hashUiSceneValue` hashes the scene value only. The suite hashes the same scene object twice, then checks that compact vs thick theme settings digests differ. Independent probe: rewriting `scene.id` changes the scene digest, so a real rewrite would be observable if the suite hashed a post-theme scene. No lowering path applies theme to the scene in this change.
- Limits: The suite would still pass if some other function rewrote the scene under theme, because it never applies theme to the scene.

## Attempts

### M-A-1 Verify sealed identities

- Hypothesis: The worktree or Bijou pin differs from the sealed basis.
- Attacked contract: sealed review basis
- Method: `git rev-parse`, `git status`, `git merge-base`, snapshot hashes
- Outcome: NOT_REPRODUCED
- Finding IDs: none
- Artifacts: `manifest/identities.txt`, `manifest/subject-sha256.txt`
- Limits: Identity check is of the local worktree and pin, not of GitHub at a later time.

### M-A-2 Baseline suite on a fair copy

- Hypothesis: The sealed head is not green, so later mutant results would be uninterpretable.
- Attacked contract: suite health as the oracle for later forgeries
- Method: `BIJOU_ROOT=~/git/bijou npm test` in `evidence/moriarty/baseline`
- Outcome: NOT_REPRODUCED
- Finding IDs: none
- Artifacts: `baseline-npm-test.stdout.txt`, `baseline-npm-test.stderr.txt`, `baseline-npm-test.meta.txt`
- Limits: One run. Result: exit 0, 11 files passed, 36 tests passed.

### M-A-3 Independent refusal probe

- Hypothesis: Catalog fixtures are unwired, oracles accept wrong outcomes, expansion budget invents defaults, presentation hashing is settings-dependent, or the happy path digest drifted.
- Attacked contract: M-C-1 through M-C-5
- Method: `node --import tsx` of `probes/independent-refusal-probe.ts` against the baseline fair copy
- Outcome: CONFIRMED_FINDING for catalog expected-code non-consumption; other probed behaviors matched the implemented helpers
- Finding IDs: M-F-1
- Artifacts: `probes/independent-refusal-probe.ts`, `.stdout.json`, `.stderr.txt`, `.meta.txt`
- Limits: Probe imports the fair-copy modules directly. It does not execute Vitest assertions except by reading suite source.

Observed probe facts used later:

- None of the 17 catalog fixture ids appear in `refusal-parity.test.ts`.
- The suite source does not contain `expectedCodes`.
- All 12 Bijou-oracle matrix case names have at least one catalog fixture.
- `expansion-budget-documented` catalog `expectedOutcome` is `Refuse` with code `expansion-budget-exhausted`; absent-budget evaluation admits.
- Base scene admits. Markdown kind refuses with `unsupported-node-kind`.
- Origin coverage refuses dropped authored ids and admits an extra bloomed id `ghost-unmapped`.
- Static, pipe, and inspection modes admit with residual and preserve `open.item`.
- Empty action list refuses earlier as `node-action-missing` / `i18n-action-missing`.
- Empty action id refuses as `origin-coverage-failure`.
- Absent, null, empty-object, and string-limit budgets admit usage 99.
- Equal-to-limit usage admits. Work 11 > 10 and output 101 > 100 refuse.
- Unparseable SDL returns `invalid-sdl`.
- Happy-path declared digests match.
- `compile.ts`, `emit-scene.ts`, and oracle-adapter `index.ts` do not mention `refusal`.

### M-A-4 Mutant `origin-coverage-admits-dropped-facts`

- Hypothesis: Origin coverage can admit dropped authored identities while the suite stays green.
- Attacked contract: M-C-2
- Method: `run_mutant.py` patch SHA-256 `1af327e6866cb0d0821fc18a3789f5453ae08c12353781e5f685719e007cf754`; command runs refusal-parity Vitest in the fair copy
- Oracle: suite must fail because dropped identities Admit instead of Refuse with `origin-coverage-failure`
- Outcome: NOT_REPRODUCED (forgery killed)
- Finding IDs: none
- Artifacts: `origin-coverage-admits-dropped-facts.json`, `patches/origin-coverage-admits-dropped-facts.diff`, `mutants/origin-coverage-admits-dropped-facts/`
- Limits: Runner outcome FAILED, exit 1, 2 tests failed. Failure text matches `expected_red`. Recorded here as KILLED after that comparison. This calibrates the origin-coverage guard only.

### M-A-5 Mutant `unsupported-node-kind-admits-undrawable`

- Hypothesis: Admitting undrawable node kinds leaves the suite green, which would be a silent drop of unsupported behavior.
- Attacked contract: M-C-2
- Method: patch SHA-256 `81e3b830b275165057b1146e9608d32f2d9ee8133ca5204fb32d4e3ad7810b06`
- Oracle: markdown node-kind test fails with Admit instead of Refuse
- Outcome: NOT_REPRODUCED (forgery killed)
- Finding IDs: none
- Artifacts: `unsupported-node-kind-admits-undrawable.json`, `patches/unsupported-node-kind-admits-undrawable.diff`, `mutants/unsupported-node-kind-admits-undrawable/`
- Limits: Runner outcome FAILED, exit 1, 1 test failed. Failure text matches `expected_red`. Recorded as KILLED after that comparison.

### M-A-6 Mutant `catalog-expected-code-drift`

- Hypothesis: Catalog `expectedCodes` are the suite oracle, so changing `unsupported-node-kind` to `invalid-sdl` fails the suite.
- Attacked contract: M-C-1 fixture wiring
- Method: patch SHA-256 `79e92b4915bb03f65892acd9e3e3e1cad8135eba7bb0197e492c87cadb2d60c9`
- Oracle: suite fails if catalog expected codes are executed
- Outcome: CONFIRMED_FINDING
- Finding IDs: M-F-1
- Artifacts: `catalog-expected-code-drift.json`, `patches/catalog-expected-code-drift.diff`, `mutants/catalog-expected-code-drift/`
- Limits: Runner outcome PASSED, exit 0, 18 tests passed. Probe setup succeeded: the patch applied, and the suite ran. The catalog is therefore not the executed expected-code oracle.

### M-A-7 Mutant `expansion-budget-invents-default-when-absent`

- Hypothesis: A silent default limit on absent `policy.expansionBudget` leaves the suite green.
- Attacked contract: M-C-4
- Method: patch SHA-256 `b316feeac02e019c56196e89527025f20ec310738a397b3e398572dae8ff3900`
- Oracle: absent-budget test fails because usage 99 refuses
- Outcome: NOT_REPRODUCED (forgery killed)
- Finding IDs: none
- Artifacts: `expansion-budget-invents-default-when-absent.json`, `patches/expansion-budget-invents-default-when-absent.diff`, `mutants/expansion-budget-invents-default-when-absent/`
- Limits: Runner outcome FAILED, exit 1. Failure text matches `expected_red`. Recorded as KILLED after that comparison. This detects a default that refuses; it does not model a default that clips, because the helper returns Admit/Refuse and does not rewrite the scene.

### M-A-8 Mutant `catalog-drops-unsupported-node-kind-row`

- Hypothesis: Removing the unique catalog fixture for `Node kind the terminal cannot draw` leaves the suite green.
- Attacked contract: M-C-1 matrix-case coverage
- Method: patch SHA-256 `c0001754751c6ec6ecd1a2d1ac0d2e841eb1325e5565288341d44b1068aca230`
- Oracle: coverage test reports that matrix case missing
- Outcome: NOT_REPRODUCED (forgery killed)
- Finding IDs: none
- Artifacts: `catalog-drops-unsupported-node-kind-row.json`, `patches/catalog-drops-unsupported-node-kind-row.diff`, `mutants/catalog-drops-unsupported-node-kind-row/`
- Limits: Runner outcome FAILED, exit 1. Failure text matches `expected_red`. Recorded as KILLED after that comparison. This shows matrix-case names are wired; it does not show expected codes are wired.

### M-A-9 Production path identity

- Hypothesis: The PR changed oracle-adapter or compile happy-path files, or refusal now runs on compile.
- Attacked contract: M-C-3
- Method: blob comparison against base; source search; happy-path compile in the independent probe; baseline full suite
- Outcome: NOT_REPRODUCED
- Finding IDs: none
- Artifacts: command output recorded in this inquiry; probe happy-path row
- Limits: Identity is of repository blobs and one live fixture compile.

### M-A-10 Presentation digest oracle

- Hypothesis: Theme changes rewrite the authored scene digest, or the suite would catch such a rewrite.
- Attacked contract: M-C-5
- Method: source inspection of the presentation test and hash functions; independent hash of the same scene and of a rewritten scene
- Outcome: NOT_REPRODUCED for an actual rewrite
- Finding IDs: none
- Artifacts: probe row `presentation-hash-independent-of-theme-by-construction`
- Limits: Weak oracle noted under M-C-5. No rewrite path exists in this change.

### M-A-11 Expansion-budget edge inspection

- Hypothesis: Absent budget invents a default, or explicit exhaustion silently admits.
- Attacked contract: M-C-4
- Method: source inspection plus independent probe of absent, null, empty, string, equal, work, and output cases
- Outcome: NOT_REPRODUCED for a silent default on absent budget
- Finding IDs: none
- Artifacts: probe rows `expansion-*`
- Limits: Non-numeric or missing fields inside a present budget object admit high usage. That is unenforced present budget, not an invented default on absence.

### M-A-12 Silent-admit stub inspection

- Hypothesis: Current helpers are stubs that admit invalid scenes.
- Attacked contract: M-C-1, M-C-2
- Method: source inspection of `validateUiSceneIr`, `evaluateBloomPreflight`, and related helpers; comparison with Bijou `validateUiSceneIr` and terminal lowering checks
- Outcome: NOT_REPRODUCED
- Finding IDs: none
- Artifacts: subject sources at sealed HEAD
- Limits: Source inspection of current helpers. Mutants in M-A-4 and M-A-5 show the suite fails if those helpers become silent-admit stubs for the tested paths.

### M-A-13 Wrong-code oracle check

- Hypothesis: Refuse tests pass on any refusal code.
- Attacked contract: typed outcome assertions
- Method: source inspection of assertions
- Outcome: NOT_REPRODUCED
- Finding IDs: none
- Artifacts: `refusal-parity.test.ts`
- Limits: Most structural tests use `toContain` / `arrayContaining` / `some(code === ...)`, so extra codes would still pass if the expected code is present. A refusal that omitted the expected code would fail. Missing-root currently returns only `root-node-missing`. Unsupported version currently returns only `unsupported-ir-version`.

## Findings

### M-F-1 Catalog expected codes are not executed by the suite

- Related claims/contracts: M-C-1; issue #12 Acceptance that each D7 refusal row has a fixture and expected typed outcome; fixture index mapping
- Status: CONFIRMED
- Basis: SOURCE, EXECUTED
- Evidence: `refusal-parity.test.ts` reads catalog fixtures only for `matrixCase` membership (`repo:packages/wesley-ui/src/refusal-parity.test.ts#L57-L83@b5d0af3ae28d242a41d21f010d11e5b341b4ab72`). Probe M-A-3 found zero catalog fixture ids in the suite and no `expectedCodes` reads. Mutant M-A-6 changed `unsupported-node-kind-markdown.expectedCodes` from `unsupported-node-kind` to `invalid-sdl` and the suite still passed 18 tests. Catalog `expansion-budget-documented` records `expectedOutcome: "Refuse"` and `expectedCodes: ["expansion-budget-exhausted"]` (`repo:docs/oracle/refusal-fixtures.json#L75-L82@b5d0af3ae28d242a41d21f010d11e5b341b4ab72`), while the suite asserts Admit when budget is absent (`repo:packages/wesley-ui/src/refusal-parity.test.ts#L258-L261@b5d0af3ae28d242a41d21f010d11e5b341b4ab72`). The catalog notes and fixture index disclose the documented-code / absent-admit behavior.
- Impact: If a later consumer treats catalog `expectedOutcome` / `expectedCodes` as the executed oracle, a drifted or mismatched catalog entry can remain while the suite stays green. Trigger: catalog expected codes diverge from the hand-written assertions. Affected audience: future F5 consumers of the refusal suite, and maintainers reading the catalog as the typed-outcome source. Consequence: the catalog can disagree with the suite without a test failure. Current hand-written tests still assert typed outcomes for the matrix rows.
- Severity: LOW. The current suite still checks typed outcomes independently, and the expansion-budget notes disclose the absent-admit behavior. The gap is catalog-to-suite binding, not a missing matrix-row fixture.
- Prevalence: Present on this head for every catalog fixture, because none of the expected codes are loaded.
- Origin: INTRODUCED
- Intentionality: UNKNOWN
- Disclosure: UNDISCLOSED to catalog consumers that `expectedCodes` are not executed; the index names the suite but does not say the suite ignores catalog codes. The expansion-budget notes do disclose absent-admit behavior.
- Disposition: FOLLOW_UP
- Decision relevance: Acceptance asks that each D7 refusal row have a fixture and expected typed outcome. Those outcomes are asserted by the suite tests. This finding does not by itself show a missing row fixture. It is not REQUIRED_REPAIR under the adverse-consequence rule for this scoped decision, because the executed tests still name typed outcomes and the current catalog mismatch is disclosed in notes.
- Next check: Drive suite assertions from catalog `expectedOutcome` / `expectedCodes`, or record that the catalog is documentary and make `expansion-budget-documented.expectedOutcome` match the executed Admit.

No other confirmed findings.

## Faulty-probe corrections

None. Mutant setup succeeded for every trial. Baseline import and suite execution succeeded before mutants were interpreted.

## Stateful coverage matrix

The packet omitted `references/stateful-code-review.md`. It was read anyway because refusal and identity decisions are in scope. This matrix is testimony, not a case-file adjudication.

| Row | Disposition | Attempts | Asserted property | Outcome | Untested |
| --- | --- | --- | --- | --- | --- |
| Polling or retry loops | INAPPLICABLE | none | No polling or retry loop in the changed refusal helpers | N/A | N/A |
| Saved positive evidence | INAPPLICABLE | none | No saved receipt or readiness cache in this change | N/A | N/A |
| Identity, switch, or readiness decisions | EXERCISED | M-A-3, M-A-4, M-A-12 | Duplicate ids refuse; dropped authored ids refuse; origin-coverage silent admit fails the suite | NOT_REPRODUCED as a silent identity admit on the tested paths | Extra bloomed ids; derived-id collision (out of F3 scope) |
| CLI and recovery commands | INAPPLICABLE | none | Refusal suite is not a CLI recovery path | N/A | N/A |
| Repository conventions | EXERCISED | M-A-2 | `npm test` is the repository check; no `lint` script exists in this package | Baseline green | Native lint command absent |

## Limits and untried vectors

- Happy-path dual-compile parity (F2/#11) is excluded.
- Host observation receipts are excluded.
- Security-release assessment is excluded.
- Duplicate `@bijou*` of the same name was not executed.
- Motion-preference presentation changes were not executed.
- `ui-scene-receipt/1.actionIds` is not asserted; static-action evidence uses `actionIds` and `actions`.
- Surface lowering is not invoked; F3 implements WUI validators and preflight helpers.
- Geordi / second-endpoint column remains Deferred by D7.
- Finite mutants and one baseline run do not establish universal parity.
- Catalog-driven execution of fixture payloads was not required by the issue text; the wiring attack used the investigator assignment and the fixture index.

## Handling event: foreign files in this write directory

At 2026-12-11 23:16 local time, files this investigator did not create appeared under `evidence/moriarty/mutants/`:

- `silent-degrade-admits.json`
- `silent-degrade-admits-v2.json`
- `silent-degrade-admits.patch`
- `bloom-preflight.mutant.ts`
- `out-silent-degrade/`
- `out-silent-degrade-v2/`

They were left in place. They are not M-A attempts of this testimony.

`out-silent-degrade/result.json` records mutant `silent-degrade-admits` as FAILED with exit 127 and stderr `sh: vitest: command not found`. That is a failed setup, not diagnostic RED.

`out-silent-degrade-v2/result.json` records the same mutant name as FAILED with exit 1. Its stderr shows the origin-coverage and silent-degrade-guard tests failing with `expected 'Admit' to be 'Refuse'`. That observation agrees with M-A-4 and is not used as independent corroboration, because the author of those files is UNKNOWN.

The first `silent-degrade-admits` record reuses one mutant name for one patch SHA-256 `6b3f3a6b6b40680b2076e66d9d1938ce46ffec85d6812d6991c2e2d3cfbd0a1e`. That name is distinct from `origin-coverage-admits-dropped-facts`.

## Open finding IDs

- M-F-1 (LOW, FOLLOW_UP)
