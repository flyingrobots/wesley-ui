# Watson first deposition

Case: `wesley-ui-pr-29-r1-2026-12-12`  
Role: Watson, first deposition only (not recall)  
Phase: `initial_inquiry`  
Voice: plain  
Timestamp: 2026-12-11T23:20:00-08:00  
Subject: `~/git/wesley-ui-11` @ `c743c6c30c6e18189b246e60e002ac2c98d67a68`  
Tree: `9ba898546bc9894674591e6c8dc3ac4660e92233`  
Base / merge-base: `c1b371a9b0546a36146d0c006b423fc1d2cf5875`  
Branch observed: `feature/11-dual-compile-parity`  
Working tree: clean (`git status --porcelain` empty)  
Author overlap: none. I did not author this PR.  
Prior exposure to this PR: NONE.  
This is a simulated reader assessment, not a usability study.

I ran no probes. I prescribed no repairs. This deposition is frozen on return.

## Declarations

Read:

- Packet `packets/watson.md` (shared rules, records, Watson brief, case header).
- Primary reader surfaces at the sealed head: `docs/dual-compile-parity.md`, `AGENTS.md`, `README.md`, `packages/wesley-ui/README.md`, `docs/compile-profile.md`.
- Commands and operator surfaces those pages point at or that CI uses: `package.json`, `.github/workflows/test.yml`, `docs/oracle/dx-044-046-fixture-corpus.md`, `docs/oracle/dx-044-046-fixture-corpus.json`, `docs/inventory/ui-scene-ir-1-and-bijou-block-1.md` (digest tables and Table 7), `packages/wesley-ui/profile/wui-compile-profile.json`, `packages/wesley-ui/src/oracle-adapter/README.md`, `packages/wesley-ui/schemas/wui.verify.parity.v1.json`, `GLOSSARY.md`, `docs/adr/ADR-wesley-ui-evidence-and-conformance.md`, `docs/decisions/2026-12-12-package-topology.md` (opening and topology claim).
- Shipped command implementation, as a reader checking whether the docs match the named commands: `packages/wesley-ui/src/cli.ts`, `parity.ts`, `parity.test.ts`, `compile.ts`, `paths.ts`, `verify-corpus.ts`, `profile.ts`, `hash.ts`, `emit-scene.ts`, `index.ts`, `oracle-adapter/index.ts`, `oracle-adapter/compile-child.ts`, `cli.test.ts`, `compile-corpus.test.ts`, `no-runtime-import.test.ts`.
- Diff of those docs and commands versus the sealed base, to see what a maintainer would meet as new text.
- Issue `flyingrobots/wesley-ui#11` body, used only as evidence of the intended acceptance bar.

Not used as authority: PR body.

Ran: identity commands only (`git rev-parse`, `git status`, `git log`, `git diff`, `git hash-object`, `shasum`, `gh issue view 11`). No `npm test`, no `verify:parity`, no compile, no CI replay.

Could not inspect: live command stdout/stderr, GitHub Actions logs, a local `.oracle/bijou` tree (absent in this worktree), sibling investigator papers (not opened).

Already knew, outside this PR: workspace notes describe wesley-ui as the compile edge, F1/`BIJOU_ROOT`/T1 pin `21ec943e107cbbbc3aa574309aee210e9758050d`, and issue #11 as the dual-compile frontier. That background is not prior review of PR #29.

Bijou checkout observed at `~/git/bijou` HEAD `21ec943e107cbbbc3aa574309aee210e9758050d`, matching the documented T1 pin. That observation is environment identity, not a gate run.

## Audience

Intended readers named by the case, plus the consumer split the role brief asks for where decisions differ:

1. Taskalisk merge-gate coordinator
2. wesley-ui maintainers
3. Operators running `verify:parity` / CI
4. Package / IR consumers, including readers who need to know whether Bijou production authoring changes

I read as someone meeting the dual-compile parity gate docs and commands for the first time.

## Available material

The shipped how-to is `docs/dual-compile-parity.md`. Root `README.md` and `packages/wesley-ui/README.md` point at that page and at `npm run verify:parity`. `AGENTS.md` lists the same command under Validation. `docs/compile-profile.md` still owns F1 compile and corpus verify, and now points at F2. CI adds a `Dual-compile parity` step. There is no CHANGELOG file in the tree.

Material identities (blob SHA-1, bytes, SHA-256):

