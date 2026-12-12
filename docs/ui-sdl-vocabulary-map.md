---
title: Shared vs namespaced UI SDL vocabulary map (Q2)
summary: Proposed hybrid pinned map from DX-044–046 directives and Scene IR kinds to owning product authority. Awaiting maintainer merge.
type: decision
visibility: public
status: draft
created: 2026-12-12T20:00:00-08:00
related:
  - flyingrobots/wesley-ui#5
  - docs/adr/RFC-wesley-ui-scene-hexagon.md
  - docs/adr/ADR-wesley-ui-compiler-boundary.md
---

# UI SDL vocabulary map (Q2)

This map answers RFC Q2 for flyingrobots/wesley-ui#5: which UI SDL vocabulary is shared, and which stays product-namespaced. The proposed ruling is a **hybrid pinned map**. It is **awaiting maintainer merge** and does not implement a parser.

The frozen DX-044–046 corpus is Bijou-facing GraphQL with `@bijou*` directives that emit `bijou-block/1` and `ui-scene-ir/1`. Those directive *names* are Bijou's dialect. The IR *kinds* and fact families they produce are the shared port. F1 must not promote the `@bijou*` prefix into the permanent common profile.

## Proposed choice (awaiting maintainer merge)

**Hybrid pinned map.** Shared: `ui-scene-ir/1` node kinds, fact families (text, i18n, tokens, actions, bindings, source maps, target-profile *shape*), and `LoweringSettings` axes. Namespaced: product SDL directive names, Bijou Block/component identity, and target-profile `kind` strings. Product authority stays with the product that owns the name.

| Option | Consequence | Ruling |
| --- | --- | --- |
| Maximal shared | Easier portability; Bijou's dialect becomes everyone's compiler | Reject |
| Maximal namespaced | Preserves products; no common profile to compile | Reject |
| Hybrid pinned map | Matches the hexagon | **Propose** |

_Table 1. Q2 options. Sharing IR kinds without sharing Bijou directive names keeps one compile port without a Bijou monoculture._

## Pinning rule

A row is **shared** when every first-party adapter must understand the name as portable Scene IR or common fact law. A row is **namespaced** when only the owning product may define, version, and refuse it. A row is **hybrid** when a shared IR shape is authored today through a product-prefixed SDL directive: the IR kind is shared; the directive spelling is namespaced until F1 ships a profile-owned spelling.

Citations use the live Bijou oracle (read-only): `examples/docs/fixtures/graphql/navigation-list.graphql`, `packages/bijou/src/core/graphql-bijou-block.part07.ts`, and `packages/bijou/src/core/ui-scene-contract.ts`. Archived DX-044–046 text is the landed proof law (`docs/design/DX-044-graphql-authored-bijou-block-ir-proof.md` and siblings, via Bijou `scripts/read-documentation.ts`).

## SDL directives in the DX-044–046 corpus

Every directive in the frozen GraphQL fixture set is listed. Owner is the product that may change the directive's grammar. Shared-or-namespaced follows the pinning rule.

| Directive / kind | Owner | Shared or namespaced | Notes |
| --- | --- | --- | --- |
| `@bijouBlock` (`id`, `component`) | Bijou | namespaced | Product Block identity (`bijou-block/1` `id` / `component`). Not a shared authoring API. A Bijou Block may be a Bud without losing Bijou identity. |
| `@bijouTarget` | Bijou (directive name); target `kind` per product | hybrid | Corpus requires `@bijouTarget(kind:, cols:, rows:)`. Oracle GraphQL path accepts only `kind: "bijou-terminal"` today. |
| `@bijouTarget` `kind: bijou-terminal` | Bijou | namespaced | Oracle corpus target. `cols` / `rows` are Bijou terminal geometry. |
| `@bijouGroup` (`id`, `label?`, layout) | Bijou (directive); IR kind `group` is shared | hybrid | DX-045 group facts. Emits `bijou-block/1` groups and `ui-scene-ir/1` `kind: group`. |
| `@bijouText` (`id`, `group?`, layout) | Bijou (directive); IR kind `text` is shared | hybrid | Field nodes in the corpus are `kind: text`. |
| `@bijouI18n` (`key`, `fallback?`) | Shared profile law; Bijou owns this spelling | hybrid | Emits `UiTextRef` `{ kind: i18n }` and `i18nUses[]`. Fact family is shared. |
| `@bijouToken` (`fg?`, `bg?`, `border?`) | Shared profile law; Bijou owns this spelling | hybrid | Emits `UiStyleRef` token slots and `tokenUses[]`. |
| `@bijouAction` (`id`, `command`, `key?`) | Shared profile law; Bijou owns this spelling | hybrid | Actions are declarations, not authorization. Static Blooms may keep the id without an activation affordance. |
| `@bijouBind` (`id`, `kind`, `path`, `targetProperty?`, `when?`) | Shared profile law; Bijou owns this spelling | hybrid | Binding `kind` must be `state`, `query`, or `computed` (shared enum). Compile refuses other values. |

