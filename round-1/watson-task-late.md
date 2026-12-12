# WATSON_FIRST — wesley-ui PR #28, first deposition

This is the frozen first deposition for case `wesley-ui-pr-28-r1-2026-12-12`. It records what an informed member of the intended audience can tell from the sealed PR, and where the artifacts leave Acceptance, merge action, or the Bijou production-path claim unclear. It is a simulated reader assessment. It does not issue a case decision, run probes, or prescribe repairs.

An informed merge-gate maintainer can see that PR #28 is a draft F3 change with a green `test` check, a fixture index, and author claims that issue #12 Acceptance is met. They cannot tell from those claims alone whether Acceptance is actually met. Several labels and test names overstate what a first reading can confirm, which can lead to undraft or merge on incomplete evidence. A reader who inspects the changed-file list can see that Bijou sources and the oracle-adapter happy path are not in the diff; a reader who treats new package exports or “parity with the Bijou oracle” as a production-path change can still misread that claim.

## Header

| Field | Value |
| --- | --- |
| Case ID | `wesley-ui-pr-28-r1-2026-12-12` |
| Timestamp | 2026-12-12T07:16:35Z (retrieval); deposition written 2026-12-11T23:16-08:00 |
| Role / phase | Watson first deposition only |
| Voice | plain: true |
| Target | `github:flyingrobots/wesley-ui/pull/28` head `b5d0af3ae28d242a41d21f010d11e5b341b4ab72` |
| Worktree | `~/git/wesley-ui-12` on `feature/12-refusal-parity` |
| Base / merge-base | `c1b371a9b0546a36146d0c006b423fc1d2cf5875` |
| Requested decision (not issued here) | Merge readiness of PR #28 against issue #12 Acceptance |
| Audiences | Taskalisk merge-gate maintainer deciding undraft and merge; future F5 consumers of the refusal suite |
| Author overlap | This investigator did not author the PR. PR author login is `flyingrobots`. |
| Prior exposure | No prior review of this PR. No Holmes or Moriarty testimony was read. Workspace memory already described wesley-ui architecture, F1 oracle-adapter behavior, and that issue #12 is the F3 refusal task. That memory is prior knowledge of the repository, not of this candidate’s review. |
| Probes | None. Tests were not executed in this phase. |
| Write location | `~/.grok/baker-street-cases/wesley-ui-pr-28-r1-2026-12-12/evidence/watson/WATSON_FIRST.md` |
| Separation | Fresh context. Sibling outputs were not opened. |

_Table 1. Case particulars for this first deposition. The requested merge decision is recorded and left to later phases._

Acceptance criteria used as the reader’s bar:

1. Each D7 refusal row has a fixture and expected typed outcome (`docs/residuals-refusal-matrix.md`).
2. Successful degrade without refusal fails the suite.
3. Production Bijou path unchanged.

Issue #12 Acceptance checkboxes, still unchecked on the issue, are: “Each D7 refusal row has a fixture and expected typed outcome”; “Successful degrade without refusal fails the suite”. Safe intermediate state: “Refusal suite exists; production Bijou path unchanged.” Definition of Done: “Suite green; F5 may depend on it.”

## Available material

The reader encountering the PR fresh has the GitHub PR, the issue, the sealed worktree at the head above, and the case snapshots. Worktree `HEAD` matched the sealed head. `git status --porcelain` was empty. Snapshot copies of `residuals-refusal-matrix.md`, `refusal-fixture-index.md`, and `refusal-fixtures.json` matched the worktree bytes.