| Path | Blob | Bytes | SHA-256 |
| --- | --- | --- | --- |
| `docs/dual-compile-parity.md` | `7eb24ead08f002c70dd17e3edf8b2a17af9e713d` | 4677 | `043f4ee5fe56fbb5a37031f5a78d3568af2a8a4bab2b0efdcd57cf9b49f9fc8a` |
| `AGENTS.md` | `4c10a0bd7edb761eb98f69fd41fdd1c5488b74a0` | 2724 | `9770abb9a2ab6151f5c513c9052b7c922630661ccf079d418abdeaf1ba3baef6` |
| `README.md` | `75c26552e1589d662c7b86a6250ceb5d514cf0c8` | 3856 | `4b179ba8337cf605ba5f7539639fc4719e3c25fe7b2e1b34112a4580e617f859` |
| `packages/wesley-ui/README.md` | `4f63625812e6e8056045c645390a216a7039a4c4` | 431 | `ad20c963083e58fa94237659d411dc6ff9a963d419816fd0643c55f749d76305` |
| `docs/compile-profile.md` | `f07ba8b71a7a56a84e74ad1e8b4cb0a3f0c057f4` | 5999 | `8d6c5c8012d616c05a2694d50b5ffc5bc5494314cf46cebc2095657f215fb8b6` |
| `package.json` | `eb936ffcd73a08d9fecb844bf2cb0da18e21a134` | 723 | `895756627d5043bca55d14d256938769d68191d5a68af9f8bb45033b0c19271f` |
| `.github/workflows/test.yml` | `23c3cc936bb97390de4928bc3378d4eb2720f1b6` | 1017 | `0bbc1f60e95be2d3effb76cb19a3789b45a98fcfeb4e48aefb2008178a04e0f9` |
| `docs/oracle/dx-044-046-fixture-corpus.md` | `bdb4b44d43ea2ddbb1908c6d68b483d679431624` | 14842 | `93db003b35ff01437c12176d6b5116f03070c5c2e2497a69ba67c4de0626da17` |
| `docs/inventory/ui-scene-ir-1-and-bijou-block-1.md` | `0242ec0763ee87b376549e7c9807185cc8150061` | 22745 | `1dbe15536f991401871ad5175c10be9c1cd8a37c51bba216ac26b07e4fec2215` |
| `packages/wesley-ui/profile/wui-compile-profile.json` | `a8c00591b83a5298cc626edc0bb02f30b27d183e` | 2403 | `1461539914f362d6ce52b8d197e7a2e85b76054d192f3f82d5dad5e9310cbd2d` |
| `packages/wesley-ui/src/oracle-adapter/README.md` | `b19d662516a1a26fa767665546ab7fb5b8d1582c` | 990 | `1b1ec720063944c62d4ae969e2b6c82c57a4c654e23e792d108b86e2e03dbe41` |

Citations below use `repo:path#Lstart-Lend@c743c6c30c6e18189b246e60e002ac2c98d67a68`.

Issue #11 Acceptance, as intended bar only:

- CI or documented sealed/local command fails on digest mismatch
- Comparator rules cite R1/T1
- No fixture regeneration in the fix path for a mismatch
- Risks text: false green via wrapping Bijou is forbidden; the gate must invoke the WUI path distinctly

Case acceptance also records: gate invokes WUI path distinctly; Bijou production authoring unchanged.

## Per-perspective answers

### Taskalisk merge-gate coordinator

Do I need to change anything? For a green tree, no product or Bijou authoring change is asked of me. I am asked to treat `npm run verify:parity` as the F2 gate, and CI now runs that command after corpus verify.

Can I tell from this? I can tell which command is the documented gate, that it must fail closed on mismatch, that comparator rules cite R1 and T1, and that fixture regeneration is not the mismatch fix. I can also tell that Bijou stays production authoring until F5.

I cannot fully tell, from the shipped text alone, whether a green `verify:parity` means two independent compilers, or two lower/hash paths that still share Bijou parse. The how-to does disclose the shared parse. Leftover “until F2” / `replacedBy` #11 wording still points the other way. I also cannot tell whether a later Bijou checkout with matching SDL bytes is an acceptable merge-gate input, because CI pins the exact commit and the how-to allows later.

I would not treat `npm test` as a substitute without reading further: `AGENTS.md` still lists `npm test` for F1, and the parity suite lives in Vitest, but the named F2 command is `verify:parity`.

### wesley-ui maintainers

