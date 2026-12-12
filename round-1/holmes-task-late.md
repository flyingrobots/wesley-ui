# HOLMES testimony

Case: `wesley-ui-pr-28-r1-2026-12-12`  
Role: Holmes (verification)  
Phase: `initial_inquiry`  
Voice: plain  
Timestamp: 2026-12-12T07:18:00Z  
Author overlap: Holmes did not author PR #28. PR author is `flyingrobots`.  
Sibling testimony: not read.

This testimony does not issue a case decision.

## Reading and execution basis

Read:

- Packet `packets/holmes.md` (shared rules, records, Holmes brief, case header).
- Case `header.json`.
- Subject snapshots: `issue-12.json`, `pr-28.json`, `pr28.diff`, `residuals-refusal-matrix.md`, `refusal-fixtures.json`, `refusal-fixture-index.md`.
- Worktree `~/git/wesley-ui-12` at HEAD `b5d0af3ae28d242a41d21f010d11e5b341b4ab72` (verified before citation and again after probes).
- Merge-base / base `c1b371a9b0546a36146d0c006b423fc1d2cf5875`.
- Bijou oracle `~/git/bijou` at `21ec943e107cbbbc3aa574309aee210e9758050d`.
- Issue #12 Acceptance treated as data: each D7 refusal row has a fixture and expected typed outcome; successful degrade without refusal fails the suite. Production Bijou path unchanged is the issue safe-intermediate / PR claim and a recorded acceptance criterion of this case.
- Workspace memory topic `wesley-ui.md` for prior F1/oracle-adapter context; current bytes were checked against that memory.

Inspected in the worktree: D7 matrix, fixture catalog and index, `refusal-parity.test.ts`, refusal module, `index.ts`, `compile.ts`, `emit-scene.ts`, oracle-adapter sources, existing corpus/invalid-SDL tests, `AGENTS.md`, `package.json`, `vitest.config.ts`. Compared production-path blobs at base and head. Compared WUI structural codes with Bijou `UiSceneIssueCode` and lowering refusal messages at the pin.

Executed (fair copy / mutant scratch under this evidence directory; subject HEAD/index/files not edited):

- Focused `refusal-parity.test.ts`.
- Full `BIJOU_ROOT=~/git/bijou npm test`.
- Catalog mapping probe.
- Helper behavior probe.
- Three mutation trials of silent-degrade behavior.

Not inspected: Watson/Moriarty outputs; F2 dual-compile parity; host observation receipts; security-release assessment; live CI logs beyond the CheckRun conclusion returned by `gh pr view`.

Already known before this inquiry: wesley-ui F1 oracle-adapter shape, `BIJOU_ROOT` requirement, and Bijou pin identity from workspace memory. Those facts were rechecked live.

Live `gh pr view 28` at inquiry time: head `b5d0af3ae28d242a41d21f010d11e5b341b4ab72`, base `c1b371a9b0546a36146d0c006b423fc1d2cf5875`, draft, author `flyingrobots`, CheckRun `test` SUCCESS (REPORTED). Worktree `git status --porcelain` empty. Bijou `git status --porcelain` empty.

## Execution controls

- Subject worktree: read/inspect only. Post-run HEAD remained `b5d0af3ae28d242a41d21f010d11e5b341b4ab72`; porcelain remained empty.
- Writes: case evidence under `evidence/holmes/` only.
- Fair copy: `evidence/holmes/fair-copy/` via `rsync` of the worktree excluding `.git`, `.parley`, `.graft`. Copied `refusal-fixtures.json` SHA-256 `fa67770141aaee981974bfb165cf6599e460af95b34daecd91cebdd6e616e8d9` matched the worktree.
- Network: host network available; tests did not require outbound network beyond local process spawn. No credential inspection.
- Isolation: fair copy and mutant runner are not a sandbox. Mutant command symlinked `node_modules` from the fair copy. Mutant runner uses a process group and file-size limit; it is not host-enforced isolation.
- Runtime: Node `v26.13.1`, npm `11.20.0`, Vitest `4.1.12`.
- Cleanup: fair copy, mutant outputs, and probe artifacts retained as evidence.

## Evidence manifest

Repository: `flyingrobots/wesley-ui`. Branch `feature/12-refusal-parity`. Dirty/untracked reviewed inputs: NONE (porcelain empty). Lockfile: workspace uses `package.json` without a committed lockfile in the inspected tree.