| ID | Locator | SHA-256 | Bytes |
| --- | --- | --- | --- |
| S-1 | `evidence/subject-snapshots/pr-28.json` | `8f2da37554fde7c0ac30c5c1e3e4838e13cd57a87ae214ff320f17da3b7baaef` | 4492 |
| S-2 | `evidence/subject-snapshots/issue-12.json` | `712be86e73c623139d9b730cb67c53dc02677cfb98f06a25ebbdbfd77ae52c78` | 1439 |
| S-3 | `evidence/subject-snapshots/pr28.diff` | `3f8df8d2317a14d55b12b1e5b426f1df46c146af677f33d5f43d6df4e4cfb02a` | 48606 |
| S-4 | `evidence/subject-snapshots/refusal-fixtures.json` | `fa67770141aaee981974bfb165cf6599e460af95b34daecd91cebdd6e616e8d9` | 5466 |
| S-5 | `evidence/subject-snapshots/refusal-fixture-index.md` | `7ef9961e071983e8c50ee78def638a9f0f2778744db765bd0627358444e61a02` | 3693 |
| S-6 | `evidence/subject-snapshots/residuals-refusal-matrix.md` | `144d59f12bf3da54e7b0d23aad4c5534faaaf3bb5f91241e9e9eaaeed9018db7` | 7840 |
| S-7 | `repo:AGENTS.md` at head | `587b928ad82ee98e6a74e3231baedfc8ce4f56f7e92138d261d15fe88977f821` | 2460 |
| S-8 | `repo:packages/wesley-ui/src/refusal-parity.test.ts` | `df19100e0aff29488346b4fe1d2a07f2c31ccacccaa6d1d7495b6ba947f8e13f` | 13449 |
| S-9 | `repo:packages/wesley-ui/src/index.ts` | `0d170633dade37b09965e465f8d91de07e559cfebf8ae4cba80b67a08f817344` | 887 |
| S-10 | `repo:packages/wesley-ui/src/compile.ts` | `bdf562446392b22fae1c3ac3f6de7f673ba8dacb6e0896f8de61c7d3de275568` | 2326 |
| S-11 | Live `gh pr view 28` / `gh issue view 12` / `gh pr checks 28` | Retrieved 2026-12-12T07:16Z; not snapshotted as a separate file | N/A |

_Table 2. Material sources used for this deposition. Digests identify bytes; they do not prove behavior._

Changed paths against the base, 11 files, +1234/−0: `AGENTS.md`; `docs/oracle/refusal-fixture-index.md`; `docs/oracle/refusal-fixtures.json`; `docs/residuals-refusal-matrix.md`; `packages/wesley-ui/src/index.ts`; `packages/wesley-ui/src/refusal-parity.test.ts`; `packages/wesley-ui/src/refusal/base-scene.ts`; `packages/wesley-ui/src/refusal/bloom-preflight.ts`; `packages/wesley-ui/src/refusal/codes.ts`; `packages/wesley-ui/src/refusal/index.ts`; `packages/wesley-ui/src/refusal/validate-scene.ts`.

Live PR state at retrieval: open, draft, mergeable, author `flyingrobots`, CheckRun `test` SUCCESS, no reviews. PR body test-plan boxes are unchecked. Author comment on GREEN (`b5d0af3`) checks the three Acceptance items and says the PR stays draft. Footprint reports a text conflict with draft PR #29 on `AGENTS.md` and `packages/wesley-ui/src/index.ts`. CodeRabbit states the draft was not reviewed.

`packages/wesley-ui/src/refusal-parity.test.ts` has no file-level comment header. The suite title is `F3 refusal parity (D7 matrix)`.

## Per-perspective answers

### Taskalisk merge-gate maintainer

Can they tell whether Acceptance is met? Not from the PR body, CI badge, or author checkmarks alone. Those sources assert that each D7 row has a fixture, that silent degrade fails the suite, and that the production Bijou path is unchanged. Confirming those statements requires reading the matrix, the index, the catalog, the suite, and the compile path together. After that reading, several Acceptance phrases still have more than one plausible meaning, and some displayed outcomes do not match the labels a maintainer would tick from.

Would they wrongly undraft or merge? Yes, that is a realistic wrong action. The GREEN comment presents checked Acceptance boxes, 36 passing tests, clean typecheck, and corpus verify. CI `test` is SUCCESS. A maintainer who treats that package as merge evidence can undraft or merge while the PR body test plan is still unchecked, the issue boxes are still unchecked, the PR is still draft, and the suite’s actual coverage is narrower or differently shaped than the labels suggest. The same maintainer can also stall on the opposite reading: matrix caption “four acceptance cases”, issue wording “D7 refusal row”, and PR wording that includes admit rows.

Would they wrongly conclude the Bijou production path changed? Unlikely if they inspect the file list: no Bijou repository files, and no `compile.ts`, `oracle-adapter/`, `emit-scene.ts`, `cli.ts`, or `verify-corpus.ts` edits. More likely if they treat new `@flyingrobots/wesley-ui` exports, “parity with the Bijou oracle”, or Footprint’s 60 added symbols as a production-path change. The reverse mistake is also available: treating “Production Bijou path unchanged” as proof that WUI compile now refuses D7 cases, which the compile path does not show.

Do they need to change anything before acting? From this reader’s seat, they cannot yet treat Acceptance as settled. Draft status and the author’s “coordinator owns Baker Street / merge” note tell them not to undraft on the author’s say-so. They still lack a single unambiguous Acceptance reading.

### Future F5 consumers of the refusal suite

