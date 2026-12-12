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

It is research evidence only. Fixture byte pins live in [`docs/oracle/dx-044-046-fixture-corpus.md`](../oracle/dx-044-046-fixture-corpus.md) (flyingrobots/wesley-ui#9). This inventory does not change v1 encodings or resolve Compound Eye mapping (Q6).

Repaired after Baker Street on flyingrobots/wesley-ui#16 (findings F-1–F-8) in flyingrobots/wesley-ui#23.

## Table of contents

- [How digests work today](#how-digests-work-today)
- [bijou-block/1 artifact fields](#bijou-block1-artifact-fields)
- [ui-scene-ir/1 scene fields](#ui-scene-ir1-scene-fields)
- [GraphQL oracle always-on fills](#graphql-oracle-always-on-fills)
- [Nested hashed types](#nested-hashed-types)
- [Canonical encoding and hash membership](#canonical-encoding-and-hash-membership)
- [Source maps and debug facts (DX-044–046)](#source-maps-and-debug-facts-dx-044046)
- [Fixture and design citations](#fixture-and-design-citations)
- [Open gaps](#open-gaps)
- [Evidence for flyingrobots/wesley-ui#7](#evidence-for-flyingrobotswesley-ui7)
- [Appendices](#appendices)

## How digests work today

Bijou hashes portable JSON with `hashStableJson` / `hashUiSceneValue`: UTF-8 SHA-256 of compact `JSON.stringify` after key-sorted, finite-number, undefined-stripping normalization under a **contract label** passed only into `normalizeStableJson` (`packages/bijou/src/core/stable-json.ts`, `packages/bijou/src/core/ui-scene-canonical.ts`). The contract string `"ui-scene-ir/1"` is an error-domain label for scene and (today) `bijou-block/1` body hashing; it is **not** written into the canonical JSON bytes.

**Digest alphabet (Bijou TS oracle):** every `sha256Text` / `hashStableJson` result is the literal prefix `sha256:` plus 64 lowercase hex digits (`packages/bijou/src/core/sha256-text.ts`). Wesley CLI `schemaHash` is a separate alphabet: unprefixed SHA-256 hex (DL-038). Do not compare or emit these as the same string form.

| Digest name in practice | What is hashed today | Encoding | Must remain unchanged for parity? | Citation |
| --- | --- | --- | --- | --- |
| `BijouBlockArtifact.sourceHash` | Stable JSON of the artifact **body** (`Omit<sourceHash>`), not raw SDL bytes | `sha256:` + 64 hex via `hashUiSceneValue` | Yes, as the current oracle claim named `sourceHash` on `bijou-block/1`, until a reviewed rename/split | `packages/bijou/src/core/graphql-bijou-block.part02.ts`; `packages/bijou/src/core/sha256-text.ts` |
| VISOR fixture `sourceHash` (authoring text) | `hashUiSceneValue(sourceText)` — canonical JSON of the **string** `sourceText`, not raw SDL bytes | `sha256:` + 64 hex | Yes as an oracle comparison input when dual-compile compares authoring text the way VISOR does today | `packages/bijou/src/core/visor-artifact-bundle.part02.ts` |
| DL-038 planned SDL-byte `sourceDigest` | Exact SDL file bytes (planned Wesley / dual-compile provenance) | Distinct from VISOR string-hash; naming per DL-038 / DL-050 | Yes as a **planned separate** claim; must not be silently merged with VISOR `hashUiSceneValue(sourceText)` | `docs/design/DL-038-wesley-boundary.md`; `docs/design/DL-050-bijou-scene-hexagon-role.md` |
| Wesley semantic / IR digest | Wesley `schema hash --json` → `schemaHash` over L1 IR | Unprefixed SHA-256 hex | Yes as the planned semantic digest owner after #531; not Bijou TS `sourceHash` | DL-038 Evidence table (Wesley CLI hash contract) |
| `artifactHash` (debug / VISOR) | `hashUiSceneValue(bijouBlock)` over the full `bijou-block/1` object including its `sourceHash` | `sha256:` + 64 hex | Yes for DX-044–046 debug summary and VISOR bundle witnesses | `GraphqlBijouBlockDebugSummary.artifactHash`; `visor-artifact-bundle.part02.ts` |
| `sceneHash` | `hashUiSceneValue(ui-scene-ir/1 scene)` | `sha256:` + 64 hex | Yes | `GraphqlBijouBlockDebugSummary.sceneHash` in `packages/bijou/src/core/graphql-bijou-block.part01.ts`; assigned via `hashUiSceneValue(scene)` in `packages/bijou/src/core/ui-scene-lowering.ts` |
| `summaryHash` | `hashUiSceneValue({ ...body, summaryHash: undefined })` — self field omitted from the hashed object | `sha256:` + 64 hex | Yes for debug-summary identity in oracle fixtures | `packages/bijou/src/core/graphql-bijou-block.part04.ts` |
| Surface / layout hashes in lower-mode facts | Surface cell grid via `hashUiSceneSurface` / related scene hashes | Adapter Bloom evidence | **Not** a portable Scene IR digest input | `ui-scene-canonical.ts`; DX-044 terminal proof |

_Table 1. Digest inventory. Dual-compile must declare which of these are byte-equal vs semantically compared before flyingrobots/wesley-ui#11. The VISOR authoring-text hash and the DL-038 planned SDL-byte digest are different encodings._

Whitespace- or comment-only SDL edits: DX-044 requires the **block artifact hash and scene hash** to stay stable when source maps use semantic anchors (not line/column). That stability is an oracle law for dual-compile of the TS frontend's normalized artifact; it is **not** a claim that raw SDL-byte hashes are stable.

## bijou-block/1 artifact fields

Version constant: `BIJOU_BLOCK_ARTIFACT_VERSION = "bijou-block/1"` (`packages/bijou/src/core/graphql-bijou-block.part01.ts`).

| Field | Encoding / shape | In artifact hash input? | Must remain unchanged? | Citation |
| --- | --- | --- | --- | --- |
| `artifactVersion` | string const `bijou-block/1` | Yes | Yes | `packages/bijou/src/core/graphql-bijou-block.part01.ts` `BijouBlockArtifact` |
| `id` | string block identity | Yes | Yes | same |
| `component` | string | Yes | Yes | same |
| `sourceTypeName` | string GraphQL type name | Yes | Yes | same |
| `sourceName` | string; default `inline.graphql`; no absolute paths | Yes | Yes (semantics: relative/neutral name) | DX-044 Source Map Posture; `CompileGraphqlBijouBlockOptions` in `part01.ts` |
| `sourceHash` | `sha256:` + 64 hex from `hashUiSceneValue(body)` | Yes (field present on hashed object for `artifactHash`) | Yes as named field; **meaning** tracked in Table 1 | `packages/bijou/src/core/graphql-bijou-block.part02.ts`; `sha256-text.ts` |
| `rootNodeId` | string; GraphQL oracle always `\`${blockId}.root\`` | Yes | Yes | `compileGraphqlBijouBlock` in `packages/bijou/src/core/graphql-bijou-block.part02.ts` |
| `groups[]` | `{ id, label?, source, layout }` — `layout` always present (may be `{}`) | Yes | Yes | `BijouBlockGroup` in `part01.ts`; `layoutFor` in `part07.ts` |
| `groups[].layout` | `UiLayoutIntent` `{ x?, y?, width?, height? }` optional numbers | Yes | Yes (all-optional geometry) | `packages/bijou/src/core/ui-scene-contract.ts` `UiLayoutIntent` |
| `fields[]` | field records (below) | Yes | Yes | `BijouBlockField` in `part01.ts` |
| `fields[].fieldName` | string | Yes | Yes | same |
| `fields[].nodeId` | string | Yes | Yes | same |
| `fields[].groupId` | optional string | Yes | Yes | same |
| `fields[].graphqlType` | string | Yes | Yes | same |
| `fields[].source` | semantic anchor string (type/field grammar) | Yes | Yes | DX-044; `part02.ts` / `part06.ts` source assignment |
| `fields[].layout` | `UiLayoutIntent` — always present (may be `{}`) | Yes | Yes | `layoutFor` in `part07.ts` |
| `fields[].text` | `UiTextRef` literal or i18n `{ kind, value/key, fallback? }` | Yes | Yes | `UiTextRef` in `ui-scene-contract.ts` |
| `fields[].style` | optional `UiStyleRef` token refs | Yes | Yes | `UiStyleRef` in `ui-scene-contract.ts` |
| `fields[].action` | optional `{ id, command, keybindings[] }` | Yes | Yes | `BijouBlockFieldAction` in `part01.ts` |
| `fields[].binding` | optional binding; default `targetProperty` is `'text'` when directive omits it | Yes | Yes | `bindingFor` in `part07.ts` |
| `targetProfiles` | `UiTargetProfile[]` (see Nested hashed types) | Yes | Yes | `packages/bijou/src/core/ui-scene-target-profile.ts` |

_Table 2. `bijou-block/1` fields. Omitting or reordering keys in canonical JSON would change digests; key sort is part of the encoder, not an authored field. Array order of `groups[]` / `fields[]` / `targetProfiles[]` is significant._

## ui-scene-ir/1 scene fields

Version constant: `UI_SCENE_IR_VERSION = "ui-scene-ir/1"` (`packages/bijou/src/core/ui-scene-contract.ts`).

| Field | Encoding / shape | In scene hash input? | Must remain unchanged? | Citation |
| --- | --- | --- | --- | --- |
| `irVersion` | `ui-scene-ir/1` | Yes | Yes | `UiSceneIr` in `ui-scene-contract.ts` |
| `id` | string | Yes | Yes | same |
| `sourceHash` | string (carried from block / authoring claim; Bijou form `sha256:` + 64 hex) | Yes | Yes as field; see Table 1 for meaning | same |
| `rootNodeId` | string | Yes | Yes | same |
| `nodes[]` | `UiNode` records; **array order significant** | Yes | Yes | same |
| `nodes[].id` | string; unique | Yes | Yes | `UiNode.id` in `packages/bijou/src/core/ui-scene-contract.ts`; uniqueness enforced as `duplicate-node-id` in `packages/bijou/src/core/ui-scene-validation.ts` |
| `nodes[].kind` | enum: box, text, image, group, list, table, custom, markdown | Yes | Yes | `UiNodeKind` in `packages/bijou/src/core/ui-scene-contract.ts` |
| `nodes[].role` | optional string | Yes | Yes | `ui-scene-contract.ts` |
| `nodes[].component` | optional string | Yes | Yes | `ui-scene-contract.ts` |
| `nodes[].parentId` / `children` | optional graph edges; `children` array order significant | Yes | Yes | `ui-scene-contract.ts` |
| `nodes[].layout` | optional `UiLayoutIntent` | Yes | Yes | `ui-scene-contract.ts` |
| `nodes[].text` | optional `UiTextRef` | Yes | Yes | `ui-scene-contract.ts` |
| `nodes[].style` | optional `UiStyleRef` | Yes | Yes | `ui-scene-contract.ts` |
| `nodes[].actions` | optional action id list; array order significant | Yes | Yes | `ui-scene-contract.ts` |
| `nodes[].state` | optional `{ checked?: boolean }` | Yes | Yes; absent-by-default keeps bytes stable | `UiNodeState` in `ui-scene-contract.ts` |
| `nodes[].metadata` | optional `Record<string, unknown>` — GraphQL oracle always writes keys on root/group/field (Table 3b) | Yes | Yes (contents are authored facts when present) | `ui-scene-contract.ts`; writers in `part03.ts` / `part06.ts` / `part07.ts` |
| `bindings[]` | binding records; array order significant | Yes | Yes | `UiBinding` in `ui-scene-contract.ts` |
| `actions[]` | action records; array order significant | Yes | Yes | `UiAction` in `ui-scene-contract.ts` |
| `tokenUses[]` | `{ nodeId, slot, token }` | Yes | Yes | `UiTokenUse` |
| `i18nUses[]` | `{ nodeId?, actionId?, key }` | Yes | Yes | `UiI18nUse` |
| `sourceMap[]` | `{ nodeId, source }` | Yes | Yes | `UiSourceMapEntry` |
| `targetProfiles[]` | profiles | Yes | Yes | `ui-scene-target-profile.ts` |
| `portability` | GraphQL oracle **always** sets `{ level: 'portable' }` | Yes | Yes when present; always present on oracle path | `lowerBijouBlockToUiScene` in `part03.ts` |

_Table 3. `ui-scene-ir/1` fields that feed `hashUiSceneValue` / dual-compile scene equality._

Related receipt version `ui-scene-receipt/1` is a **Bloom / witness** envelope, not Scene IR content. Treat receipt schema drift as endpoint evidence law (flyingrobots/wesley-ui#4), not as a change to Scene IR digests.

## GraphQL oracle always-on fills

The GraphQL → `bijou-block/1` → `ui-scene-ir/1` path always writes the following concrete values (not merely “optional families”). F1 JSON that matches Tables 2–3 but skips these fills will miss DX-044–046 hashes.

| Always-on fill (exact shape) | Where | Citation |
| --- | --- | --- |
| `rootNodeId = \`${blockId}.root\`` (always; not taken from SDL) | Artifact + scene `rootNodeId` | `compileGraphqlBijouBlock` in `packages/bijou/src/core/graphql-bijou-block.part02.ts` |
| `portability: { "level": "portable" }` | Scene root | `lowerBijouBlockToUiScene` in `packages/bijou/src/core/graphql-bijou-block.part03.ts` |
| Root `metadata`: `{ "artifactVersion": "<bijou-block/1>", "sourceTypeName": "<GraphQL type>" }` | Root `UiNode` | `part03.ts` (root node construction) |
| Group `metadata`: always `{ "graphqlGroup": "<group.id>" }`; plus `"label"` when `@bijouGroup` supplies `label:` | Group nodes | `metadataForGroup` in `packages/bijou/src/core/graphql-bijou-block.part06.ts` |
| Field `metadata`: always `{ "graphqlField": "<fieldName>", "graphqlType": "<graphqlType>" }` | Field nodes | `nodeForField` in `packages/bijou/src/core/graphql-bijou-block.part07.ts` |
| Field `source` string: `` `${sourceName}#type.${typeName}.field.${fieldName}` `` | Artifact field + `sourceMap[]` | `bijouBlockFieldFor` in `part06.ts` |
| Group `source` string: `` `${sourceName}#type.${typeName}.group.${id}` `` | Artifact group + `sourceMap[]` | `groupsFor` in `part06.ts` |
| Field `text`: always `{ "kind": "i18n", "key": "…", "fallback": "…" }` — `@bijouI18n` is required on every text field | Artifact fields / scene `text` / `i18nUses` | `requireDirective(field, 'bijouI18n')` in `part06.ts` |
| Action (when `@bijouAction` present): `label` copied from field `text`; `targetNodeId` = field `nodeId` | `actions[]` | `part03.ts` |
| `layout` always present on groups and fields (object may be `{}`) | Artifact groups/fields | `layoutFor` in `part07.ts` |
| Binding `targetProperty` defaults to `"text"` when `@bijouBind` omits it | Bindings | `bindingFor` in `part07.ts` |
| `targetProfiles`: single `{ "kind": "bijou-terminal", "cols": <n>, "rows": <n> }` (`@bijouTarget` required; only `bijou-terminal` accepted) | Scene / artifact `targetProfiles[]` | `targetProfilesFor` in `part07.ts`; `ui-scene-target-profile.ts` |

_Table 3b. Oracle always-on fills with transcribed JSON keys and source-anchor grammar. Dual-compile that only mirrors “optional” rows in Tables 2–3 will diverge._

## Nested hashed types

| Type | Hashed members | Citation |
| --- | --- | --- |
| `UiTargetProfile` | Discriminated `kind`; `bijou-terminal` / packed-cells: `cols`, `rows`; Geordi browser/image: `width`, `height`; optional `requires[]`, `claims[]` | `packages/bijou/src/core/ui-scene-target-profile.ts` |
| `UiBinding` | `id`, `targetNodeId`, `targetProperty`, `source.kind`, `source.path`, optional `when` | `ui-scene-contract.ts` |
| `UiAction` | `id`, `command`, optional `label` (`UiTextRef`), `keybindings[]`, `targetNodeId` | same |
| `UiStyleRef` | optional `fg`/`bg`/`border` `{ token }`, `modifiers[]` | same |
| `UiTextRef` | literal `{ kind: 'literal', value }` or i18n `{ kind: 'i18n', key, fallback? }` | same |
| `UiLayoutIntent` | optional `x`, `y`, `width`, `height` | same |
| Debug summary identity | `summaryVersion`, `artifactId`, `artifactHash`, `sceneHash`, maps, aggregated id lists, `lowerModes[]`, then `summaryHash` (omit-self) | `GraphqlBijouBlockDebugSummary` in `part01.ts`; `part04.ts` |

_Table 3c. Nested types whose members participate in digests when present._

## Canonical encoding and hash membership

| Rule | Must remain unchanged? | Citation |
| --- | --- | --- |
| Object keys sorted lexicographically by UTF-16 code unit before `JSON.stringify` | Yes | `packages/bijou/src/core/stable-json.ts` |
| `JSON.stringify` is compact (no pretty-print whitespace) | Yes | same (`JSON.stringify(normalized)` with no space arg) |
| Array element order is significant (`nodes[]`, `fields[]`, `groups[]`, `bindings[]`, `actions[]`, `children[]`, …); sorting those arrays changes digests | Yes | same (`value.map` preserves order) |
| `undefined` properties omitted; `null` retained | Yes | same |
| Non-finite numbers rejected; `-0` normalized to `0` | Yes | same |
| Top-level `undefined` rejected | Yes | same |
| Hash algorithm: SHA-256 over UTF-8 text of canonical JSON; result string is `sha256:` + 64 lowercase hex | Yes | `packages/bijou/src/core/sha256-text.ts`; `hashStableJson` |
| Contract label (e.g. `"ui-scene-ir/1"`) is passed into `normalizeStableJson` for error text only; it is **not** a JSON member of the hashed value | Yes until an explicit contract split | `stable-json.ts`; `ui-scene-canonical.ts`; `part02.ts` |
| No absolute paths in `source` / `sourceName` | Yes | DX-044 |
| Semantic source anchors (type/field), not line/column, for first-slice maps | Yes for DX-044–046 oracle stability | DX-044 Source Map Posture |

_Table 4. Encoder and membership rules. Changing key sort, array order, compact stringify, or digest alphabet breaks byte-equal dual-compile unless #11 adopts a versioned comparator. The contract label row is not a hashed JSON field._

## Source maps and debug facts (DX-044–046)

| Fact family | Where it lives | Must remain unchanged for oracle? | Citation |
| --- | --- | --- | --- |
| Field → node source anchors | `bijou-block/1` field `source`; `ui-scene-ir/1` `sourceMap[]` | Yes | DX-044; `GraphqlBijouBlockDebugSummary.sourceMap` in `part01.ts` |
| Group debug facts | `graphql-bijou-block-debug/1` `groups[]` | Yes for debug summary hash | `GraphqlBijouBlockDebugGroupFact` |
| Field debug facts (i18n, tokens, action, binding ids) | debug summary `fields[]` | Yes | `GraphqlBijouBlockDebugFieldFact` |
| Aggregated `i18nKeys`, `tokenRefs`, `actionIds`, `bindingIds` | debug summary | Yes | debug summary interface in `part01.ts` |
| `summaryHash` omit-self | hashed body excludes own `summaryHash` | Yes | `part04.ts` |
| Terminal `cellSourceMap` | DX-044 lowering proof `cellSourceMap` entries (node → cell) | Yes for terminal proof identity; **not** a Scene IR wire field | `packages/bijou/src/core/ui-scene-lowering.ts` |
| Lower-mode rows / surface hashes | debug `lowerModes[]` | Yes for terminal proof identity; not Scene IR wire | DX-044 / DX-045 |
| Group layout and labels from `@bijouGroup` | groups on artifact → group nodes | Yes as authored facts | DX-045 |
| DOGFOOD fixture path identity | DX-046 fixture | Yes as corpus identity for freeze (#9) | DX-046; `examples/docs/fixtures/graphql/navigation-list.graphql` |

_Table 5. Debug and source-map facts used by the landed GraphQL proof chain._

## Fixture and design citations

| Path / record | Role |
| --- | --- |
| `flyingrobots/bijou` `examples/docs/fixtures/graphql/navigation-list.graphql` | Live SDL fixture used in compiler tests and #531 narrative |
| [`docs/oracle/dx-044-046-fixture-corpus.md`](../oracle/dx-044-046-fixture-corpus.md) | T1 freeze: SDL-byte SHA-256 of that fixture plus DX-044/045 named-not-on-disk rows (flyingrobots/wesley-ui#9) |
| Archive DX-044 / DX-045 / DX-046 under Bijou book corpus (read via `scripts/read-documentation.ts`) | Landed proof law: flow, hash stability, source maps, groups, DOGFOOD fixture |
| `packages/bijou/src/core/ui-scene-contract.ts` | Normative `ui-scene-ir/1` TypeScript shape |
| `packages/bijou/src/core/ui-scene-target-profile.ts` | Normative `UiTargetProfile` / portability shapes |
| `packages/bijou/src/core/graphql-bijou-block.part01.ts` | Normative `bijou-block/1` and debug summary shapes |
| `packages/bijou/src/core/graphql-bijou-block.part02.ts`–`part08.ts` | Compile, lower-to-scene, layout/binding defaults, metadata |
| `packages/bijou/src/core/stable-json.ts` / `ui-scene-canonical.ts` | Canonicalization and hash |
| `packages/bijou/src/core/sha256-text.ts` | `sha256:` + hex alphabet |
| `packages/bijou/src/core/ui-scene-lowering.ts` | Terminal `cellSourceMap` |
| `packages/bijou/src/core/visor-artifact-bundle.part0*.ts` | Bundle hash cross-checks (artifact, scene, source text) |
| `docs/design/DL-038-wesley-boundary.md` | Wesley pin, CLI hash field, planned digest split |
| `docs/design/DL-050-bijou-scene-hexagon-role.md` | Dual-compile / no silent encoding drift |

_Table 6. Immutable citation set for “must remain unchanged” rows above._

## Open gaps

| Gap | Why it is open | Not answered here |
| --- | --- | --- |
| Compound Eye / ommatidium companion field map (Q6) | Local Compound hierarchy unverified; outside container flyingrobots/wesley-ui#15 | Full Compound contract |
| Exact frozen byte corpus pins | Closed by flyingrobots/wesley-ui#9: [`docs/oracle/dx-044-046-fixture-corpus.md`](../oracle/dx-044-046-fixture-corpus.md) | Dual-compile harness (F2 / flyingrobots/wesley-ui#11) |
| Whether dual-compile requires byte identity on `sourceHash` vs only on `sceneHash` / `artifactHash` after digest rename | Closed for F2 by flyingrobots/wesley-ui#11: byte-equal on all three (`sourceHash`, `artifactHash`, `sceneHash`) under the inventory `sha256:` alphabet; see [`docs/dual-compile-parity.md`](../dual-compile-parity.md). Soft/versioned comparator deferred | DL-038 rename reconciliation remains separate |
| Geordi packed-cell / browser receipt field parity vs Scene IR | Endpoint evidence, not IR digest membership | flyingrobots/wesley-ui#6 residuals matrix |
| Whether `metadata` on `UiNode` has a closed schema in v1 | Contract allows `Record<string, unknown>`; oracle always-on keys listed in Table 3b, not a closed product schema | Inventing a metadata schema |
| Line/column source maps in later profiles | First slice forbids them for hash stability; future profile may add with versioning | Changing v1 |

_Table 7. Gaps listed without inventing answers. Aperture: unread Compound sources and any private Geordi notes not in the public Bijou tree._

## Evidence for flyingrobots/wesley-ui#7

| Acceptance check | Result |
| --- | --- |
| Inventory covers scene digest inputs, block artifact fields, source maps/debug facts used by DX-044–046 | Tables 1–5 (incl. 3b/3c); `cellSourceMap` in Table 5 |
| Each must-remain-unchanged row cites fixture or design path | Tables 1–6 (concrete paths; `same` only within a table that already named the path) |
| Open gaps listed without inventing answers | Table 7 |

_Table 8. Issue acceptance mapping._

## Appendices

### Colophon

Written 2026-12-12 against Bijou contract sources at commit `21ec943e107cbbbc3aa574309aee210e9758050d`, and archived DX-044–046 text via `scripts/read-documentation.ts`, for flyingrobots/wesley-ui#7. Repaired 2026-12-12 for Baker Street findings F-1–F-8 (flyingrobots/wesley-ui#23). Agent-authored research inventory. Formatted for `MARKDOWN.md` / `wide-md`.