| ID | Locator | Saved path | Object / digest | Bytes |
| --- | --- | --- | --- | --- |
| E-H-1 | `repo:docs/residuals-refusal-matrix.md@1d5b7c94ba607e731eb2fb1923b26e2214e23736` | snapshot `evidence/subject-snapshots/residuals-refusal-matrix.md` SHA-256 `144d59f12bf3da54e7b0d23aad4c5534faaaf3bb5f91241e9e9eaaeed9018db7` | blob `1d5b7c94ba607e731eb2fb1923b26e2214e23736` | 7840 |
| E-H-2 | `repo:docs/oracle/refusal-fixtures.json@a958d925f59c40d8acce3ff7fb86b946a05cacca` | snapshot SHA-256 `fa67770141aaee981974bfb165cf6599e460af95b34daecd91cebdd6e616e8d9` | blob `a958d925f59c40d8acce3ff7fb86b946a05cacca` | 5466 |
| E-H-3 | `repo:docs/oracle/refusal-fixture-index.md@7a016c1c88aae5e8984a7e413909c803500941f1` | snapshot SHA-256 `7ef9961e071983e8c50ee78def638a9f0f2778744db765bd0627358444e61a02` | blob `7a016c1c88aae5e8984a7e413909c803500941f1` | 3693 |
| E-H-4 | `repo:packages/wesley-ui/src/refusal-parity.test.ts@db1188d2c025f807dd277fa17ee659739fefbe71` | worktree / fair copy | blob `db1188d2c025f807dd277fa17ee659739fefbe71`; SHA-256 `df19100e0aff29488346b4fe1d2a07f2c31ccacccaa6d1d7495b6ba947f8e13f` | 13449 |
| E-H-5 | `repo:packages/wesley-ui/src/refusal/validate-scene.ts@d1b15f68461781a0d9d6d9a6345d9d82feb8e579` | worktree | blob `d1b15f68461781a0d9d6d9a6345d9d82feb8e579` | 7024 |
| E-H-6 | `repo:packages/wesley-ui/src/refusal/bloom-preflight.ts@e186ff3a82913dac36a12cfe63c60d9cd8582ed7` | worktree | blob `e186ff3a82913dac36a12cfe63c60d9cd8582ed7` | 8463 |
| E-H-7 | `repo:packages/wesley-ui/src/refusal/codes.ts@4d98ca4946e778f90de7ae104bbad517bb293ca8` | worktree | blob `4d98ca4946e778f90de7ae104bbad517bb293ca8` | 1651 |
| E-H-8 | `repo:packages/wesley-ui/src/compile.ts@8ebd6cfc3526a2829457f48a7f5f558daa232fcf` | unchanged vs base | blob `8ebd6cfc3526a2829457f48a7f5f558daa232fcf` | 2326 |
| E-H-9 | `repo:packages/wesley-ui/src/index.ts@0f6fdcbdcba7ece562a2063935d0c145192878f4` | worktree | blob `0f6fdcbdcba7ece562a2063935d0c145192878f4` | 887 |
| E-H-10 | snapshot `issue-12.json` | `evidence/subject-snapshots/issue-12.json` | SHA-256 `712be86e73c623139d9b730cb67c53dc02677cfb98f06a25ebbdbfd77ae52c78` | 1439 |
| E-H-11 | snapshot `pr-28.json` | `evidence/subject-snapshots/pr-28.json` | SHA-256 `8f2da37554fde7c0ac30c5c1e3e4838e13cd57a87ae214ff320f17da3b7baaef` | 4492 |
| E-H-12 | snapshot `pr28.diff` | `evidence/subject-snapshots/pr28.diff` | SHA-256 `3f8df8d2317a14d55b12b1e5b426f1df46c146af677f33d5f43d6df4e4cfb02a` | 48606 |
| E-H-13 | Bijou `ui-scene-validation.ts` at pin | `~/git/bijou` | blob `8e9eb40f41aaf6e95ebacfca3b9e8015418378a9` | UNKNOWN size not recorded |
| E-H-14 | Bijou `ui-scene-contract.ts` at pin | `~/git/bijou` | blob `12bbcc1309056a39d2cf98c0320a127545f3fac3` | UNKNOWN size not recorded |
| E-H-15 | Bijou `ui-scene-lowering-utils.ts` at pin | `~/git/bijou` | blob `6178a89483d13a4684901f595884d9843cc66577` | UNKNOWN size not recorded |

Head commit: `b5d0af3ae28d242a41d21f010d11e5b341b4ab72`. Base matrix blob at merge-base: `e69a5e02aeb18f0192fef326b15670fb65ecffb1`. Head matrix adds the F3 fixture-index pointer only.

Changed paths vs base: `AGENTS.md`, `docs/oracle/refusal-fixture-index.md`, `docs/oracle/refusal-fixtures.json`, `docs/residuals-refusal-matrix.md`, `packages/wesley-ui/src/index.ts`, `packages/wesley-ui/src/refusal-parity.test.ts`, `packages/wesley-ui/src/refusal/{base-scene,bloom-preflight,codes,index,validate-scene}.ts`.

## Claims

### H-C-1

Proposition: Each of the 12 D7 Bijou-oracle matrix rows whose outcome starts with `Refuse` or `Admit` has at least one catalog fixture in `docs/oracle/refusal-fixtures.json` whose `matrixCase` equals that row's Case cell.

Asserting source: issue #12 Acceptance; PR #28 body; fixture index.

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: E-H-1 lines 52–64; E-H-2 fixtures array; `evidence/holmes/probe-catalog-map.out.json` (`matrixRowCount` 12, `rowsWithoutFixtures` []).  
Reasoning: Mapping probe parsed matrix table rows and grouped catalog entries by exact `matrixCase`. Every parsed row had `fixtureCount >= 1`. Catalog coverage test also passed (`missing` expected `[]`).  
Limits: Coverage is by exact Case-cell string, not by behavioral completeness of every variant named in a row.