Do I need to change anything? After this lands, I need to keep the gate runnable against a Bijou oracle checkout, and I must not regenerate T1 fixtures or paste new hashes into the freeze to make a mismatch green. I am not asked to switch Bijou authoring, retire the parser, or add F3 negatives.

Can I tell from this? I can follow the happy path. I can tell the two path ids, the digest alphabet, and the forbidden golden edits.

I cannot tell the allowed mismatch repair. “Keep the failure, review the drift” does not say whether I fix `emitUiScene`, WUI hashes, the oracle adapter, the Bijou pin, or `declaredDigests` in `packages/wesley-ui/profile/wui-compile-profile.json`. The prohibition names T1 goldens and the freeze. Profile-declared output hashes are documented as a different store from the T1 freeze. A maintainer who wants the gate green could reasonably wonder whether updating those declared hashes is allowed.

I also cannot tell whether F2 was supposed to remove `oracle-adapter`. `docs/compile-profile.md` Table 2 still says the adapter is temporary “until F2”. The profile JSON still has `"replacedBy": "flyingrobots/wesley-ui#11"`. Other F2 text says parse replacement is deferred.

### Operators running verify:parity / CI

Do I need to change anything? Locally I need a Bijou checkout and `BIJOU_ROOT` (or, from the command code, a populated `.oracle/bijou`). In CI I do not set this by hand: the workflow checks out the pin and sets `BIJOU_ROOT`.

Can I tell from this? The CI path is readable: checkout wesley-ui, checkout Bijou at `21ec943e107cbbbc3aa574309aee210e9758050d` into `.oracle/bijou`, `npm ci`, typecheck, `npm test`, `npm run verify:corpus`, `npm run verify:parity`, with `BIJOU_ROOT` set to that checkout.

The local path is only partly specified. Listing 1 says to export `BIJOU_ROOT` to a checkout at the T1 pin, “or later, so long as frozen SDL bytes still match”, then `npm install` and `npm run verify:parity`. It does not say how to obtain or check out that Bijou tree. It does not say whether the gate checks the commit. It does not mention `--bijou-root`. `AGENTS.md` mentions `.oracle/bijou` for `npm test`; the parity how-to mentions `.oracle/bijou` as the CI location.

If the command fails, I can tell not to regenerate fixtures. I cannot tell the next operator action beyond leaving the failure in place and reviewing drift.

### Package / IR consumers, and Bijou production authoring

Do I need to change anything? The package README says this package does not paint, remains private in tree (`"private": true`), and that Bijou remains production authoring until F5. Runtime apps are told they consume IR bytes and do not link the compiler. I would not change Bijou authoring because of this gate.

Can I tell from this? Yes for the non-switch: README, package README, how-to, and `AGENTS.md` all say Bijou remains production authoring until F5 / flyingrobots/bijou#531, and that the gate does not switch that entry.

A consumer who only reads `docs/compile-profile.md` Table 1 could think declared digests “match Bijou `hashUiSceneValue` at the T1 pin”, while the following sentence says `hashUiSceneValue` here is WUI’s own hasher. That is readable if both sentences are taken together. It is easy to miss if only the table caption is read.

## Cited observations

W-O-1. The F2 how-to names the command, fail-closed mismatch, and no fixture regeneration.  
`repo:docs/dual-compile-parity.md#L16-L18@c743c6c30c6e18189b246e60e002ac2c98d67a68`  
“`npm run verify:parity` runs the Bijou oracle path and the WUI path on each live T1 fixture, then compares declared digests under the R1 inventory alphabet. A mismatch exits non-zero. The gate never regenerates fixtures or goldens.”