_Table 2. Bijou-facing SDL directives from DX-044–046. Hybrid rows mean: keep the IR fact; do not freeze `@bijou*` as the only way to spell it._

The DOGFOOD fixture `navigation-list.graphql` uses `@bijouBlock`, `@bijouTarget`, `@bijouGroup`, `@bijouText`, `@bijouI18n`, `@bijouToken`, `@bijouAction`, and `@bijouBind`. That is the complete directive set the frozen corpus requires explicit product authority for.

## Scene IR kinds and common fact families

These names live on `ui-scene-ir/1` (`UiNodeKind` and related records in `ui-scene-contract.ts`). They are the shared port even when the GraphQL oracle does not yet emit every kind.

| Directive / kind | Owner | Shared or namespaced | Notes |
| --- | --- | --- | --- |
| `UiNodeKind` `text` | Shared WUI / Scene IR | shared | Emitted by `@bijouText` in the corpus. |
| `UiNodeKind` `group` | Shared WUI / Scene IR | shared | Emitted by `@bijouGroup` and the artifact root. |
| `UiNodeKind` `box` | Shared WUI / Scene IR | shared | In the contract; not produced by the DX-044–046 GraphQL path. |
| `UiNodeKind` `image` | Shared WUI / Scene IR | shared | Contract only in this corpus. |
| `UiNodeKind` `list` | Shared WUI / Scene IR | shared | Contract only in this corpus. |
| `UiNodeKind` `table` | Shared WUI / Scene IR | shared | Contract only in this corpus. |
| `UiNodeKind` `custom` | Shared WUI / Scene IR | shared | Contract only; not a license to smuggle product widgets without a namespaced kind or Garden contract. |
| `UiNodeKind` `markdown` | Shared WUI / Scene IR | shared | Contract kind. Bijou terminal currently refuses requirement `ui-scene/markdown/1` unless admitted. |
| `UiTextRef.kind` `literal` \| `i18n` | Shared WUI / Scene IR | shared | |
| Binding source `state` \| `query` \| `computed` | Shared WUI / Scene IR | shared | |
| `actions[]`, `bindings[]`, `tokenUses[]`, `i18nUses[]`, `sourceMap[]` | Shared WUI / Scene IR | shared | Structural fact families. |
| `irVersion` `ui-scene-ir/1` | Shared WUI / Scene IR | shared | Versioned; silent change forbidden. |
| `artifactVersion` `bijou-block/1` | Bijou | namespaced | Product artifact profile, not a shared superclass. |

_Table 3. Portable Scene IR kinds and fact families. Adapters refuse kinds they cannot Bloom; they do not redefine them._

## Target-profile kinds

Target `kind` strings select an endpoint contract. They are product-namespaced even though the `UiTargetProfile` *envelope* (kind plus dimensions plus `requires` / `claims`) is shared shape.

| Directive / kind | Owner | Shared or namespaced | Notes |
| --- | --- | --- | --- |
| `UiTargetProfile` envelope (`kind`, dimensions, `requires`, `claims`) | Shared WUI / Scene IR | shared | Shape only. |
| `bijou-terminal` | Bijou | namespaced | DX-044–046 oracle. |
| `geordi-browser` | Geordi | namespaced | Present in the TypeScript contract and Bijou browser seam; not in the GraphQL oracle fixture. |
| `geordi-image` | Geordi | namespaced | Contract; not in the GraphQL corpus. |
| `geordi-packed-bijou-cells` | Geordi | namespaced | Contract; not in the GraphQL corpus. |
| `geordi-unity` | Geordi | namespaced | Contract; not in the GraphQL corpus. |
| `external-visual-import` | Importing product | namespaced | Contract; not in the GraphQL corpus. |
| `custom:*` | Declaring product | namespaced | Open prefix; portable does not mean universally renderable. |

_Table 4. Target-profile kinds. The GraphQL oracle only emits `bijou-terminal`; other kinds are already reserved in the shared envelope for product owners._

## Authority summary

Bijou owns `@bijou*` spellings, `bijou-block/1`, `NavigationListBlock` and other component names, and `bijou-terminal`. WUI owns the shared IR kinds, fact families, and the rule that product directive names are inputs to the profile rather than the profile itself. Geordi owns `geordi-*` target kinds. Compound Eye / Ommatidium / Facet names stay Compound-owned (Q6 unresolved; not in this corpus). Lumen scene-content identity stays Lumen-owned.

F1 may introduce profile-owned SDL names that emit the same shared IR kinds. It must not require Geordi, Compound, or Lumen to speak `@bijouBlock` or `BlockDefinition`.

## Appendices

### Colophon

Written 2026-12-12 for flyingrobots/wesley-ui#5 against Bijou `main` contract sources and the DX-044–046 fixture `navigation-list.graphql`. Agent-authored (Cursor Grok 4.6); human review and maintainer merge pending. Formatted for `MARKDOWN.md` / `wide-md`. Does not edit spine ADR/RFC ratification lines or `docs/inventory/`.