### H-C-2

Proposition: Each catalog fixture records an `expectedOutcome` and `expectedCodes` (typed outcome fields). Refuse fixtures name at least one typed code. Admit / Admit-with-residual fixtures use empty `expectedCodes`.

Asserting source: issue #12 Acceptance (“fixture and expected typed outcome”); catalog schema in E-H-2.

Assessment: SUPPORTED  
Basis: SOURCE  
Evidence: E-H-2 lines 9–141; `probe-catalog-map.out.json` mapping.  
Reasoning: All 17 catalog entries include `id`, `matrixCase`, `expectedOutcome`, `expectedCodes`, and `driver`. Refuse entries list codes such as `invalid-sdl`, `unsupported-ir-version`, `origin-coverage-failure`.  
Limits: `expansion-budget-documented` records `expectedOutcome: "Refuse"` while its notes and the suite admit when `policy.expansionBudget` is absent (see H-C-20).

### H-C-3

Proposition: `docs/oracle/refusal-fixture-index.md` lists each catalog fixture id with a matrix case and expected outcome / typed codes.

Asserting source: issue #12 Docs (“Fixture index”); PR test plan.

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: E-H-3 Table 1; mapping probe `indexMentionsId: true` for every catalog id.  
Reasoning: Index Table 1 names all 17 ids.  
Limits: Index is documentation. The suite does not parse the index.

### H-C-4

Proposition: `refusal-parity.test.ts` fails if a non-Deferred matrix case whose Bijou column starts with `Refuse` or `Admit` is missing from catalog `matrixCase` values.

Asserting source: suite coverage test; acceptance row coverage.

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: `repo:packages/wesley-ui/src/refusal-parity.test.ts#L56-L83@db1188d2c025f807dd277fa17ee659739fefbe71`; focused run 18/18 passed, including “catalog covers every Bijou-oracle matrix case that is not Deferred”.  
Reasoning: The test builds a set of catalog `matrixCase` strings and collects uncovered matrix Case cells.  
Limits: It does not check fixture ids, expected codes, or that tests consume those fixtures.

### H-C-5

Proposition: The suite loads catalog fixtures as test inputs and asserts catalog `expectedOutcome` / `expectedCodes`.

Asserting source: implied by fixture-driven suite language in the index (“Maps each negative fixture…”) and issue approach “assert refusal codes/evidence”.

Assessment: REFUTED  
Basis: SOURCE, EXECUTED  
Evidence: E-H-4 reads the catalog only in the coverage test (`L57-L82`). Fixture ids do not appear in the test file (`testsReadFixtureIds: false`). Tests construct scenes inline from `baseValidScene` or mutate `navigation-list.graphql`.  
Reasoning: Catalog is a coverage index, not the suite oracle. Independent assertions happen to match catalog codes for the exercised cases.  
Limits: Matching independent assertions can still enforce typed outcomes. Catalog drift of `expectedCodes` would not fail the suite.

### H-C-6

Proposition: Each D7 Refuse row has a suite assertion of a typed refusal outcome corresponding to that row.

Asserting source: issue #12 Acceptance; PR golden test plan.

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: E-H-4 describes and assertions:

| D7 Refuse row | Suite assertion | Typed code(s) |
| --- | --- | --- |
| Malformed declarations | `compileSdl` after removing `@bijouI18n`; `ok === false` | `invalid-sdl` |
| Malformed Scene IR | three `validateUiSceneIr` cases | `unsupported-ir-version`, `root-node-missing`, `invalid-node-state` |
| Duplicate identities | one combined scene | `duplicate-node-id`, `duplicate-action-id`, `duplicate-binding-id` |
| Dangling references | one combined scene | nine `*-missing` codes listed in the catalog |
| Unsupported / unknown required capability | `evaluateBloomPreflight` with `ui-scene/markdown/1` | `unsupported-requirement` |
| Unsupported settings combination | `policy.requiredOutputMode: 'static'` vs `interactive` | `unsupported-settings` |
| Expansion budget exhausted | explicit budget with `depth: 3 > maxDepth: 2` | `expansion-budget-exhausted` |
| Origin coverage failure | `evaluateOriginCoverage` drop of `item` | `origin-coverage-failure` |
| Node kind the terminal cannot draw | markdown node through preflight | `unsupported-node-kind` |
| Optional token, required path | `evaluateOptionalTokenColor(..., true)` | `unsupported-requirement` |

Focused run: those tests passed. Behavior probe observed the same Refuse codes for markdown kind, unsupported requires, origin drop, and explicit budget exhaustion.  
Limits: Malformed declarations exercises missing `@bijouI18n` only, not unparseable SDL or duplicate `@bijou*` of the same name. Expansion-budget documented fixture is a code-presence check plus Admit when budget is absent. Refusal helpers are WUI-owned; they are not invoked by `compileSdl`.

### H-C-7

Proposition: D7 Admit and Admit-with-residual rows have fixtures and suite assertions of the expected outcome.