W-O-2. Root README points readers at that how-to and the same command.  
`repo:README.md#L42-L42@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-3. Package README names `npm run verify:parity` and links both how-tos.  
`repo:packages/wesley-ui/README.md#L5-L7@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-4. `AGENTS.md` tells maintainers and agents to run `verify:parity`, fail closed, skip fixture regeneration, and cites R1 and T1.  
`repo:AGENTS.md#L35-L38@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-5. `package.json` defines `verify:parity` as `node --import tsx packages/wesley-ui/src/cli.ts --verify-parity`.  
`repo:package.json#L14-L14@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-6. CI checks Bijou out at the exact T1 pin into `.oracle/bijou` and runs `npm run verify:parity` with `BIJOU_ROOT` set to that path.  
`repo:.github/workflows/test.yml#L14-L19@c743c6c30c6e18189b246e60e002ac2c98d67a68`  
`repo:.github/workflows/test.yml#L37-L40@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-7. Local prerequisites allow the pin “or later, so long as frozen SDL bytes still match”, and mention CI’s `.oracle/bijou`.  
`repo:docs/dual-compile-parity.md#L33-L38@c743c6c30c6e18189b246e60e002ac2c98d67a68`  
The same “or later” wording is on the F1 page.  
`repo:docs/compile-profile.md#L34-L35@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-8. Listing 1 requires `BIJOU_ROOT` to be set and runs `npm install`. It does not show clone, fetch, or `git checkout` of the pin.  
`repo:docs/dual-compile-parity.md#L36-L41@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-9. Listing 2 is `npm run verify:parity`. The caption says exit 0 only when oracle and WUI agree on every live fixture. Table 2 also requires agreement with profile-declared digests.  
`repo:docs/dual-compile-parity.md#L44-L49@c743c6c30c6e18189b246e60e002ac2c98d67a68`  
`repo:docs/dual-compile-parity.md#L70-L76@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-10. Human output is `npm run wui-compile -- --verify-parity --human`. JSON uses schema `wui.verify.parity/1.0.0` and names `oraclePath: "bijou-oracle"` and `wuiPath: "wui"`.  
`repo:docs/dual-compile-parity.md#L51-L51@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-11. The two-path table distinguishes `bijou-oracle` (`compileGraphqlBijouBlock` → `lowerBijouBlockToUiScene` → `bijou.hashUiSceneValue`) from `wui` (`emitUiScene` → `wui.hashUiSceneValue`), and states that SDL → `bijou-block/1` still goes through the temporary oracle-adapter.  
`repo:docs/dual-compile-parity.md#L54-L64@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-12. The how-to says false green via wrapping Bijou only is forbidden, and that a gate printing Bijou digests twice would fail path-id assertions.  
`repo:docs/dual-compile-parity.md#L55-L62@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-13. `AGENTS.md` says F2 adds a distinct WUI emit/hash path and oracle lower/hash path, while `oracle-adapter` still loads `compileGraphqlBijouBlock` for SDL → `bijou-block/1`. Wesley parse replacement awaits a Wesley UI profile CLI.  
`repo:AGENTS.md#L38-L38@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-14. `docs/compile-profile.md` Table 2 still describes `oracle-adapter/` as temporary SDL → `bijou-block/1` “until F2”.  
`repo:docs/compile-profile.md#L93-L93@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-15. The same F1 page, later, says F2 adds dual-compile parity and that full Wesley parse replacement remains deferred.  
`repo:docs/compile-profile.md#L99-L99@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-16. Profile JSON still records `"replacedBy": "flyingrobots/wesley-ui#11"` while `"uses"` says F2 adds parity and defers Wesley parse replacement.  
`repo:packages/wesley-ui/profile/wui-compile-profile.json#L21-L24@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-17. Oracle-adapter README says the child also runs Bijou `lowerBijouBlockToUiScene` and `hashUiSceneValue` so the gate can compare `bijou-oracle` digests to the WUI `emitUiScene` path, and that parse replacement remains deferred.  
`repo:packages/wesley-ui/src/oracle-adapter/README.md#L5-L5@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-18. Comparator rules cite R1 inventory and T1 corpus pages, require byte-equal `sourceHash`, `artifactHash`, and `sceneHash` across oracle, WUI, and profile declared values, and keep the SDL-byte pin as unprefixed hex.  
`repo:docs/dual-compile-parity.md#L66-L78@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-19. Inventory Table 7 now says F2 closed the byte-identity question for those three digests and points at the how-to. Soft/versioned comparator is deferred.  
`repo:docs/inventory/ui-scene-ir-1-and-bijou-block-1.md#L217-L217@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-20. Mismatch policy: keep the failure, review the drift, do not regenerate T1 goldens or paste new hashes into the freeze. A reviewed freeze bump is a new T1 revision, not a fix-path edit inside this gate.  
`repo:docs/dual-compile-parity.md#L81-L83@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-21. T1 freeze law is stricter in one place: do not edit `navigation-list.graphql`, do not paste new hashes into this freeze, and do not copy compiler output into wesley-ui to make F2 green.  
`repo:docs/oracle/dx-044-046-fixture-corpus.md#L196-L198@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-22. F1 docs say declared output digests live in the profile JSON, not in the T1 freeze. T1 pins input SDL bytes.  
`repo:docs/compile-profile.md#L71-L72@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-23. F1 corpus verify text says: do not regenerate T1 goldens; if WUI disagrees with the Bijou oracle, keep the mismatch and review it (F2).  
`repo:docs/compile-profile.md#L67-L67@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-24. Whitespace/comment-only SDL edits are described as changing the SDL-byte pin while `artifactHash` / `sceneHash` must stay stable. The suite includes that edge without writing fixtures.  
`repo:docs/dual-compile-parity.md#L79-L79@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-25. T1 live input is Bijou `examples/docs/fixtures/graphql/navigation-list.graphql`. Dual-compile must read that path, not a regenerated copy. DX-044/045 named SDL is not on disk.  
`repo:docs/oracle/dx-044-046-fixture-corpus.md#L84-L103@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-26. Bijou remains production authoring until F5. The gate does not paint and does not switch Bijou’s authoring entry.  
`repo:docs/dual-compile-parity.md#L19-L19@c743c6c30c6e18189b246e60e002ac2c98d67a68`  
`repo:README.md#L22-L22@c743c6c30c6e18189b246e60e002ac2c98d67a68`  
`repo:AGENTS.md#L39-L39@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-27. The gate does not Bloom, does not retire Bijou production authoring, does not add F3 negatives, and does not invent a new receipt envelope.  
`repo:docs/dual-compile-parity.md#L85-L87@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-28. `AGENTS.md` still tells F1 runners to set `BIJOU_ROOT` to a Bijou checkout at the T1 pin “(or `.oracle/bijou`)”.  
`repo:AGENTS.md#L31-L32@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-29. CLI help text, from source, includes `wui-compile --verify-parity [--bijou-root PATH]`. The how-to does not mention `--bijou-root`.  
`repo:packages/wesley-ui/src/cli.ts#L141-L156@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-30. `resolveBijouRoot` accepts `--bijou-root`, then `BIJOU_ROOT`, then `.oracle/bijou` if `navigation-list.graphql` exists there. The parity how-to Listing 1 documents only the env var.  
`repo:packages/wesley-ui/src/paths.ts#L19-L29@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-31. Source inspection, not execution: `compileSdl` still calls `compileSdlViaOracle`, then WUI-hashes the artifact, then `emitUiScene` and `hashUiSceneValue` from `hash.ts`.  
`repo:packages/wesley-ui/src/compile.ts#L19-L26@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-32. Source inspection, not execution: the oracle child loads Bijou `compileGraphqlBijouBlock`, `lowerBijouBlockToUiScene`, and Bijou `hashUiSceneValue`, and labels the result `bijou-oracle`.  
`repo:packages/wesley-ui/src/oracle-adapter/compile-child.ts#L66-L122@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-33. Source inspection, not execution: `verifyDualCompileParity` walks T1 `fixtures[]`, checks the SDL-byte pin unless an in-memory override is supplied, runs the oracle compile, runs `compileSdl` for the WUI path, and compares digests. It does not write fixtures.  
`repo:packages/wesley-ui/src/parity.ts#L99-L191@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-34. Source inspection, not execution: comparison requires path ids `bijou-oracle` and `wui`, lowerer `lowerBijouBlockToUiScene`, emitter `emitUiScene`, hashers `bijou.hashUiSceneValue` and `wui.hashUiSceneValue`, then byte equality of the three digests against each other and against profile declared values.  
`repo:packages/wesley-ui/src/parity.ts#L55-L92@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-35. Source inspection, not execution: the gate does not compare `BIJOU_ROOT` to git commit `21ec943e107cbbbc3aa574309aee210e9758050d`. It checks fixture bytes against the T1 pin when not using an override.  
`repo:packages/wesley-ui/src/parity.ts#L125-L143@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-36. The mismatch unit test constructs unequal scene hashes and asserts failure without fixture rewrite. That is source of the suite, not a run in this deposition.  
`repo:packages/wesley-ui/src/parity.test.ts#L66-L101@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-37. Profile declared digests for the live fixture are listed on the F1 page. Table 1 caption says they match Bijou `hashUiSceneValue` at the T1 pin. The next sentence says `hashUiSceneValue` here is WUI’s own hasher.  
`repo:docs/compile-profile.md#L71-L82@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-38. No CHANGELOG file is present. Issue #11 docs note asks for gate docs and changelog. A coordinator looking for a changelog of shipped gate behavior finds none in tree.