Can they tell what they may depend on? Only in part. `AGENTS.md` says `npm test` includes `refusal-parity.test.ts` against the D7 matrix, and points at the fixture index. The index maps fixture ids to matrix cases and typed codes. Issue #12 says F5 may depend on a green suite, and Approach says to share fixture style with T1.

What they cannot tell cleanly: whether “fixture” means T1-style input bytes, the JSON catalog, or the inline scenes in the test file; whether refusal runs on `compileSdl` / `wui-compile`; whether static-action coverage includes pipe and inspection; whether evidence is a D4 / `ui-scene-receipt/1` envelope; and whether a later silent degrade on the compile path would fail this suite. A consumer who wires F5 to the catalog as executable fixtures, or who expects compile to call `validateUiSceneIr`, would take the wrong dependency.

## Cited observations

### What a first reading can follow

The PR title and summary identify F3 negative fixtures and typed refusal parity against `docs/residuals-refusal-matrix.md`. The body says each refusal / admit-with-residual / admit row gets a fixture and expected typed outcome, that silent degrade without refusal fails the suite, and that the production Bijou path and oracle-adapter happy path are unchanged. It closes `flyingrobots/wesley-ui#12`.

The matrix Bijou oracle column lists Refuse, Admit with residual, and Admit rows, and defers the second-endpoint column. It says F3 implements against the matrix. It adds a pointer to the F3 fixture index and catalog.

The index Table 1 lists 17 fixture ids with matrix case, expected outcome, and typed codes. It names the suite path and states that silent degrade without a typed refusal fails the suite and that production Bijou authoring is unchanged.

`AGENTS.md` adds one validation bullet for F3 and keeps “Bijou remains production authoring until F5.”

The changed-file list is the clearest production-path evidence a maintainer has without running anything.

### Consequential ambiguity

The observations below are reader-facing. They record what the artifacts say and what action that can produce. They do not adjudicate product correctness.

## Claims

### W-C-1

- Proposition: A merge-gate maintainer can determine from PR #28’s public claims, CI success, and author Acceptance checkmarks whether issue #12 Acceptance is met.
- Asserting source: PR body; GREEN comment on PR #28; CheckRun `test` SUCCESS.
- Assessment: REFUTED
- Basis: SOURCE
- Evidence: PR body test plan remains unchecked. Issue #12 Acceptance boxes remain unchecked. GREEN comment checks “Each D7 Bijou-oracle row has a fixture + expected typed outcome (catalog coverage test)”, “Successful degrade without refusal fails the suite (`silent-degrade-guard`)”, and “Production Bijou path unchanged”. Those statements point at artifacts whose labels and coverage a first reader cannot reconcile without resolving the ambiguities in W-F-1 through W-F-8.
- Reasoning: Acceptance is a claim about fixtures, typed outcomes, suite failure on silent degrade, and an unchanged production path. The public signals report that claim as done. The artifacts that would let a reader verify it use different scopes of “row”, “fixture”, and “production path”.
- Limits: This claim is about reader determination, not about whether the implementation satisfies Acceptance.

### W-C-2

- Proposition: Issue #12 Acceptance “Each D7 refusal row has a fixture and expected typed outcome” names one unambiguous set of matrix rows.
- Asserting source: issue #12 Acceptance; matrix Table 2 caption; PR body.
- Assessment: UNRESOLVED
- Basis: SOURCE
- Evidence: Issue text says “D7 refusal row”. Matrix caption: “The four acceptance cases — malformed, unsupported capability, expansion budget, static-action — are rows 1, 5, 7, and 8.” Matrix also says extra RFC conformance rows follow so F3 does not have to guess. PR body says each refusal / admit-with-residual / admit row gets a fixture. PR test plan first item lists refusal rows only.
- Reasoning: A maintainer can honestly scope Acceptance to four captioned rows, to Refuse rows only, or to every non-Deferred Bijou-oracle row. Those scopes change what “met” means.
- Limits: The catalog coverage test includes every matrix case whose oracle cell starts with `Refuse` or `Admit`. That is implementation evidence of intended breadth, not a clarification of the issue wording.

### W-C-3