Asserting source: PR body (“Each refusal / admit-with-residual / admit row”); matrix rows 8, 10, 11.

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: catalog ids `static-action-preservation`, `presentation-theme-digest`, `optional-token-missing`; E-H-4 corresponding describes; focused run passed. Probe: static/pipe/inspection return `Admit with residual` and `actionIds: ['open.item']`; optional missing token returns residual `Unresolved optional color`.  
Reasoning: Those rows are present and asserted.  
Limits: Static-action suite covers `outputMode: 'static'` only; pipe and inspection were observed only in the Holmes probe. Presentation digest assertion hashes the same scene object twice (H-F-3). Static-action evidence is copied from the authored scene (H-F-2).

### H-C-8

Proposition: A successful origin-coverage degrade that drops authored node identities without typed refusal fails the suite.

Asserting source: issue #12 Acceptance (“Successful degrade without refusal fails the suite”); silent-degrade-guard fixture notes.

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: E-H-4 lines 368–381 expect `Refuse` and `origin-coverage-failure` when `authoredNodeIds` are `['root','title','item']` and `bloomedNodeIds` are `['root']`. Mutant `origin-coverage-always-admit` (patch SHA-256 `1af327e6866cb0d0821fc18a3789f5453ae08c12353781e5f685719e007cf754`) made origin coverage return Admit; suite failed with `expected 'Admit' to be 'Refuse'` on the origin-coverage test and the silent-degrade guard. Mutant `preflight-skips-origin-coverage` (patch SHA-256 `4ed58e3315a5a55b528d471d175044f3dd3eeae0cd92e508d8d8dfd020f3c672`) skipped the preflight coverage check; only the silent-degrade guard failed, with the same Admit-vs-Refuse assertion.  
Reasoning: If that drop succeeds without refusal, the dedicated guard fails.  
Limits: Mutation calibration of the current suite, not a historical RED transcript from the PR’s RED commit. Coverage runs only when callers supply both id lists.

### H-C-9

Proposition: A successful admit of an unsupported terminal node kind (silent drop / degrade of a non-drawable node) fails the suite.

Asserting source: matrix row “Node kind the terminal cannot draw” (“do not emit a successful Surface that dropped the node”); acceptance criterion 2.

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: E-H-4 lines 347–365 expect `Refuse` and `unsupported-node-kind`. Mutant `unsupported-node-kind-silent-admit` (patch SHA-256 `725a87d4aeb9b8f0f63354bafcba880cebf83b798f791490eeb6d32d5525d782`) skipped the issue push; the node-kind test failed with `expected 'Admit' to be 'Refuse'`.  
Reasoning: Silent admit of markdown on `bijou-terminal` fails that test.  
Limits: One kind (`markdown`) is exercised. Other non-`text`/`group` kinds share the same drawable set check in source.

### H-C-10

Proposition: Any successful degrade without typed refusal fails the suite, including dropped action declarations and a theme rewrite of the authored scene digest.

Asserting source: issue #12 Acceptance criterion 2, read as a universal suite property; issue known failure mode “silent drop of unsupported behavior”.

Assessment: REFUTED  
Basis: SOURCE, EXECUTED, INFERENCE  
Evidence: `evaluateStaticActionPreservation` maps `actionIds` from `scene.actions` (`bloom-preflight.ts` lines 93–111). The length check cannot observe a Bloom that dropped actions, because Bloom output is not an input. Probe `staticDroppedWouldStillCopy` returned the authored `open.item` ids. Presentation test hashes `baseValidScene()` twice and never applies theme through lowering (`refusal-parity.test.ts` lines 314–324).  
Reasoning: Those degrades are not executed against a Bloom artifact, so a successful drop of actions or a theme rewrite of scene digest would not be observed by the current assertions. Criterion 2 holds for the origin-coverage drop path and the unsupported-node-kind admit path (H-C-8, H-C-9), not as a universal property.  
Limits: No mutant was run that drops actions inside a real Bloom, because this package has no WUI Bloom that emits structural evidence. The gap is established by source of the helper and the test.

### H-C-11

Proposition: Production compile and oracle-adapter source files are byte-identical to merge-base `c1b371a9b0546a36146d0c006b423fc1d2cf5875`.

Asserting source: issue #12 safe intermediate “production Bijou path unchanged”; PR “Production Bijou path unchanged; oracle-adapter happy path untouched.”

Assessment: SUPPORTED  
Basis: SOURCE  
Evidence: `git diff --name-status` lists 11 paths, none under `oracle-adapter/`, and not `compile.ts`, `emit-scene.ts`, `hash.ts`, `settings.ts`, `cli.ts`, `verify-corpus.ts`, `compile-corpus.test.ts`, `invalid-sdl.test.ts`, profile JSON, or package manifests. Blob equality at base and head:

- `compile.ts` `8ebd6cfc3526a2829457f48a7f5f558daa232fcf`
- `emit-scene.ts` `d4dd5672d56bb5061264ad5e259e9b893e1c0dc0`
- `hash.ts` `3a51782e8bdae589aac8df9fdaa9f0248add4043`
- `settings.ts` `202072814b2f30a5b03e04052f6822bbf2cc095c`
- `cli.ts` `3f12a6e91adb1c89c4ce7a5045dda2b539cdcb6c`
- `verify-corpus.ts` `84b3e09ebcee1b4e16ed3a086ea28cde440093d1`
- `oracle-adapter/index.ts` `790f7e74cc319d589649beff8c135a6289480d5a`
- `oracle-adapter/compile-child.ts` `34e42ac5e2fe9d1ca87a86c8c1ba803f27ef67e9`
- `oracle-adapter/register-no-surface.mjs` `2e8bf6f5df3142c2ca2cd6a7ca6539c9e654f85b`
- `oracle-adapter/no-surface-loader.mjs` `def948e20f0ab15c25548a0365e131960f475fec`
- `oracle-adapter/surface-free-ui-scene-ir.ts` `03e092d28faaba7b938deba4210b9b1d150cb77f`
- `compile-corpus.test.ts` `58741a5aa728bc0e2fb2c7bfb641fa788df1ad60`
- `invalid-sdl.test.ts` `10e0c707fd09860aed14c5781cf62ded4337e715`
- `profile/wui-compile-profile.json` `3be5a349dedb531346b37a8570cf8f878cd70777`

Reasoning: The happy-path compile/oracle files were not edited.  
Limits: `index.ts` adds refusal exports (H-C-15). Dist artifacts in the worktree are build outputs, not the source comparison.

### H-C-12

Proposition: `compileSdl`, `emitUiScene`, and oracle-adapter sources do not import the refusal module.

Asserting source: production-path-unchanged claim; compile isolation.

Assessment: SUPPORTED  
Basis: SOURCE  
Evidence: `compile.ts` imports `emit-scene`, `hash`, `oracle-adapter`, `types` only. Grep of `packages/wesley-ui/src` for refusal imports finds `refusal-parity.test.ts` and `index.ts` re-exports.  
Reasoning: Refusal evaluation is a parallel WUI module plus public exports. Compile happy path does not call it.  
Limits: Public package consumers can import the new exports. That does not change `compileSdl` behavior.

### H-C-13

Proposition: This PR does not modify the Bijou repository; Bijou HEAD remains pin `21ec943e107cbbbc3aa574309aee210e9758050d`.

Asserting source: “Production Bijou path unchanged.”

Assessment: SUPPORTED  
Basis: SOURCE  
Evidence: PR file list is wesley-ui only. Bijou `rev-parse HEAD` = pin; porcelain empty.  
Reasoning: Bijou production authoring sources are outside this PR’s diff.  
Limits: Local Bijou working tree identity is the pin checkout used as oracle, not a claim about every Bijou clone.

### H-C-14

Proposition: Oracle-adapter happy path (frozen corpus compile to declared digests) remains green on this head.

Asserting source: PR “oracle-adapter happy path untouched.”

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: corpus test file unchanged (H-C-11). Full suite: 11 files, 36 tests passed, including `compile-corpus.test.ts` and `oracle-adapter/dist-assets.test.ts`. Command: `BIJOU_ROOT=~/git/bijou npm test` in fair copy; exit 0. Artifacts: `evidence/holmes/npm-test-full.stdout.txt`, `.stderr.txt`, `.meta.txt`.  
Reasoning: Happy-path corpus assertions still hold with the pin checkout.  
Limits: One local run. CI SUCCESS is REPORTED, not re-executed on GitHub by Holmes. Dist-assets test runs `npm run build` inside the fair copy.

### H-C-15

Proposition: `packages/wesley-ui/src/index.ts` adds refusal exports without changing existing compile exports.

Asserting source: PR diff of `index.ts`.

Assessment: SUPPORTED  
Basis: SOURCE  
Evidence: `index.ts` still exports `compileSdl`, `compileSdlFile`, hashes, profile, corpus verify, and existing types; lines 8–19 add refusal functions and types.  
Reasoning: Additive public surface.  
Limits: Additive exports are a package API change. They are not a compile-path behavior change.

### H-C-16

Proposition: Focused refusal suite and full `npm test` pass on head `b5d0af3ae28d242a41d21f010d11e5b341b4ab72` with `BIJOU_ROOT=~/git/bijou`.

Asserting source: PR test plan; Definition of Done “Suite green”.

Assessment: SUPPORTED  
Basis: EXECUTED  
Evidence:

- Focused: `BIJOU_ROOT=~/git/bijou npm test -- packages/wesley-ui/src/refusal-parity.test.ts --reporter=verbose` in fair copy; exit 0; 18 passed. `evidence/holmes/refusal-parity-focused.stdout.txt`.
- Full: `BIJOU_ROOT=~/git/bijou npm test`; exit 0; 36 passed. `evidence/holmes/npm-test-full.stdout.txt`.

Limits: Host Node 26, not a sealed Bijou Docker lane. wesley-ui `AGENTS.md` names host `npm test` with `BIJOU_ROOT`. Passing tests do not by themselves prove catalog-driven fixtures (H-C-5) or universal silent-degrade detection (H-C-10).

### H-C-17

Proposition: WUI `validateUiSceneIr` uses the same `UiSceneIssueCode` names as Bijou for the structural cases exercised by the suite, and the WUI validator body follows Bijou `ui-scene-validation.ts` for those checks.