W-O-39. Issue #11 Acceptance asks for a CI or documented sealed/local command that fails on digest mismatch. Shipped docs name `npm run verify:parity`. This repository’s docs do not name a sealed command.

W-O-40. `no-runtime-import.test.ts` still titles a case “oracle-adapter is named as a temporary F2 replacement”. The assertions only require the adapter README to mention `#11` and `F2`.  
`repo:packages/wesley-ui/src/no-runtime-import.test.ts#L66-L71@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-41. README status still says the repository holds the architecture baseline and the F1 compile profile. The F2 sentence is a later pointer, not a status rewrite.  
`repo:README.md#L20-L22@c743c6c30c6e18189b246e60e002ac2c98d67a68`

W-O-42. T1 page says the pin is SDL-byte SHA-256, distinct from VISOR `hashUiSceneValue(sourceText)` and from artifact `sourceHash`. The F2 comparator table repeats that warning.  
`repo:docs/dual-compile-parity.md#L76-L76@c743c6c30c6e18189b246e60e002ac2c98d67a68`

## Claims

W-C-1. A first-time operator can tell which command to run for the gate.  
Assessment: SUPPORTED. Basis: SOURCE. Evidence: W-O-1, W-O-2, W-O-3, W-O-4, W-O-5, W-O-9.  
Limits: this is about the named command, not about observed exit status.