- Proposition: `docs/oracle/refusal-fixtures.json` is a T1-style fixture corpus that the suite executes by fixture id.
- Asserting source: issue #12 Approach “Share fixture style with T1”; index title and Table 1; catalog `suite` field.
- Assessment: REFUTED
- Basis: SOURCE
- Evidence: T1 catalog records `path`, `bytes`, and `sha256` for live SDL (`docs/oracle/dx-044-046-fixture-corpus.json`). F3 catalog records have `id`, `matrixCase`, `expectedOutcome`, `expectedCodes`, `driver`, and optional `notes` / `residual`. No input payload, path, or digest is present. The suite reads the JSON only in `catalog covers every Bijou-oracle matrix case that is not Deferred`, and only for `matrixCase` names. Other tests build scenes inline from `baseValidScene`.
- Reasoning: A consumer looking for T1-style fixtures will not find executable inputs. A maintainer can still treat the catalog as the required fixture list if “fixture” means a named expected-outcome record.
- Limits: Inline test inputs can still be fixtures in a weaker sense. The Approach sentence is the source of the T1-style expectation.

### W-C-4

- Proposition: The production Bijou path is described in one stable sense across the PR, index, and `AGENTS.md`.
- Asserting source: PR body; `docs/oracle/refusal-fixture-index.md`; `AGENTS.md`; issue #12 safe intermediate state.
- Assessment: UNRESOLVED
- Basis: SOURCE
- Evidence: PR body: “Production Bijou path unchanged; oracle-adapter happy path untouched.” Index: “Production Bijou authoring is unchanged.” `AGENTS.md`: “Production Bijou path stays unchanged.” Issue: “production Bijou path unchanged.” README and package README still say Bijou remains production authoring until F5. The PR does not define whether “path” means Bijou authoring, the WUI oracle-adapter compile path, or the published package surface.
- Reasoning: File-list inspection supports “Bijou authoring sources and oracle-adapter files were not edited.” New exports on `packages/wesley-ui/src/index.ts` change the WUI package surface. Those are different paths.
- Limits: Whether compile behavior changed is not executed here. `compile.ts` at this head does not import the refusal modules.

### W-C-5

- Proposition: The silent-degrade Acceptance item is readable as a suite-wide guarantee that a successful degrade without typed refusal fails.
- Asserting source: issue #12 Acceptance; PR body; index; `silent-degrade-guard` catalog notes; test name `fails closed when required facts would be dropped without typed refusal`.
- Assessment: UNRESOLVED
- Basis: SOURCE
- Evidence: The guard test calls `evaluateBloomPreflight` with `authoredNodeIds: ['root', 'title', 'item']` and `bloomedNodeIds: ['root']`, then expects `Refuse` and `origin-coverage-failure`. Catalog notes: “Successful degrade without refusal fails the suite”. The test does not first produce a successful degrade and then assert suite failure. Most refusal checks call helpers, not `compileSdl`.
- Reasoning: A reader can take the Acceptance sentence as “this dedicated helper test fails if the helper admits a drop”, or as “any successful silent degrade in the WUI/Bijou path fails `npm test`”. Those are different guarantees.
- Limits: If the helper admitted the drop, this test’s assertions would fail. That local mechanism is visible in source. Broader suite behavior was not executed.

### W-C-6

- Proposition: Index row `expansion-budget-documented` records an expected Refuse outcome that matches the suite.
- Asserting source: index Table 1; catalog entry; expansion-budget test.
- Assessment: REFUTED as a label match; the accompanying note states the absent-budget behavior.
- Basis: SOURCE
- Evidence: Index expected outcome is `Refuse (documented)` with typed code `expansion-budget-exhausted (no silent default when budget absent)`. Catalog `expectedOutcome` is `Refuse`, with notes “Code documented; absent policy.expansionBudget admits without inventing a silent default limit”. The test `documents expansion-budget-exhausted without inventing a silent default` expects `expansionBudgetRefusalCode()` to equal the constant and expects `evaluateExpansionBudget({}, { depth: 99, work: 99, outputSize: 99 })` to `Admit`. Matrix text: document the refusal code without inventing a silent default limit until an explicit budget exists.
- Reasoning: A maintainer ticking “fixture refuses with the matrixed typed code” can mark the documented row as Refuse, while the suite admits when the budget is absent. The same page’s expansion-budget note states the absent-budget rule, so a careful reader can recover the intended behavior.
- Limits: Label mismatch is a reader hazard. Whether documenting the code satisfies the matrix is a later verification question.

### W-C-7