Asserting source: refusal module comment “Bijou `UiSceneIssueCode` parity”; issue outcome “typed refusal parity with the oracle”.

Assessment: SUPPORTED  
Basis: SOURCE  
Evidence: Bijou `ui-scene-contract.ts` `UiSceneIssueCode` union matches `codes.ts` lines 9–25. Bijou `ui-scene-validation.ts` lines 9–91 match WUI `validate-scene.ts` lines 52–139 for version, root, duplicates, parent/child, `state.checked`, node actions, action/binding/token/i18n/source-map targets, and target-profile walk. Unsupported-requirement message in WUI matches Bijou `assertSupportedBijouRequirements`. Unsupported node-kind message matches Bijou `assertTextOnlyBijouNodes`.  
Reasoning: Structural codes and messages used by the fixtures align with the pin oracle.  
Limits: WUI `validateTargetProfile` is a local subset: empty/missing `kind` is invalid; `bijou-terminal` requires positive integer `cols`/`rows`; other kinds with a non-empty `kind` are accepted. Bijou `validateTargetProfile` also validates Geordi dimensions and unknown kinds. Target-profile invalidity is not a named D7 row. No executed differential against Bijou `validateUiSceneIr` was run.

### H-C-18

Proposition: PR claim that each refusal / admit-with-residual / admit row gets a fixture and expected typed outcome.

Asserting source: PR #28 body.

Assessment: SUPPORTED  
Basis: SOURCE  
Evidence: H-C-1, H-C-2, H-C-3.  
Limits: Fixtures are catalog records, not T1-style input documents (H-C-19). Tests are not driven by those records (H-C-5).

### H-C-19

Proposition: Catalog fixtures are T1-style input documents with payloads.

Asserting source: issue #12 Approach “Share fixture style with T1” (approach, not the Acceptance checkbox).

Assessment: REFUTED  
Basis: SOURCE  
Evidence: E-H-2 entries contain metadata only. No fixture payload files exist under `docs/oracle/` besides the catalog, index, and T1 corpus. Inputs live in `refusal-parity.test.ts` and `base-scene.ts`.  
Reasoning: F3 fixtures are catalog rows. Acceptance asks for a fixture and expected typed outcome, which the catalog supplies as records.  
Limits: Approach text is not the Acceptance checkbox. Recorded as a style gap, not as absence of catalog fixtures.

### H-C-20

Proposition: `expansion-budget-documented` has expected typed outcome Refuse, matching the suite’s documented-code check, while absent `policy.expansionBudget` admits without a silent default limit.

Asserting source: catalog notes; matrix “until then, document the refusal code without inventing a silent default limit”; PR edge test plan.

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: catalog notes; E-H-4 lines 258–262 assert `expansionBudgetRefusalCode() === 'expansion-budget-exhausted'` and Admit for `{}` usage 99. Probe `budgetAbsent` outcome Admit; `budgetExhausted` Refuse with `expansion-budget-exhausted`.  
Reasoning: The documented-code fixture is labeled Refuse because the row outcome is Refuse when a budget is exhausted; the absent-budget path is Admit by D7 instruction not to invent a default.  
Limits: Catalog `expectedOutcome: "Refuse"` is a coarse label for a fixture whose executed absent-budget result is Admit. The index says “Refuse (documented)”.

### H-C-21

Proposition: WUI structural validation refuses the D7 duplicate and dangling cases with the matrixed codes when given the suite’s inline scenes.

Asserting source: H-C-6.

Assessment: SUPPORTED  
Basis: SOURCE, EXECUTED  
Evidence: focused tests passed; validator source implements those codes.  
Limits: Combined scenes assert `toContain` / `arrayContaining`, so extra codes would still pass.

### H-C-22

Proposition: `evaluateOriginCoverage` refuses extra bloomed node ids that cannot map to authored identities.

Asserting source: matrix origin-coverage row “Bloom nodes that cannot map to authored identities; required facts dropped”.

Assessment: REFUTED  
Basis: SOURCE, EXECUTED  
Evidence: `bloom-preflight.ts` lines 165–184 filter authored ids missing from the bloomed set. Probe `originComplete` with bloomed `['root','title','extra-unmapped']` and authored `['root','title']` returned Admit.  
Reasoning: Extra unmapped Bloom ids are ignored. Dropped authored ids are refused.  
Limits: Whether extra Bloom nodes are in F3’s required origin-coverage fixture is a matrix-reading question. The dropped-facts half is implemented and tested.

## Findings

### H-F-1