W-C-2. A first-time CI operator can tell how CI obtains the Bijou oracle and runs the gate.  
Assessment: SUPPORTED. Basis: SOURCE. Evidence: W-O-6.  
Limits: workflow file only; CI was not executed here.

W-C-3. A first-time local operator can tell how to obtain the Bijou pin checkout.  
Assessment: REFUTED. Basis: SOURCE. Evidence: W-O-7, W-O-8.  
The docs name the pin and `BIJOU_ROOT`. They do not give the local checkout steps.

W-C-4. The shipped docs present WUI and Bijou as distinct path ids, with distinct lower/emit and hash owners.  
Assessment: SUPPORTED. Basis: SOURCE. Evidence: W-O-11, W-O-12, W-O-13.

W-C-5. The shipped docs also make clear that the WUI path is not a distinct SDL parse.  
Assessment: SUPPORTED on the F2 how-to and `AGENTS.md`. CONTESTED against leftover F1/profile wording. Basis: SOURCE. Evidence: W-O-11, W-O-13, W-O-14, W-O-15, W-O-16, W-O-40.

W-C-6. A maintainer can tell that fixture regeneration and freeze-hash paste are forbidden on mismatch.  
Assessment: SUPPORTED. Basis: SOURCE. Evidence: W-O-1, W-O-20, W-O-21, W-O-23.

W-C-7. A maintainer can tell the allowed mismatch fix path.  
Assessment: UNRESOLVED. Basis: SOURCE. Evidence: W-O-20, W-O-21, W-O-22.  
Forbidden golden edits are named. The repair that is allowed after review is not named. Profile declared-hash edits are not explicitly included or excluded.

W-C-8. Comparator documentation cites R1 and T1.  
Assessment: SUPPORTED. Basis: SOURCE. Evidence: W-O-4, W-O-18, W-O-19.

W-C-9. A consumer can tell that Bijou production authoring is unchanged by this gate.  
Assessment: SUPPORTED. Basis: SOURCE. Evidence: W-O-26, W-O-27.

W-C-10. Local docs and CI agree on which Bijou revision is required.  
Assessment: CONTESTED. Basis: SOURCE. Evidence: W-O-6, W-O-7, W-O-35.  
CI pins one commit. Local docs allow a later checkout if SDL bytes match. The gate, from source, checks SDL bytes, not the commit id.

W-C-11. Happy-path runner action is knowable from shipped docs and commands.  
Assessment: SUPPORTED. Basis: SOURCE. Evidence: W-O-1 through W-O-6, W-O-9, W-O-10.

W-C-12. Failure-path runner or maintainer action is fully knowable from shipped docs.  
Assessment: REFUTED. Basis: SOURCE. Evidence: W-O-20, W-O-22, W-C-7.

## Findings

These are reader findings. They are not an Agency decision.

### W-F-1. Distinct WUI vs Bijou paths are named, and leftover “until F2” wording still conflicts

