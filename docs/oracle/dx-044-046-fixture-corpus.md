---
title: DX-044–046 fixture corpus freeze (T1)
summary: Immutable oracle pin of live GraphQL fixture bytes used by DX-044–046, with SHA-256 of file bytes, verify-without-regeneration commands, and expected evidence names for dual-compile.
type: reference
visibility: public
status: draft
created: 2026-12-11T22:20:00-08:00
related:
  - flyingrobots/wesley-ui#9
  - flyingrobots/wesley-ui#7
  - flyingrobots/wesley-ui#11
  - flyingrobots/bijou#531
  - docs/inventory/ui-scene-ir-1-and-bijou-block-1.md
  - docs/adr/ADR-wesley-ui-evidence-and-conformance.md
---

# DX-044–046 fixture corpus freeze (T1)

This page freezes the DX-044–046 GraphQL/oracle corpus as an immutable pin: fixture paths, SHA-256 of exact file bytes, and the evidence names dual-compile must collect. Machine form is [`dx-044-046-fixture-corpus.json`](./dx-044-046-fixture-corpus.json). Bijou remains the sole producer of fixture bytes; wesley-ui locks references and must not rewrite expected SDL.

The pin is SDL-byte SHA-256 for T1. That encoding is distinct from VISOR `hashUiSceneValue(sourceText)` and from `bijou-block/1` `sourceHash`, as inventoried in [`docs/inventory/ui-scene-ir-1-and-bijou-block-1.md`](../inventory/ui-scene-ir-1-and-bijou-block-1.md) (R1 / flyingrobots/wesley-ui#7). F2 (flyingrobots/wesley-ui#11) points at this freeze; it does not regenerate goldens to hide drift.

## Table of contents

- [What is frozen](#what-is-frozen)
- [Digest law](#digest-law)
- [Live fixtures](#live-fixtures)
- [Named SDL that is not a file](#named-sdl-that-is-not-a-file)
- [Design-record archive pins](#design-record-archive-pins)
- [Expected evidence names](#expected-evidence-names)
- [Verify without regenerating](#verify-without-regenerating)
  - [Live fixture command](#live-fixture-command)
  - [Archive record command](#archive-record-command)
- [No golden regeneration](#no-golden-regeneration)
- [Inventory fields cited](#inventory-fields-cited)
- [Acceptance](#acceptance)
- [Appendices](#appendices)

The sections below are the freeze: digest law, the live pin, named-not-on-disk rows, archive citations, evidence names, and verify commands.

## What is frozen

T1 records the live Bijou GraphQL fixture that DX-044–046 use, at a Bijou git coordinate, with a content digest of the file bytes. DX-046 is the only record that names a checked-in `.graphql` path that exists on disk. DX-044 and DX-045 compiled inline SDL in tests (`release-title.graphql` / `release-card.graphql` as source names, not files).

```mermaid
mindmap
  root((T1 freeze))
    SDL-byte pin
      navigation-list.graphql
      SHA-256 of file bytes
    Not this pin
      VISOR hashUiSceneValue sourceText
      artifact sourceHash
    F2 consumes
      Evidence names
      No golden regen
```

_Figure 1. T1 freezes input SDL bytes and names the evidence F2 must collect. It does not freeze compiler-output hashes and it does not alias VISOR string-hash._

The freeze therefore lists three records, pins the one on-disk fixture, and records the two inline cases as named-not-on-disk so nobody invents a file to hash. Design-record SHA-256 values from Bijou `docs/book/source-manifest.json` lock which archived DX law this freeze cites.

Bijou pin: `flyingrobots/bijou` commit `21ec943e107cbbbc3aa574309aee210e9758050d`. Changing Bijou SDL bytes without a reviewed freeze bump is drift; F2 must fail closed.

## Digest law

Three encodings appear in the same proof chain and must not be silently merged. This freeze uses only the first row.

| Encoding | What is hashed | Alphabet | Role in T1 |
| --- | --- | --- | --- |
| SDL-byte pin (this freeze) | Exact fixture file bytes | Unprefixed 64 lowercase hex (SHA-256) | Frozen input identity |
| VISOR fixture `sourceHash` | `hashUiSceneValue(sourceText)` — canonical JSON of the **string**, not raw bytes | `sha256:` + 64 hex | Not this pin; still an oracle comparison input per inventory Table 1 |
| `BijouBlockArtifact.sourceHash` | `hashUiSceneValue` of artifact body (`Omit<sourceHash>`) | `sha256:` + 64 hex | Compiler output; not this pin |

_Table 1. Digest encodings. T1 pins file bytes. VISOR hashes canonical JSON of the source string. Artifact `sourceHash` hashes the lowered body. Inventory Table 1 owns the comparison law for the latter two._

Whitespace- or comment-only SDL edits change this SDL-byte pin and, per DX-044, must **not** change block artifact hash and scene hash when source maps use semantic anchors. That stability is oracle law for compiler outputs, not a claim that this pin is whitespace-stable.

DL-038's planned `sourceDigest` is exact SDL bytes with a `sha256:` prefix owned by Bijou. This freeze's unprefixed hex is the same byte input, recorded for T1 without claiming that field has landed on `bijou-block/1`.

## Live fixtures

A search of the Bijou pin for `*.graphql` / `*.gql` found one file. DX-046's Fixture Contract names that path. DX-044 and DX-045 do not name any other on-disk GraphQL fixture.

| DX records | Path in `flyingrobots/bijou` | Bytes | SHA-256 of file bytes |
| --- | --- | --- | --- |
| DX-046 (live input for the DX-044–046 chain) | `examples/docs/fixtures/graphql/navigation-list.graphql` | 1754 | `7075ba7a417e810464333009afddd8213d12e3ff5a75879c222b3f860de58795` |

_Table 2. Frozen live GraphQL fixture. Digest is SHA-256 of the exact bytes at Bijou `21ec943e107cbbbc3aa574309aee210e9758050d`. Dual-compile must read this path, not a regenerated copy._

The fixture's authored identity is `dogfood.navigation` / `NavigationListBlock` / type `DogfoodNavigationList`. Path identity is itself an oracle fact (inventory Table 5).

## Named SDL that is not a file

DX-044 and DX-045 proved the compiler on inline SDL. Their source names look like files and must not be hashed as missing fixtures.

| DX record | Kind | Source name in tests | On disk at the Bijou pin? |
| --- | --- | --- | --- |
| DX-044 | Inline `releaseTitleSdl` in `graphql-bijou-block` tests | `release-title.graphql` | No |
| DX-045 | Inline `releaseCardSdl` (grouped) in `graphql-bijou-block` tests | `release-card.graphql` | No |

_Table 3. Named SDL that is not a checked-in file. A missing-file verify for these names would be a false failure; do not add placeholder `.graphql` files to satisfy the table._

`examples/docs/dogfood-blocks.ts` is the DOGFOOD registry DX-046 binds the fixture to. It is TypeScript product source, not GraphQL oracle SDL, and is not pinned here.

## Design-record archive pins

These hashes are Bijou archive markdown SHA-256 values from `docs/book/source-manifest.json` at the same pin. They freeze which DX law T1 cites. They are not SDL-byte pins.

| Record | Archive label | Original path | Original markdown SHA-256 | Bytes |
| --- | --- | --- | --- | --- |
| DX-044 | R138 | `docs/design/DX-044-graphql-authored-bijou-block-ir-proof.md` | `ce905c02be553b475bb336f0db42faa073698eb17ee685436021903ff38201a7` | 10002 |
| DX-045 | R139 | `docs/design/DX-045-graphql-block-groups-and-debug-facts.md` | `aabd2d6f4d6908a40cfe5af2f2707b4ea12c787768ed96c8399c00115b94bccd` | 10401 |
| DX-046 | R140 | `docs/design/DX-046-graphql-authored-dogfood-block-fixture.md` | `34ece72bb060027e7bc9971be67294e2b0dfd0a754a87295eeb5bbab6aa37f12` | 11347 |

_Table 4. Archived DX design-record pins copied from Bijou `source-manifest.json`. Read the text with `scripts/read-documentation.ts`; do not treat retired live `.md` paths as writable fixtures._

A change to those archive hashes means the cited DX law moved in Bijou's book corpus; bump T1 only after reviewing that the freeze still names the landed proof.

## Expected evidence names

F2 collects these names from a compile of the frozen SDL. This freeze does **not** pin the output digest values. Regenerating those values to match a new compiler is forbidden (see [No golden regeneration](#no-golden-regeneration)).

| Evidence name | Where it lives | Inventory |
| --- | --- | --- |
| SDL-byte SHA-256 | This freeze / Table 2 | Planned DL-038 `sourceDigest` input; T1 encoding is unprefixed hex of file bytes |
| `sourceName` | `bijou-block/1` | Tables 2 and 5 (path identity; no absolute paths) |
| `sourceHash` | `bijou-block/1` | Table 1 (artifact body, not SDL bytes) |
| `id`, `component`, `rootNodeId`, `groups[]`, `fields[]` | `bijou-block/1` | Table 2 |
| `sceneHash`, `sourceMap[]`, `irVersion` | `ui-scene-ir/1` | Tables 1 and 3 |
| `artifactHash`, `sceneHash`, `summaryHash` | `graphql-bijou-block-debug/1` | Tables 1 and 5 |
| `i18nKeys`, `tokenRefs`, `actionIds`, `bindingIds` | debug summary | Table 5 |
| `groups[]` / `@bijouGroup` layout and labels | artifact and debug | Table 5 (DX-045) |
| `lowerModes[]` | debug summary | Table 5 (terminal proof; not Scene IR wire) |
| `cellSourceMap` | terminal lowering | Table 5 (not Scene IR wire) |
| VISOR fixture `sourceHash` | VISOR bundle | Table 1 (`hashUiSceneValue(sourceText)`; **not** Table 2) |
| VISOR `normalizedSourceHash` | VISOR bundle | Table 1 (artifact `sourceHash`) |

_Table 5. Evidence names F2 must bind. Output hashes are compared under flyingrobots/wesley-ui#11; they are not rewritten here._

F2 may add endpoint-specific receipts after flyingrobots/wesley-ui#4 and #6; those names are not this freeze.

## Verify without regenerating

Verification checks that the Bijou checkout still contains the pinned bytes. It never compiles SDL, never writes fixtures, and never refreshes this manifest.

Set `BIJOU_ROOT` to a `flyingrobots/bijou` checkout. The digest is the freeze; checking out commit `21ec943e107cbbbc3aa574309aee210e9758050d` is the coordinate we hashed.

### Live fixture command

The live pin is a SHA-256 of file bytes. The commands below fail closed on a missing path or a digest mismatch.

```sh
BIJOU_ROOT="${BIJOU_ROOT:?set to a flyingrobots/bijou checkout}"
FIXTURE="$BIJOU_ROOT/examples/docs/fixtures/graphql/navigation-list.graphql"
test -f "$FIXTURE"
printf '%s  %s\n' '7075ba7a417e810464333009afddd8213d12e3ff5a75879c222b3f860de58795' "$FIXTURE" | shasum -a 256 -c -
```

_Listing 1. Live-fixture verify. `test -f` fails if the file is missing. `shasum -a 256 -c` fails if the bytes do not match the pin. Neither command writes the fixture._

A missing file must fail. `test -f` exits non-zero when `navigation-list.graphql` is absent. `shasum -a 256 -c` also fails with a missing path. Do not create an empty file to make the command pass.

### Archive record command

Confirm the archive pins against Bijou's manifest (still read-only):

```sh
python3 - "$BIJOU_ROOT" <<'PY'
import json, sys
root = sys.argv[1]
man = json.load(open(f"{root}/docs/book/source-manifest.json"))
want = {
    "docs/design/DX-044-graphql-authored-bijou-block-ir-proof.md": "ce905c02be553b475bb336f0db42faa073698eb17ee685436021903ff38201a7",
    "docs/design/DX-045-graphql-block-groups-and-debug-facts.md": "aabd2d6f4d6908a40cfe5af2f2707b4ea12c787768ed96c8399c00115b94bccd",
    "docs/design/DX-046-graphql-authored-dogfood-block-fixture.md": "34ece72bb060027e7bc9971be67294e2b0dfd0a754a87295eeb5bbab6aa37f12",
}
recs = man if isinstance(man, list) else man.get("records") or man.get("chapters") or man
if isinstance(recs, dict):
    recs = recs.values()
found = {r["path"]: r["sha256"] for r in recs if isinstance(r, dict) and r.get("path") in want}
missing = sorted(set(want) - set(found))
if missing:
    raise SystemExit("missing archive paths: " + ", ".join(missing))
bad = {p: (want[p], found[p]) for p in want if found[p] != want[p]}
if bad:
    raise SystemExit("archive digest mismatch: " + repr(bad))
print("ok")
PY
```

_Listing 2. Archive-record verify. Compares `source-manifest.json` SHA-256 fields to Table 4. A missing path or a different digest fails. The script does not rewrite the corpus JSON or any SDL file._

`wide-md --check docs/oracle/dx-044-046-fixture-corpus.md` is the docs-form check for this page.

## No golden regeneration

[ADR: Evidence and conformance](../adr/ADR-wesley-ui-evidence-and-conformance.md) forbids concealing a discrepancy by regenerating goldens. If a new compiler, profile, or emitter disagrees with Bijou's oracle on this corpus, keep the mismatch and review it. Do not edit `navigation-list.graphql`, do not paste new hashes into this freeze, and do not copy compiler output into wesley-ui to make F2 green.

A reviewed freeze bump is a new T1 revision that records why the input bytes changed. Byte drift of SDL is not semantic equivalence. Inventory Table 1 still decides which compiler-output hashes must stay byte-equal versus compared under a later compatibility law (flyingrobots/wesley-ui#11).

## Inventory fields cited

R1 inventory [`docs/inventory/ui-scene-ir-1-and-bijou-block-1.md`](../inventory/ui-scene-ir-1-and-bijou-block-1.md) is the field list this corpus exercises. T1 does not change those fields.

| Inventory table | What the corpus uses |
| --- | --- |
| Table 1 | Digest encodings; SDL-byte pin vs VISOR `hashUiSceneValue(sourceText)` vs artifact `sourceHash`; `artifactHash`, `sceneHash`, `summaryHash` |
| Table 2 | `bijou-block/1` fields on a compile of `navigation-list.graphql` |
| Table 3 | `ui-scene-ir/1` fields after `lowerBijouBlockToUiScene` |
| Table 4 | Canonical JSON / SHA-256 membership; semantic source anchors |
| Table 5 | Source maps, groups, debug facts, `cellSourceMap`, DOGFOOD path identity |
| Table 6 | Citation of this fixture path and the DX-044–046 archive records |

_Table 6. Inventory tables the frozen corpus uses. Open comparator questions stay with flyingrobots/wesley-ui#11._

Those tables remain the field contract. This freeze only pins which bytes enter that contract.

## Acceptance

Issue flyingrobots/wesley-ui#9 is met when the rows below are true in this repository, without compiling SDL or rewriting Bijou fixtures.

| Check | Where it is shown |
| --- | --- |
| Manifest lists each DX-044/045/046 fixture with content digest | Tables 2–3 and `dx-044-046-fixture-corpus.json` (`fixtures` + `named_not_on_disk`) |
| README or docs path explains how to verify without regenerating | This page, [Verify without regenerating](#verify-without-regenerating); root README link |
| R1 inventory fields used by the corpus are cited | [Inventory fields cited](#inventory-fields-cited) |
| Missing file fails verification | Listing 1 `test -f` / `shasum -a 256 -c` |
| No golden regeneration | [No golden regeneration](#no-golden-regeneration) |

_Table 7. flyingrobots/wesley-ui#9 acceptance mapping._

F2 can point at this page and the sibling JSON; comparator law remains flyingrobots/wesley-ui#11.

## Appendices

### Colophon

Written 2026-12-11 against Bijou `21ec943e107cbbbc3aa574309aee210e9758050d` and wesley-ui origin/main after flyingrobots/wesley-ui#22, for flyingrobots/wesley-ui#9 (T1). Agent-authored freeze; human review pending. Formatted for `MARKDOWN.md` / `wide-md`.