Related claims: H-C-5, H-C-2, H-C-4  
Status: CONFIRMED  
Basis: SOURCE, EXECUTED  
Evidence: catalog read only for `matrixCase` coverage; fixture ids absent from tests; `expectedCodes` not asserted from catalog.  
Impact: catalog `expectedCodes` or `expectedOutcome` can drift from suite assertions → future F5 consumers / maintainers treating the catalog as the suite oracle → typed-outcome documentation can disagree with the tests without a red suite.  
Severity: LOW. The suite still asserts typed outcomes independently; current catalog codes match those assertions by inspection.  
Prevalence: present on this head for all 17 catalog entries.  
Origin: INTRODUCED  
Intentionality: UNKNOWN  
Disclosure: UNDISCLOSED to merge-gate readers as a catalog/suite coupling gap; index presents the catalog as the machine companion of the suite.  
Disposition: FOLLOW_UP  
Decision relevance: Acceptance requires each D7 refusal row to have a fixture and expected typed outcome. Catalog records satisfy that reading. Uncoupled catalog fields are a maintenance gap, not a missing fixture.  
Next check: drive suite assertions from catalog ids/codes, or document that the catalog is an index only.

### H-F-2

Related claims: H-C-7, H-C-10  
Status: CONFIRMED  
Basis: SOURCE, EXECUTED  
Evidence: `evaluateStaticActionPreservation` copies `scene.actions`; test asserts those copied ids. Probe returned authored ids under static/pipe/inspection.  
Impact: a Bloom that dropped action declarations under static/pipe/inspection → F5 consumers of the refusal suite → suite can stay green while action declarations disappeared from Bloom output, contrary to the matrix residual rule that action declarations must not disappear.  
Severity: MODERATE. Bounded to static-action preservation evidence, not to compile happy path.  
Prevalence: the helper always copies from the authored scene; the suite never supplies Bloom output.  
Origin: INTRODUCED  
Intentionality: UNKNOWN  
Disclosure: UNDISCLOSED as a limitation; index says residual evidence under static/pipe/inspection.  
Disposition: FOLLOW_UP  
Decision relevance: Criterion 2 is met for origin-coverage drop and unsupported-node-kind silent admit. Action-declaration drop is a remaining silent-degrade path the suite does not observe. Not treated here as absence of the dedicated silent-degrade guard.  
Next check: feed Bloom structural evidence (or a simulated dropped `actions[]`) into the preservation assertion.

### H-F-3

Related claims: H-C-7, H-C-10  
Status: CONFIRMED  
Basis: SOURCE  
Evidence: presentation test compares `hashUiSceneValue(scene)` with itself; theme objects change only settings digests.  
Impact: a lowering step that rewrote authored scene fields from theme → consumers of the presentation-only row → suite would still pass because lowering is not applied.  
Severity: LOW. The hash identity of an unmutated object is true independently of theme.  
Prevalence: this one test.  
Origin: INTRODUCED  
Intentionality: UNKNOWN  
Disclosure: UNDISCLOSED as a weak oracle.  
Disposition: FOLLOW_UP  
Decision relevance: Does not remove catalog coverage of the Admit row. Weakens the digest-invariance check named in the PR test plan.  
Next check: hash the scene after a presentation-only settings application, or hash compile output under two themes.

### H-F-4

Related claims: H-C-22, H-C-8  
Status: CONFIRMED  
Basis: SOURCE, EXECUTED  
Evidence: origin coverage ignores extra bloomed ids; probe Admit for `extra-unmapped`.  
Impact: Bloom nodes that cannot map to authored identities → origin-coverage consumers → extra unmapped nodes can Admit. Dropped authored ids still Refuse.  
Severity: LOW. Dropped required facts, the silent-degrade case named by the guard, are refused.  
Prevalence: any extra bloomed id.  
Origin: INTRODUCED  
Intentionality: UNKNOWN  
Disclosure: UNDISCLOSED  
Disposition: FOLLOW_UP  
Decision relevance: Origin-coverage Refuse for dropped authored ids is present and guarded. Extra unmapped nodes are a narrower matrix clause.  
Next check: refuse bloomed ids absent from the authored set, if that clause is required for F3.

### H-F-5

Related claims: H-C-19  
Status: CONFIRMED  
Basis: SOURCE  
Evidence: catalog entries have no input payloads.  
Impact: readers expecting T1-style fixture files → fixture consumers → inputs live only in the test file.  
Severity: INFORMATIONAL. Acceptance asks for a fixture and expected typed outcome; catalog records provide those fields.  
Prevalence: all 17 entries.  
Origin: INTRODUCED  
Intentionality: UNKNOWN  
Disclosure: DISCLOSED in part by the index calling the JSON the machine companion.  
Disposition: FOLLOW_UP  
Decision relevance: Does not by itself fail “has a fixture and expected typed outcome” if catalog records count as fixtures.  
Next check: optional payload files if T1 style is later required.

### H-F-6

Related claims: H-C-20  
Status: CONFIRMED  
Basis: SOURCE, EXECUTED  
Evidence: `expansion-budget-documented.expectedOutcome` is `Refuse`; absent budget admits.  
Impact: catalog readers taking `expectedOutcome` literally → fixture consumers → documented-code fixture appears to require Refuse while the suite requires Admit for absent budget.  
Severity: INFORMATIONAL. Notes and index qualify the documented path.  
Prevalence: one catalog entry.  
Origin: INTRODUCED  
Intentionality: UNKNOWN  
Disclosure: DISCLOSED in catalog notes and index “Refuse (documented)”.  
Disposition: FOLLOW_UP  
Decision relevance: Expansion-budget row still has fixtures and typed code `expansion-budget-exhausted`.  
Next check: label the documented fixture’s absent-budget outcome as Admit, or split documented-code vs exhausted-budget outcomes.