Status: CONFIRMED as a documentation conflict.  
Basis: SOURCE.  
Evidence: W-O-11, W-O-13, W-O-14, W-O-15, W-O-16, W-O-17, W-O-31, W-O-32, W-O-40.  
Related claims: W-C-4, W-C-5.  
Impact: a maintainer or coordinator reading Table 2 of `docs/compile-profile.md` or `replacedBy: flyingrobots/wesley-ui#11` may treat F2 as the adapter replacement, then either look for a Wesley parse that the how-to says is deferred, or treat remaining Bijou parse as unfinished F2. A coordinator judging “WUI path distinctly” may also read “WUI path” as independent parse, which the how-to does not claim.  
Severity: MODERATE. The F2 how-to itself discloses shared parse and distinct emit/hash. The leftover lines can still send a reader to the wrong model of what shipped.  
Prevalence: present on current shipped pages; not measured by use.  
Origin: INTRODUCED / EXPOSED. Table 2 “until F2” and `replacedBy` #11 remain after F2 text was added.  
Intentionality: UNKNOWN.  
Disclosure: DISCLOSED on `docs/dual-compile-parity.md` and `AGENTS.md` for readers who start there; UNDISCLOSED as a single consistent story if the reader starts at compile-profile Table 2 or the profile JSON.  
Disposition: INVESTIGATE for whether this causes a wrong merge or maintenance action.  
Decision relevance: bears on the distinct-WUI-path bar and on whether a reader can tell what shipped.  
Next check: compare the leftover lines against the intended F2 meaning of “distinct path”.

### W-F-2. Mismatch fix path is incomplete beyond the regeneration ban

Status: CONFIRMED as missing operator/maintainer guidance.  
Basis: SOURCE.  
Evidence: W-O-20, W-O-21, W-O-22, W-O-23, W-O-34.  
Related claims: W-C-6, W-C-7, W-C-12.  
Impact: on digest mismatch, a maintainer is told to keep the failure and review drift, and not to regenerate T1 goldens or paste hashes into the freeze. The same reader is not told whether to repair WUI emit/hash, leave the red gate until a reviewed freeze bump, or edit profile `declaredDigests`. Because the comparator also requires agreement with those declared hashes, a profile-hash edit is a plausible wrong action if the intent was to forbid any hash rewrite that greens the gate. T1 text also forbids copying compiler output into wesley-ui to make F2 green, which is broader than the how-to’s freeze wording and still does not name the allowed repair.  
Severity: MODERATE. The forbidden regeneration path is clear. The allowed recovery path is not.  
Prevalence: applies whenever the gate fails; not observed in this deposition.  
Origin: INTRODUCED with the F2 how-to.  
Intentionality: UNKNOWN.  
Disclosure: the ban is DISCLOSED; the allowed fix path is UNDISCLOSED.  
Disposition: INVESTIGATE.  
Decision relevance: acceptance requires no fixture regeneration in the mismatch fix path. Readers can see that ban. They cannot see the rest of the fix path.  
Next check: whether a profile declared-hash change is inside or outside the intended fix path.

### W-F-3. BIJOU_ROOT pin rules differ between CI and local docs

Status: CONFIRMED as consequential ambiguity.  
Basis: SOURCE.  
Evidence: W-O-6, W-O-7, W-O-8, W-O-28, W-O-30, W-O-35.  
Related claims: W-C-2, W-C-3, W-C-10.  
Impact: a local operator may point `BIJOU_ROOT` at a later Bijou checkout because SDL bytes still match. CI uses the exact pin. Later compiler, lowerer, or hasher modules could differ while SDL bytes stay equal. The operator is not told to verify the commit, and the local how-to does not show how to obtain the pin. A wrong checkout can produce a local result that CI would not reproduce, or a mismatch whose cause is the oracle revision rather than WUI drift.  
Severity: MODERATE.  
Prevalence: local runs; CI is pinned.  
Origin: EXPOSED. The “or later” sentence is shared with F1 and reused on the F2 page.  
Intentionality: UNKNOWN.  
Disclosure: the pin and the “or later” clause are DISCLOSED; commit verification and local checkout steps are UNDISCLOSED.  
Disposition: INVESTIGATE.  
Decision relevance: operators need to know which Bijou tree is the oracle.  
Next check: whether later-with-matching-SDL is intended for F2, given that the oracle path loads Bijou modules from that tree.

