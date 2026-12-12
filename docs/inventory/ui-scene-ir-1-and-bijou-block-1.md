---
title: Inventory of ui-scene-ir/1 and bijou-block/1 fields for dual-compile parity (Q3)
summary: Field, encoding, and digest-input inventory that must remain unchanged until a reviewed versioned successor; cites Bijou fixtures and design paths for flyingrobots/wesley-ui#7.
type: reference
visibility: public
status: draft
created: 2026-12-12T20:00:00-08:00
related:
  - flyingrobots/wesley-ui#7
  - flyingrobots/wesley-ui#9
  - flyingrobots/wesley-ui#11
  - flyingrobots/bijou#531
  - docs/adr/RFC-wesley-ui-scene-hexagon.md
---

# Inventory: `ui-scene-ir/1` and `bijou-block/1` (Q3)

This inventory answers RFC Q3 for flyingrobots/wesley-ui#7: which v1 fields, encodings, and hash inputs must remain unchanged for dual-compile parity between Bijou's oracle path and a future WUI compile profile.

It is research evidence only. It does not freeze fixture bytes (flyingrobots/wesley-ui#9), change v1 encodings, or resolve Compound Eye mapping (Q6).

## Table of contents

- [How digests work today](#how-digests-work-today)
- [bijou-block/1 artifact fields](#bijou-block1-artifact-fields)
- [ui-scene-ir/1 scene fields](#ui-scene-ir1-scene-fields)
- [Canonical encoding and hash membership](#canonical-encoding-and-hash-membership)
- [Source maps and debug facts (DX-044–046)](#source-maps-and-debug-facts-dx-044046)
- [Fixture and design citations](#fixture-and-design-citations)
- [Open gaps](#open-gaps)
- [Evidence for flyingrobots/wesley-ui#7](#evidence-for-flyingrobotswesley-ui7)
- [Appendices](#appendices)

## How digests work today

Bijou hashes portable JSON with `hashStableJson` / `hashUiSceneValue`: UTF-8 SHA-256 of `JSON.stringify` after key-sorted, finite-number, undefined-stripping normalization under a contract label (`packages/bijou/src/core/stable-json.ts`, `packages/bijou/src/core/ui-scene-canonical.ts`). The contract string `"ui-scene-ir/1"` is used for both scene hashing and (today) `bijou-block/1` body hashing via `hashUiSceneValue`.

| Digest name in practice | What is hashed today | Must remain unchanged for parity? | Citation |
| --- | --- | --- | --- |
| `BijouBlockArtifact.sourceHash` | Stable JSON of the artifact **body** (`Omit<sourceHash>`), not raw SDL bytes | Yes, as the current oracle claim named `sourceHash` on `bijou-block/1`, until a reviewed rename/split | `packages/bijou/src/core/graphql-bijou-block.part02.ts` (assigns `sourceHash: hashUiSceneValue(artifactBody)`); DL-038 notes this is not SDL-byte provenance |
| SDL-byte / authoring source digest | Not a separate named field on `bijou-block/1` today; VISOR bundle computes `hashUiSceneValue(sourceText)` as fixture `sourceHash` beside `normalizedSourceHash` | Yes as an **oracle comparison input** when dual-compile compares authoring bytes; field naming must follow DL-038 / DL-050 (source vs semantic) without silent merge | `packages/bijou/src/core/visor-artifact-bundle.part02.ts`; `docs/design/DL-038-wesley-boundary.md`; `docs/design/DL-050-bijou-scene-hexagon-role.md` |
| Wesley semantic / IR digest | Wesley `schema hash --json` → `schemaHash` (unprefixed SHA-256 hex) over L1 IR | Yes as the planned semantic digest owner after #531; not yet the Bijou TS oracle's `sourceHash` | DL-038 Evidence table (Wesley CLI hash contract) |
| `artifactHash` (debug / VISOR) | `hashUiSceneValue(bijouBlock)` over the full `bijou-block/1` object including its `sourceHash` | Yes for DX-044–046 debug summary and VISOR bundle witnesses | `GraphqlBijouBlockDebugSummary.artifactHash`; `visor-artifact-bundle.part02.ts` |
| `sceneHash` | `hashUiSceneValue(ui-scene-ir/1 scene)` | Yes | Debug summary; DX-044 playback questions |
| `summaryHash` | Hash of the debug summary payload | Yes for debug-summary identity in oracle fixtures | `graphql-bijou-block-debug/1` |
| Surface / layout hashes in lower-mode facts | Surface cell grid via `hashUiSceneSurface` / related scene hashes | Adapter Bloom evidence; **not** a portable Scene IR digest input | `ui-scene-canonical.ts`; DX-044 terminal proof |

_Table 1. Digest inventory. Dual-compile must declare which of these are byte-equal vs semantically compared before flyingrobots/wesley-ui#11._

Whitespace- or comment-only SDL edits: DX-044 requires the **block artifact hash and scene hash** to stay stable when source maps use semantic anchors (not line/column). That stability is an oracle law for dual-compile of the TS frontend's normalized artifact; it is **not** a claim that raw SDL-byte hashes are stable.

## bijou-block/1 artifact fields

Version constant: `BIJOU_BLOCK_ARTIFACT_VERSION = "bijou-block/1"` (`graphql-bijou-block.part01.ts`).

| Field | Encoding / shape | In artifact hash input? | Must remain unchanged? | Citation |
| --- | --- | --- | --- | --- |
| `artifactVersion` | string const `bijou-block/1` | Yes | Yes | `BijouBlockArtifact` |
| `id` | string block identity | Yes | Yes | same |
| `component` | string | Yes | Yes | same |
| `sourceTypeName` | string GraphQL type name | Yes | Yes | same |
| `sourceName` | string; default `inline.graphql`; no absolute paths | Yes | Yes (semantics: relative/neutral name) | DX-044 Source Map Posture; `CompileGraphqlBijouBlockOptions` |
| `sourceHash` | hex digest string from `hashUiSceneValue(body)` | Yes (field present on hashed object for `artifactHash`) | Yes as named field; **meaning** tracked in Table 1 | `part02.ts` |
| `rootNodeId` | string | Yes | Yes | same |
| `groups[]` | `{ id, label?, source, layout }` | Yes | Yes | `BijouBlockGroup` |
| `groups[].layout` | `UiLayoutIntent` `{ x?, y?, width?, height? }` optional numbers | Yes | Yes (all-optional geometry) | `ui-scene-contract.ts` `UiLayoutIntent` |
| `fields[]` | field records (below) | Yes | Yes | `BijouBlockField` |
| `fields[].fieldName` | string | Yes | Yes | same |
| `fields[].nodeId` | string | Yes | Yes | same |
| `fields[].groupId` | optional string | Yes | Yes | same |
| `fields[].graphqlType` | string | Yes | Yes | same |
| `fields[].source` | semantic anchor string | Yes | Yes | DX-044 source map posture |
| `fields[].layout` | `UiLayoutIntent` | Yes | Yes | same |
| `fields[].text` | `UiTextRef` literal or i18n `{ kind, value/key, fallback? }` | Yes | Yes | `UiTextRef` |
| `fields[].style` | optional `UiStyleRef` token refs | Yes | Yes | `UiStyleRef` |
| `fields[].action` | optional `{ id, command, keybindings[] }` | Yes | Yes | `BijouBlockFieldAction` |
| `fields[].binding` | optional binding record | Yes | Yes | `BijouBlockFieldBinding` |
| `targetProfiles` | `UiTargetProfile[]` | Yes | Yes | target profile module |

_Table 2. `bijou-block/1` fields. Omitting or reordering keys in canonical JSON would change digests; key sort is part of the encoder, not an authored field._

## ui-scene-ir/1 scene fields

Version constant: `UI_SCENE_IR_VERSION = "ui-scene-ir/1"` (`ui-scene-contract.ts`).

| Field | Encoding / shape | In scene hash input? | Must remain unchanged? | Citation |
| --- | --- | --- | --- | --- |
| `irVersion` | `ui-scene-ir/1` | Yes | Yes | `UiSceneIr` |
| `id` | string | Yes | Yes | same |
| `sourceHash` | string (carried from block / authoring claim) | Yes | Yes as field; see Table 1 for meaning | same |
| `rootNodeId` | string | Yes | Yes | same |
| `nodes[]` | `UiNode` records | Yes | Yes | same |
| `nodes[].id` | string; unique | Yes | Yes | validation codes `duplicate-node-id` |
| `nodes[].kind` | enum: box, text, image, group, list, table, custom, markdown | Yes | Yes | `UiNodeKind` |
| `nodes[].role` | optional string | Yes | Yes | same |
| `nodes[].component` | optional string | Yes | Yes | same |
| `nodes[].parentId` / `children` | optional graph edges | Yes | Yes | same |
| `nodes[].layout` | optional `UiLayoutIntent` | Yes | Yes | same |
| `nodes[].text` | optional `UiTextRef` | Yes | Yes | same |
| `nodes[].style` | optional `UiStyleRef` | Yes | Yes | same |
| `nodes[].actions` | optional action id list | Yes | Yes | same |
| `nodes[].state` | optional `{ checked?: boolean }` | Yes | Yes; absent-by-default keeps bytes stable | `UiNodeState` comment in contract |
| `nodes[].metadata` | optional `Record<string, unknown>` | Yes | Yes (contents are authored facts when present) | same |
| `bindings[]` | binding records | Yes | Yes | `UiBinding` |
| `actions[]` | action records | Yes | Yes | `UiAction` |
| `tokenUses[]` | `{ nodeId, slot, token }` | Yes | Yes | `UiTokenUse` |
| `i18nUses[]` | `{ nodeId?, actionId?, key }` | Yes | Yes | `UiI18nUse` |
| `sourceMap[]` | `{ nodeId, source }` | Yes | Yes | `UiSourceMapEntry` |
| `targetProfiles[]` | profiles | Yes | Yes | same |
| `portability` | optional claim | Yes | Yes when present | `UiPortabilityClaim` |

_Table 3. `ui-scene-ir/1` fields that feed `hashUiSceneValue` / dual-compile scene equality._

Related receipt version `ui-scene-receipt/1` is a **Bloom / witness** envelope, not Scene IR content. Treat receipt schema drift as endpoint evidence law (flyingrobots/wesley-ui#4), not as a change to Scene IR digests.

## Canonical encoding and hash membership

| Rule | Must remain unchanged? | Citation |
| --- | --- | --- |
| Object keys sorted lexicographically by UTF-16 code unit before `JSON.stringify` | Yes | `stable-json.ts` |
| `undefined` properties omitted; `null` retained | Yes | same |
| Non-finite numbers rejected; `-0` normalized to `0` | Yes | same |
| Top-level `undefined` rejected | Yes | same |
| Hash algorithm: SHA-256 over UTF-8 text of canonical JSON | Yes | `sha256-text.ts` / `hashStableJson` |
| Domain label passed into normalize (`ui-scene-ir/1`) for scene and (today) block-body hashing | Yes until an explicit contract split | `ui-scene-canonical.ts`; `part02.ts` |
| No absolute paths in `source` / `sourceName` | Yes | DX-044 |
| Semantic source anchors (type/field), not line/column, for first-slice maps | Yes for DX-044–046 oracle stability | DX-044 Source Map Posture |

_Table 4. Encoder and membership rules. A WUI emitter that changes any row breaks byte-equal dual-compile unless #11 adopts a versioned comparator._

## Source maps and debug facts (DX-044–046)

| Fact family | Where it lives | Must remain unchanged for oracle? | Citation |
| --- | --- | --- | --- |
| Field → node source anchors | `bijou-block/1` field `source`; `ui-scene-ir/1` `sourceMap[]` | Yes | DX-044; `GraphqlBijouBlockDebugSummary.sourceMap` |
| Group debug facts | `graphql-bijou-block-debug/1` `groups[]` | Yes for debug summary hash | `GraphqlBijouBlockDebugGroupFact` |
| Field debug facts (i18n, tokens, action, binding ids) | debug summary `fields[]` | Yes | `GraphqlBijouBlockDebugFieldFact` |
| Aggregated `i18nKeys`, `tokenRefs`, `actionIds`, `bindingIds` | debug summary | Yes | debug summary interface |
| Lower-mode rows / surface hashes | debug `lowerModes[]` | Yes for terminal proof identity; not Scene IR wire | DX-044 / DX-045 |
| Group layout and labels from `@bijouGroup` | groups on artifact → group nodes | Yes as authored facts | DX-045 title (groups and debug facts) |
| DOGFOOD fixture path identity | DX-046 fixture | Yes as corpus identity for freeze (#9) | DX-046; `examples/docs/fixtures/graphql/` |

_Table 5. Debug and source-map facts used by the landed GraphQL proof chain._

## Fixture and design citations

| Path / record | Role |
| --- | --- |
| `flyingrobots/bijou` `examples/docs/fixtures/graphql/navigation-list.graphql` | Live SDL fixture used in compiler tests and #531 narrative |
| Archive DX-044 / DX-045 / DX-046 under Bijou book corpus (`docs/design/DX-044-…`, `DX-045-…`, `DX-046-…`; read via `scripts/read-documentation.ts`) | Landed proof law: flow, hash stability, source maps, groups, DOGFOOD fixture |
| `packages/bijou/src/core/ui-scene-contract.ts` | Normative `ui-scene-ir/1` TypeScript shape |
| `packages/bijou/src/core/graphql-bijou-block.part01.ts` | Normative `bijou-block/1` and debug summary shapes |
| `packages/bijou/src/core/stable-json.ts` / `ui-scene-canonical.ts` | Canonicalization and hash |
| `packages/bijou/src/core/visor-artifact-bundle.part0*.ts` | Bundle hash cross-checks (artifact, scene, source text) |
| `docs/design/DL-038-wesley-boundary.md` | Wesley pin, CLI hash field, planned digest split |
| `docs/design/DL-050-bijou-scene-hexagon-role.md` | Dual-compile / no silent encoding drift |

_Table 6. Immutable citation set for “must remain unchanged” rows above._

## Open gaps

| Gap | Why it is open | Not answered here |
| --- | --- | --- |
| Compound Eye / ommatidium companion field map (Q6) | Local Compound hierarchy unverified; outside container flyingrobots/wesley-ui#15 | Full Compound contract |
| Exact frozen byte corpus pins | Owned by flyingrobots/wesley-ui#9 | Fixture freeze |
| Whether dual-compile requires byte identity on `sourceHash` vs only on `sceneHash` / `artifactHash` after digest rename | Owned by flyingrobots/wesley-ui#11 comparator law + DL-038 reconciliation | F2 gate design |
| Geordi packed-cell / browser receipt field parity vs Scene IR | Endpoint evidence, not IR digest membership | flyingrobots/wesley-ui#6 residuals matrix |
| Whether `metadata` on `UiNode` has a closed schema in v1 | Contract allows `Record<string, unknown>`; no separate DX-044 closed list found in this pass | Inventing a metadata schema |
| Line/column source maps in later profiles | First slice forbids them for hash stability; future profile may add with versioning | Changing v1 |

_Table 7. Gaps listed without inventing answers. Aperture: unread Compound sources and any private Geordi notes not in the public Bijou tree._

## Evidence for flyingrobots/wesley-ui#7

| Acceptance check | Result |
| --- | --- |
| Inventory covers scene digest inputs, block artifact fields, source maps/debug facts used by DX-044–046 | Tables 1–5 |
| Each must-remain-unchanged row cites fixture or design path | Tables 1–6 |
| Open gaps listed without inventing answers | Table 7 |

_Table 8. Issue acceptance mapping._

## Appendices

### Colophon

Written 2026-12-12 against Bijou `main` contract sources and archived DX-044–046 text via `scripts/read-documentation.ts`, for flyingrobots/wesley-ui#7. Agent-authored research inventory; human review pending. Formatted for `MARKDOWN.md` / `wide-md`.
