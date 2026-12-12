---
title: WUI compile profile (F1)
summary: Documented wui-compile command that emits ui-scene-ir/1 for each live frozen DX-044–046 fixture and verifies the profile’s declared sha256: digests.
type: how-to
visibility: public
status: accepted
created: 2026-12-12T00:00:00-08:00
related:
  - flyingrobots/wesley-ui#10
  - docs/decisions/2026-12-12-package-topology.md
  - docs/oracle/dx-044-046-fixture-corpus.md
  - docs/inventory/ui-scene-ir-1-and-bijou-block-1.md
---

# WUI compile profile (F1)

`npm run wui-compile -- --sdl PATH --source-name RELATIVE` compiles one GraphQL fixture to portable `ui-scene-ir/1` under the hybrid topology: declared profile data plus thin emitters. `npm run verify:corpus` walks each live `fixtures[]` entry in the T1 freeze, compiles them, checks the profile’s declared digests, and fails if a fixture file is missing.

Bijou remains production authoring until F5 (flyingrobots/bijou#531). This profile does not paint, does not import Bijou product runtime packages, and does not claim Garden service or endpoint lowering.

## Table of contents

- [Prerequisites](#prerequisites)
- [Compile one fixture](#compile-one-fixture)
- [Verify the frozen corpus](#verify-the-frozen-corpus)
- [Declared digests](#declared-digests)
- [Package layout](#package-layout)
- [Temporary oracle adapter](#temporary-oracle-adapter)
- [What this does not claim](#what-this-does-not-claim)

The commands below are the F1 acceptance surface.

## Prerequisites

Set `BIJOU_ROOT` to a `flyingrobots/bijou` checkout at the T1 pin `21ec943e107cbbbc3aa574309aee210e9758050d` (or later, so long as the frozen SDL bytes still match). The compiler reads live fixture files from that tree; it does not copy SDL into wesley-ui.

```sh
export BIJOU_ROOT="${BIJOU_ROOT:?set to a flyingrobots/bijou checkout}"
npm install
```

_Listing 1. Install and point at the Bijou oracle checkout. Missing `BIJOU_ROOT` is a typed `missing-bijou-root` failure._

## Compile one fixture

The documented command compiles a GraphQL SDL file to `bijou-block/1` and `ui-scene-ir/1`. Default stdout is one JSON line.

```sh
npm run wui-compile -- --sdl "$BIJOU_ROOT/examples/docs/fixtures/graphql/navigation-list.graphql" \
  --source-name examples/docs/fixtures/graphql/navigation-list.graphql
```

_Listing 2. Compile the DX-046 live fixture. Pass `--human` for prose, `--out DIR` to write JSON artifacts._

Success includes `sourceHash`, `artifactHash`, and `sceneHash` in the inventory alphabet: `sha256:` plus 64 lowercase hex. The SDL-byte pin remains unprefixed hex of exact file bytes.

## Verify the frozen corpus

`npm run verify:corpus` reads [`docs/oracle/dx-044-046-fixture-corpus.json`](./oracle/dx-044-046-fixture-corpus.json), compiles each `fixtures[]` entry, and checks the profile’s declared digests. Named-not-on-disk rows (DX-044/045 inline SDL) are not compiled as files.

```sh
npm run verify:corpus
```

_Listing 3. Corpus verify. A missing live fixture file or a digest mismatch exits non-zero._

A missing path fails closed (`missing fixture file`). Do not create an empty GraphQL file to make the command pass. Do not regenerate T1 goldens; if WUI disagrees with the Bijou oracle, keep the mismatch and review it (F2).

## Declared digests

Declared output digests live in [`packages/wesley-ui/profile/wui-compile-profile.json`](../packages/wesley-ui/profile/wui-compile-profile.json), not in the T1 freeze. T1 pins input SDL bytes. The profile pins compiler outputs for `navigation-list.graphql`:

| Claim | Alphabet | Value |
| --- | --- | --- |
| SDL-byte pin | unprefixed 64 hex | `7075ba7a417e810464333009afddd8213d12e3ff5a75879c222b3f860de58795` |
| `bijou-block/1` `sourceHash` | `sha256:` + 64 hex | `sha256:c918f4c371a43536cefa1de1993c22713d27a321e3da96b5658fd036cead89d7` |
| `artifactHash` | `sha256:` + 64 hex | `sha256:c65a8a04e70f768881eee2faee3995cd4ccda46aebb5c3f87da1fcb435744296` |
| `ui-scene-ir/1` `sceneHash` | `sha256:` + 64 hex | `sha256:5c62f424bcd6ab52e22f3fdd3299e9a3c12acdc8fba1d119c07565135334c709` |

_Table 1. Profile-declared digests for the live navigation-list fixture, matching Bijou `hashUiSceneValue` at the T1 pin._

`hashUiSceneValue` here is WUI’s own stable-JSON SHA-256 (inventory Table 4). Settings digests use contract label `lowering-settings/1` and are not scene digest inputs.

## Package layout

Hybrid topology (flyingrobots/wesley-ui#2): one package with named modules.

| Module | Role |
| --- | --- |
| `packages/wesley-ui/profile/wui-compile-profile.json` | Declared profile data: digest alphabet, corpus pin, declared output hashes, settings defaults |
| `packages/wesley-ui/src/emit-scene.ts` | Thin emitter: `bijou-block/1` → `ui-scene-ir/1` with oracle always-on fills |
| `packages/wesley-ui/src/hash.ts` | Canonical JSON and `sha256:` alphabet |
| `packages/wesley-ui/src/oracle-adapter/` | Temporary Bijou compile-only SDL → `bijou-block/1` until F2 |

_Table 2. F1 artifacts. Runtime apps consume IR bytes; they do not link this compiler._

## Temporary oracle adapter

Wesley remains the sole SDL parser in the topology. F1 has no Wesley UI profile CLI yet, so `oracle-adapter` loads `compileGraphqlBijouBlock` from `BIJOU_ROOT` files (not from `@flyingrobots/bijou`). F2 (flyingrobots/wesley-ui#11) adds dual-compile parity (`npm run verify:parity`; see [`dual-compile-parity.md`](./dual-compile-parity.md)): Bijou `lowerBijouBlockToUiScene` versus WUI `emitUiScene`. Full Wesley parse replacement remains deferred until a Wesley UI profile CLI is wired; thin emitters and hashes are already WUI-owned.

## What this does not claim

This slice does not Bloom to a terminal, browser, or Garden. It does not retire Bijou’s authoring compiler. Invalid SDL is a typed `invalid-sdl` failure. Ambient plugins are not discovered.

## Appendices

### Colophon

Written 2026-12-12 for flyingrobots/wesley-ui#10. Agent-authored (Cursor Grok 4.6); human editorial review pending. Formatted for `MARKDOWN.md` / `wide-md`.