- Proposition: The presentation-only settings test shows that a theme change does not rewrite the authored scene digest.
- Asserting source: PR test plan; index row `presentation-theme-digest`; test `does not rewrite authored scene digest when theme changes`.
- Assessment: UNRESOLVED for the reader; the test body does not apply a theme to the scene.
- Basis: SOURCE
- Evidence: The test hashes `baseValidScene()` twice, hashes settings with `chrome: 'compact'` and `chrome: 'thick'`, expects those settings digests to differ, and hashes the same scene object again. No lowering or theme application to scene content occurs.
- Reasoning: The test name and PR golden match the matrix Admit rule. The body shows hash stability of an unchanged object plus a settings-digest change. A maintainer who trusts the name can mark that golden done without seeing a theme-applied scene.
- Limits: Hashing the same object twice is source-visible. Whether that is sufficient for Acceptance is not decided here.

### W-C-8

- Proposition: Static-action coverage, as a reader of the PR test plan would count it, includes static, pipe, and inspection.
- Asserting source: PR test plan; matrix static-action row; suite.
- Assessment: REFUTED for executed modes named in the test; implementation treats every non-interactive mode as residual.
- Basis: SOURCE
- Evidence: PR test plan: preserves `actions[]` / action ids under static/pipe/inspection. Matrix: Admit with residual when `outputMode` is static, pipe, or inspection, and names `actions[]` and `ui-scene-receipt/1.actionIds`. The only static-action test uses `outputMode: 'static'` and checks `evidence.actionIds` and `evidence.actions`. `evaluateStaticActionPreservation` returns Admit for `interactive` and otherwise preserves action ids for any other mode.
- Reasoning: A maintainer can mark the golden from the PR wording. A consumer can assume pipe and inspection were exercised, and can look for a receipt envelope that the test does not mention.
- Limits: Non-interactive handling in the helper is source-visible. Pipe and inspection are not named in the test.

### W-C-9

- Proposition: The malformed-declarations fixture covers the matrix row’s listed cases: unparseable SDL, missing required directive args, and duplicate `@bijou*` of the same name where the compiler forbids it.
- Asserting source: matrix malformed-declarations row; index fixture `malformed-sdl-missing-bijouI18n`; test title `refuses unparseable / missing required @bijouI18n SDL as invalid-sdl`.
- Assessment: UNRESOLVED
- Basis: SOURCE
- Evidence: The test removes one `@bijouI18n(...)` line from `navigation-list.graphql` and expects `compileSdl` to return `invalid-sdl`. The same mutation already exists in `invalid-sdl.test.ts`. No unparseable-SDL input and no duplicate-directive input appear in the F3 suite.
- Reasoning: Acceptance says each refusal row has a fixture, which can mean one fixture per row. The test title says “unparseable / missing required”, which can be read as both subcases. A maintainer checking the matrix cell text can believe the listed subcases were fixtured.
- Limits: One fixture per row may satisfy the issue wording. Subcase coverage is the ambiguous part.

### W-C-10

- Proposition: F5 can treat the refusal suite as proof that WUI compile refuses D7 cases.
- Asserting source: issue Outcome “Negative fixtures prove WUI typed refusal parity with the oracle”; index drivers; `compile.ts`.
- Assessment: UNRESOLVED
- Basis: SOURCE
- Evidence: Index drivers name `compileSdl` only for `sdl-compile`. Other drivers are WUI `validateUiSceneIr`, Bloom preflight helpers, expansion-budget, static-action, digest, and optional-token helpers. `compileSdl` loads the oracle adapter, hashes, and emits a scene. It does not call the refusal helpers. Those helpers are exported from `packages/wesley-ui/src/index.ts`. No F3 page states that compile does not invoke them.
- Reasoning: An F5 consumer can depend on helper APIs and the suite, or can assume compile/lower already refuses. The second reading is the wrong dependency if compile remains unwired.
- Limits: Exporting helpers is not itself a compile-path change. Wiring is a source observation at this head.

## Findings

### W-F-1 — “D7 refusal row” has three readable scopes

- Related claims/contracts: W-C-1, W-C-2; issue #12 Acceptance; matrix Table 2.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: issue #12 Acceptance first checkbox; `docs/residuals-refusal-matrix.md` lines 49–66 at head; PR body Summary and Test plan.
- Impact: A merge-gate maintainer reads “each D7 refusal row” → chooses the four captioned rows, the Refuse rows, or every non-Deferred row → marks Acceptance met or unmet on a different set than the author checked.
- Severity: MODERATE. The wrong action is an incorrect Acceptance tick, which can feed undraft or merge. The PR and index do list admit rows, which reduces the chance if those pages are read.
- Prevalence: Available to every reader of the issue and matrix. Frequency of the wrong tick is UNKNOWN.
- Origin: EXPOSED. The issue and matrix wording pre-exist; this PR’s Acceptance claim relies on them.
- Intentionality: UNKNOWN
- Disclosure: UNDISCLOSED to the merge-gate maintainer as a scope definition. The PR body does state the broader admit-row claim.
- Disposition: INVESTIGATE
- Decision relevance: Bears on Acceptance item 1. A later phase must decide which row set the criterion requires.
- Next check: Compare the required row set in issue #12, the matrix caption, and the catalog coverage test.