### W-F-4. Fixture regeneration is forbidden; fixture location and non-write behavior are otherwise readable

Status: CONFIRMED as mostly followable, with the remaining gap recorded in W-F-2.  
Basis: SOURCE.  
Evidence: W-O-1, W-O-20, W-O-21, W-O-24, W-O-25, W-O-33.  
Related claims: W-C-6.  
Impact: a reader can tell that live SDL stays in the Bijou tree, that T1 goldens must not be regenerated, and that the whitespace edge is described as not writing fixtures. The remaining wrong action is regenerating or rewriting hashes after a mismatch, which the docs forbid, or editing a hash store the docs do not clearly classify.  
Severity: LOW for the regeneration ban itself; the residual hash-store question stays with W-F-2.  
Prevalence: mismatch and fixture-maintenance moments.  
Origin: INTRODUCED / EXPOSED.  
Intentionality: UNKNOWN.  
Disclosure: DISCLOSED for T1 fixtures and freeze hashes.  
Disposition: FOLLOW_UP, except as W-F-2 remains open.  
Decision relevance: supports the “no fixture regeneration” bar at the documentation level.  
Next check: none required for the ban wording itself.

### W-F-5. Listing 2 caption is narrower than the comparator

Status: CONFIRMED as a caption mismatch.  
Basis: SOURCE.  
Evidence: W-O-9, W-O-18, W-O-34.  
Impact: an operator who reads only the Listing 2 caption may think exit 0 means oracle and WUI agree with each other. Table 2 and the comparator also require agreement with profile-declared digests. A declared-digest drift could fail the command while the two paths still match each other.  
Severity: LOW. Table 2 is on the same page.  
Prevalence: readers who stop at the caption.  
Origin: INTRODUCED.  
Intentionality: UNKNOWN.  
Disclosure: the fuller rule is DISCLOSED in Table 2.  
Disposition: FOLLOW_UP.  
Decision relevance: does not by itself hide the command or the fail-closed rule.  
Next check: none required for first-deposition freeze.

### W-F-6. Happy-path run instructions are followable

Status: CONFIRMED as a clean reader result for the run itself.  
Basis: SOURCE.  
Evidence: W-O-1 through W-O-6, W-O-9, W-O-10, W-O-26.  
Impact: a coordinator, maintainer, or operator can find the command, the CI invocation, the two path names, the comparator citations, and the statement that Bijou authoring stays put.  
Severity: INFORMATIONAL.  
Prevalence: first encounter with the gate.  
Origin: INTRODUCED with the F2 docs.  
Intentionality: YES, as shipped how-to text.  
Disclosure: DISCLOSED.  
Disposition: ACCEPTED as reader observation, not a defect.  
Decision relevance: answers “can I tell how to run this?” for the success path.  
Next check: execution belongs to other roles; this deposition did not run the command.

## Whether I knew what to do

For the ordinary run: yes. Set or inherit a Bijou oracle root, install, run `npm run verify:parity` or rely on the CI step, and treat non-zero as failure. Do not switch Bijou authoring. Do not regenerate fixtures to get green.

For the questions this deposition was asked to cite: not fully.

- Distinct WUI vs Bijou paths: I can tell the documented distinction is emit/hash versus lower/hash, with shared Bijou parse. I cannot treat every shipped sentence as agreeing that F2 leaves the adapter in place.
- Mismatch fix path: I can tell what not to do to the T1 freeze. I cannot tell the allowed repair.
- `BIJOU_ROOT` / pin: I can tell the pin id and the env var. I cannot tell whether a later matching-SDL checkout is acceptable for F2, or how a new local operator obtains the pin.
- Fixture regeneration: I can tell it is forbidden on the mismatch path.

So I knew what to do to run the gate. I did not fully know what to do after a mismatch, which Bijou revision a local run must use, or whether leftover F2-replacement wording should change maintainer action.

## Limits

- Source inspection only. No command output was observed.
- Implementation files were read to see whether named commands and docs describe the same paths. That is not EXECUTED verification.
- Issue #11 was used as the intended bar, not as operator instructions.
- PR body was not used as authority.
- This deposition does not decide merge readiness.
- Suggested next checks, not repairs: observe `verify:parity` output; check whether local later-Bijou is accepted; check whether profile declared-hash edits are treated as a mismatch fix.

## Freeze

This is the complete first deposition. It is frozen. Recall, if commissioned later, must preserve this text unchanged.