## Attempts

### H-A-1

Hypothesis: Focused refusal suite fails on this head.  
Attacked contract: suite green / typed outcomes.  
Method: fair-copy focused Vitest run.  
Outcome: NOT_REPRODUCED (18 passed, exit 0).  
Finding IDs: none  
Artifacts: `refusal-parity-focused.*`  
Limits: passing run does not prove catalog coupling.

### H-A-2

Hypothesis: Full suite, including oracle-adapter happy path, fails on this head.  
Attacked contract: production/oracle happy path still green.  
Method: fair-copy full `npm test` with `BIJOU_ROOT`.  
Outcome: NOT_REPRODUCED (36 passed, exit 0).  
Finding IDs: none  
Artifacts: `npm-test-full.*`  
Limits: one local run.

### H-A-3

Hypothesis: Catalog omits a D7 matrix case.  
Attacked contract: each D7 row has a fixture.  
Method: `probe-catalog-map.mjs` against worktree bytes.  
Outcome: NOT_REPRODUCED (`rowsWithoutFixtures: []`).  
Finding IDs: H-F-1 (coupling, not omission)  
Artifacts: `probe-catalog-map.mjs`, `.out.json`, `.stdout.txt`  
Limits: exact string match of Case cells.

### H-A-4

Hypothesis: Origin-coverage drop without refusal would still pass the suite.  
Attacked contract: successful degrade without refusal fails the suite.  
Method: mutants `origin-coverage-always-admit` and `preflight-skips-origin-coverage` via `run_mutant.py`.  
Outcome: CONFIRMED_FINDING is not used; the suite failed as required. Record as NOT_REPRODUCED for the hypothesis that silent origin-coverage degrade would pass. Mutant runner outcome FAILED (command exit 1), which is diagnostic RED for the intended contract.  
Finding IDs: none for this hypothesis  
Artifacts: `mutants/out-origin-coverage-always-admit/`, `mutants/out-preflight-skips-origin-coverage/`  
Limits: mutation calibration, not historical RED reproduction. Runner is not a sandbox.

### H-A-5

Hypothesis: Silent admit of markdown node kind would still pass the suite.  
Attacked contract: unsupported node kind must refuse; silent degrade fails the suite.  
Method: mutant `unsupported-node-kind-silent-admit`.  
Outcome: NOT_REPRODUCED (suite failed on the node-kind test).  
Finding IDs: none  
Artifacts: `mutants/out-unsupported-node-kind-silent-admit/`  
Limits: one kind.

### H-A-6

Hypothesis: Static-action helper observes Bloom drops of action declarations.  
Attacked contract: action declarations must not disappear; silent drop fails the suite.  
Method: source inspection plus behavior probe of `evaluateStaticActionPreservation`.  
Outcome: CONFIRMED_FINDING H-F-2.  
Finding IDs: H-F-2  
Artifacts: `probe-behavior.ts`, `probe-behavior.out.json`  
Limits: no WUI Bloom artifact exists in this package to drop actions from.

## Probe dispositions (investigative; not suite graduation)

| Probe | Disposition | Rationale |
| --- | --- | --- |
| Catalog map | ARCHIVE | Mapping evidence for this case |
| Behavior probe | ARCHIVE | Observational helper outputs |
| Origin-coverage mutants | ARCHIVE | Calibration that the guard detects Admit-on-drop; promotion would be a maintained mutation test, not required to record the current suite behavior |
| Node-kind silent-admit mutant | ARCHIVE | Same |

## Coverage limits

- Dual-compile happy-path parity (F2/#11) excluded.
- Host observation receipts excluded.
- Security-release assessment excluded.
- No differential execution of Bijou `validateUiSceneIr` against WUI on the same scenes.
- Malformed-declaration variants other than missing `@bijouI18n` not executed.
- Pipe/inspection static-action suite coverage is source-plus-probe, not a suite assertion.
- CI logs were not downloaded; SUCCESS is REPORTED from `gh pr view`.
- Dist files in the subject worktree were not treated as source identity.

## Material omissions

- Suite does not name fixture ids (H-F-1).
- Static-action preservation does not observe Bloom output (H-F-2).
- Presentation digest check does not apply theme (H-F-3).

## Next checks

- Front office: weigh H-F-2 against acceptance criterion 2’s scope.
- Optional: drive tests from catalog records.
- Optional: assert static-action preservation against Bloom evidence, including pipe and inspection in the suite.

## ID mapping

Local IDs H-C-1 … H-C-22, H-F-1 … H-F-6, H-A-1 … H-A-6 remain unallocated globally.

## Executive finding

Each of the 12 D7 Bijou-oracle matrix rows has at least one catalog fixture with an expected outcome and typed codes, and the suite asserts corresponding typed results. Origin-coverage drop without refusal and silent admit of an unsupported node kind fail the suite under mutation. Compile and oracle-adapter sources match the merge-base; the local full suite, including corpus happy path, passed. The suite is not driven by catalog fixture ids, and static-action preservation copies authored actions rather than observing Bloom output.