### W-F-2 — Catalog, index, and suite use “fixture” for records the suite does not execute

- Related claims/contracts: W-C-3; issue #12 Approach; F5 dependency.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: `docs/oracle/refusal-fixtures.json`; `docs/oracle/dx-044-046-fixture-corpus.json`; `refusal-parity.test.ts` lines 57–82 and the inline cases that follow.
- Impact: An F5 consumer or maintainer treats the JSON catalog as T1-style executable fixtures → looks up inputs by id or assumes the suite is catalog-driven → depends on records that carry no inputs, while the actual inputs live only in the test file.
- Severity: MODERATE. Wrong dependency for F5; weaker evidence trail for the merge gate.
- Prevalence: The catalog is the named machine companion of the index. Every F5 reader of those files meets this shape.
- Origin: INTRODUCED
- Intentionality: UNKNOWN
- Disclosure: UNDISCLOSED. The index calls the JSON a machine companion and does not say the suite does not load fixture inputs from it.
- Disposition: INVESTIGATE
- Decision relevance: Bears on whether “has a fixture” is satisfied by named catalog rows plus inline tests, and on F5 consumption.
- Next check: Decide whether Acceptance requires executable fixture inputs or named expected outcomes.

### W-F-3 — Silent-degrade Acceptance can be read as a suite-wide guarantee

- Related claims/contracts: W-C-5; issue #12 Acceptance second checkbox.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: issue Acceptance; index line 18; catalog `silent-degrade-guard` notes; `refusal-parity.test.ts` lines 368–381.
- Impact: A maintainer reads “Successful degrade without refusal fails the suite” → treats the named guard and green CI as that guarantee → undrafts or merges without seeing that the check is one helper call with dropped node ids, and that compile does not run these helpers.
- Severity: MODERATE. The Acceptance item is decision-critical. The local test does fail if that helper admits the drop.
- Prevalence: The sentence appears on the issue, PR, index, `AGENTS.md`, and catalog.
- Origin: INTRODUCED
- Intentionality: UNKNOWN
- Disclosure: DISCLOSED as a claim; the narrower mechanism is visible only in the test body.
- Disposition: INVESTIGATE
- Decision relevance: Bears on Acceptance item 2.
- Next check: Determine whether the guard’s helper assertion is the intended meaning of the suite-failure criterion.

### W-F-4 — Expansion-budget documented row is labeled Refuse while the absent-budget case admits

- Related claims/contracts: W-C-6; matrix expansion-budget row; PR edge test-plan item.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: index Table 1 row `expansion-budget-documented`; catalog notes; `refusal-parity.test.ts` lines 257–262; matrix “What F3 should implement first”.
- Impact: A maintainer checks that each refusal fixture refuses with the matrixed code → reads `Refuse (documented)` → records a refusal that the suite does not produce for an absent budget. A careful reader of the notes can still recover “document the code; admit when absent”.
- Severity: MODERATE. The label can produce a wrong Acceptance tick. The notes and matrix text disclose the absent-budget rule.
- Prevalence: One catalog row and one index row. Every reader of Table 1 sees the Refuse label.
- Origin: INTRODUCED
- Intentionality: UNKNOWN
- Disclosure: Partially DISCLOSED by notes and the expansion-budget note; the outcome column still says Refuse.
- Disposition: INVESTIGATE
- Decision relevance: Bears on Acceptance item 1 for the expansion-budget row, and on the PR edge item.
- Next check: Compare the documented-code requirement with the Refuse label and the Admit assertion.

### W-F-5 — Presentation-theme test name claims a digest invariant the body does not apply

- Related claims/contracts: W-C-7; matrix presentation-only settings row; PR golden.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: `refusal-parity.test.ts` lines 314–324; index row `presentation-theme-digest`; PR test plan theme golden.
- Impact: A maintainer reads the test name or PR golden → marks “theme does not rewrite authored scene digest” as shown → accepts an Admit-row claim from a test that rehashes an unchanged scene object.
- Severity: MODERATE. Wrong Acceptance tick on a named golden. The body is short enough that a reader who opens it can see the missing theme application.
- Prevalence: One test. The PR plan names this golden explicitly.
- Origin: INTRODUCED
- Intentionality: UNKNOWN
- Disclosure: UNDISCLOSED in the name and PR plan; visible in the test body.
- Disposition: INVESTIGATE
- Decision relevance: The presentation row is an Admit row. It is in PR scope even if issue wording says “refusal row”.
- Next check: Decide whether hashing an unchanged scene is the intended evidence for this matrix row.

### W-F-6 — Static-action golden names three output modes; the test runs one

- Related claims/contracts: W-C-8; matrix static-action row; issue Contracts “Refusal evidence shapes per D4”.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: PR test plan static-action golden; matrix line 60; `refusal-parity.test.ts` lines 279–300; `evaluateStaticActionPreservation` lines 82–113.
- Impact: A maintainer marks the golden as written, including pipe and inspection, and `actions[]` / action ids in structural evidence. An F5 consumer looks for `ui-scene-receipt/1.actionIds` and finds helper `evidence.actionIds` instead. Wrong completeness judgment; possible wrong evidence-shape dependency.
- Severity: MODERATE for the merge-gate completeness reading. LOW-to-MODERATE for F5 evidence naming, because the helper evidence is still structural.
- Prevalence: One test versus a three-mode claim.
- Origin: INTRODUCED
- Intentionality: UNKNOWN
- Disclosure: The test name says “under static outputMode”. The PR plan names three modes.
- Disposition: INVESTIGATE
- Decision relevance: Static-action is one of the matrix caption’s four acceptance cases.
- Next check: Whether Acceptance requires pipe and inspection execution, and whether D4 receipt shape is required.

### W-F-7 — Production-path wording can be mapped onto more than one path

- Related claims/contracts: W-C-4; Acceptance item 3; issue safe intermediate state.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: PR body; index line 18; `AGENTS.md` lines 36–37; changed-file list; `packages/wesley-ui/src/index.ts` lines 8–19; `compile.ts`.
- Impact: A maintainer who equates new package exports or “Bijou oracle” parity with production Bijou behavior → concludes the production path changed, or that WUI compile now enforces D7 refusals. A maintainer who reads the file list → concludes Bijou authoring and the oracle-adapter happy path were not edited. Either reading is available from the same PR.
- Severity: MODERATE. The assignment asks whether a reader would wrongly conclude the Bijou production path changed. The file list is strong counter-evidence for a source edit to Bijou or the adapter. The wording still permits the wrong conclusion.
- Prevalence: The unchanged-path sentence is repeated on the PR, index, and `AGENTS.md`.
- Origin: INTRODUCED
- Intentionality: UNKNOWN
- Disclosure: DISCLOSED as a reassurance. The path is not defined.
- Disposition: INVESTIGATE
- Decision relevance: Bears on Acceptance item 3 and on the wrong-conclusion question.
- Next check: Define the production path under review, then compare it with the diff and with `compileSdl` imports.

### W-F-8 — Author checkmarks and green CI can be taken as merge evidence

- Related claims/contracts: W-C-1; merge-gate action.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: GREEN comment checked Acceptance list; `test` SUCCESS; PR still draft; PR test-plan boxes unchecked; issue boxes unchecked; author note that the coordinator owns review and merge; Footprint conflict with #29.
- Impact: A merge-gate maintainer treats checked author boxes plus green CI as Acceptance → undrafts or merges a draft whose public test plan is still open and whose Acceptance reading is ambiguous. The draft flag and coordinator note point the other way if they are read.
- Severity: MODERATE. Wrong undraft or merge is the named audience action. Repository practice keeps feature PRs draft until review. This finding is about the signals a fresh maintainer sees, not about whether merge is authorized.
- Prevalence: One PR. The GREEN comment is on the PR a maintainer would open.
- Origin: INTRODUCED
- Intentionality: UNKNOWN. The same comment says the PR stays draft.
- Disclosure: Mixed. Checked boxes assert completion. Draft state and the coordinator sentence remain visible.
- Disposition: INVESTIGATE
- Decision relevance: Directly bears on wrongful undraft or merge.
- Next check: Separate author-reported gates from independently readable Acceptance evidence.

### W-F-9 — Malformed-declarations test title covers subcases the body does not run

- Related claims/contracts: W-C-9; matrix malformed-declarations row.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: matrix line 53; index fixture `malformed-sdl-missing-bijouI18n`; `refusal-parity.test.ts` lines 85–102; `invalid-sdl.test.ts` lines 33–50.
- Impact: A maintainer checking the matrix cell → reads the test title as unparseable SDL plus missing directive args → counts the row as fully fixtured. If one fixture per row is enough, the title still overstates the input.
- Severity: LOW if Acceptance requires one fixture per row. MODERATE if the matrix cell’s listed cases are required. Severity stays UNKNOWN until the row-coverage rule is fixed; recorded as MODERATE for the title’s overstatement.
- Prevalence: One fixture for that row.
- Origin: INTRODUCED
- Intentionality: UNKNOWN
- Disclosure: The fixture id names the missing-`bijouI18n` case. The test title adds “unparseable”.
- Disposition: INVESTIGATE
- Decision relevance: Bears on Acceptance item 1 for the first matrix row.
- Next check: Whether one fixture per row is the required unit.

### W-F-10 — F5 cannot tell from the docs that compile does not call the refusal helpers

- Related claims/contracts: W-C-10; issue DoD “F5 may depend on it”.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: index Drivers table; `compile.ts` lines 7–36; `index.ts` refusal exports; absence of an F3 statement that compile is unwired.
- Impact: An F5 consumer depends on the refusal suite as compile/lower refusal → assumes `compileSdl` or `wui-compile` refuses D7 scenes → builds on helper behavior that the compile path does not invoke at this head.
- Severity: MODERATE. Wrong consumer dependency. The drivers table does name the helper entry points, which a careful consumer can follow.
- Prevalence: Any F5 reader who starts from issue Outcome “WUI typed refusal parity” rather than the drivers table.
- Origin: INTRODUCED
- Intentionality: UNKNOWN
- Disclosure: UNDISCLOSED as an explicit non-wiring statement. Drivers name the functions that run.
- Disposition: FOLLOW_UP
- Decision relevance: Does not by itself decide merge, but it is the F5 audience’s main “do I need to change anything?” question.
- Next check: Whether F5 is expected to call the exported helpers or the compile path.

### W-F-11 — README and compile-profile how-to do not mention the refusal suite

- Related claims/contracts: W-C-10; operator discovery.
- Status: CONFIRMED
- Basis: SOURCE
- Evidence: `README.md` project status and document map; `docs/compile-profile.md`; `packages/wesley-ui/README.md`; `AGENTS.md` line 36.
- Impact: A reader who starts at README or the compile how-to → does not learn that F3 landed or how to interpret the suite → may treat F1 compile success as the current validation surface. `AGENTS.md` does point at the suite.
- Severity: LOW. Discovery gap. The merge-gate audience is expected to read the PR and `AGENTS.md`.
- Prevalence: Front-door docs unchanged by this PR.
- Origin: INTRODUCED as an omission relative to the new suite.
- Intentionality: UNKNOWN
- Disclosure: The suite is disclosed in `AGENTS.md`, the index, and the PR.
- Disposition: FOLLOW_UP
- Decision relevance: Does not prevent a maintainer who reads the PR from finding the suite.
- Next check: Whether F5 consumers are expected to start from README.

## What is followable without strain

A maintainer can tell that this is draft PR #28 for issue #12, that CI `test` passed on the sealed head, that the change adds a refusal module, a suite, a fixture index, and a catalog, and that the matrix remains the named source of outcomes. They can tell how to run the suite from `AGENTS.md` and the PR test plan: `npm test` with `BIJOU_ROOT` set. They can tell that the second-endpoint column stays Deferred. They can tell from the file list which paths this PR edits.

A consumer can tell the suite path, the catalog path, and the matrix path. They can tell the expected outcome names: Refuse, Admit with residual, Admit.

That is not enough to answer “is Acceptance met?” without resolving the ambiguities above.

## Limits

- No tests, typecheck, or corpus verify were run in this phase. Author-reported 36 passes, typecheck, and corpus verify remain REPORTED. CI SUCCESS is a retrieved check result, not a local execution.
- Behavior of mutants, catalog drift, and whether a successful degrade actually fails the suite were not probed.
- Holmes and Moriarty papers were not read.
- Live PR comments are part of what a GitHub reader sees. They were not in the snapshot JSON body.
- `dist/` exists in the worktree and is gitignored; it was not treated as reviewed source.
- Bijou checkout at `~/git/bijou` was observed at `21ec943e107cbbbc3aa574309aee210e9758050d`. Bijou production sources were not audited beyond the claim that this PR does not include them.
- This deposition does not decide READY, CHANGES_REQUIRED, INVESTIGATION_REQUIRED, or BLOCKED.
- Findings here are reader-impact records. They are not a Repair Menu.

## Freeze

This first deposition is frozen as returned. Later recall must preserve it unchanged and record corrections as errata.

No case decision is issued.
