---
title: LoweringSettings encoding and derived occurrence ID schemas (Q4)
summary: Adopted four-axis LoweringSettings digest (canonical JSON of target, outputMode, theme, policy under inventory stable-json rules, sha256: alphabet) and derived occurrence IDs scoped to scene identity, adapter/profile, and expansion path, with typed collision refusal before publish.
type: decision
visibility: public
status: accepted
created: 2026-12-11T22:14:00-08:00
related:
  - flyingrobots/wesley-ui#8
  - flyingrobots/wesley-ui#7
  - flyingrobots/wesley-ui#10
  - docs/adr/RFC-wesley-ui-scene-hexagon.md
  - docs/adr/ADR-wesley-ui-identity-and-expansion.md
  - docs/inventory/ui-scene-ir-1-and-bijou-block-1.md
  - ../../GLOSSARY.md
---

# Decision: LoweringSettings and derived occurrence IDs (Q4)

This note records the **adopted** answer to RFC Q4 for flyingrobots/wesley-ui#8: exact encoding for `LoweringSettings` and for derived occurrence IDs on the shared UI profile. It preserves the v1 hash law inventoried for flyingrobots/wesley-ui#7 and the identity domains in [ADR-wesley-ui-identity-and-expansion](../adr/ADR-wesley-ui-identity-and-expansion.md). It does not implement ID derivation (F1, flyingrobots/wesley-ui#10) and it does not promise cross-settings or cross-scene derived-ID stability.

Cite [RFC Q4](../adr/RFC-wesley-ui-scene-hexagon.md#open-questions), [RFC Settings and expansion](../adr/RFC-wesley-ui-scene-hexagon.md#settings-and-expansion), the identity ADR, and [inventory Table 4](../inventory/ui-scene-ir-1-and-bijou-block-1.md#canonical-encoding-and-hash-membership). Vocabulary: [`GLOSSARY.md`](../../GLOSSARY.md).

## Table of contents

- [Executive summary](#executive-summary)
- [Adopted choice](#adopted-choice)
- [LoweringSettings object](#loweringsettings-object)
- [Settings digest](#settings-digest)
- [Expansion budget identity fields](#expansion-budget-identity-fields)
- [Authored occurrence IDs](#authored-occurrence-ids)
- [Derived occurrence IDs](#derived-occurrence-ids)
- [Deterministic origin mapping](#deterministic-origin-mapping)
- [Collision refusal](#collision-refusal)
- [Non-claims](#non-claims)
- [Binding for F1](#binding-for-f1)
- [Evidence for flyingrobots/wesley-ui#8](#evidence-for-flyingrobotswesley-ui8)
- [Appendices](#appendices)

## Executive summary

`lower(scene, settings)` takes an explicit four-axis settings object. The settings digest hashes only those four axes after default resolution, using the same canonical JSON and `sha256:` alphabet already required for `ui-scene-ir/1`. Derived representation IDs are a different domain: they are scoped to scene identity, adapter/profile, and expansion path, checked for collisions before a Bloom may be published, and they carry **no** cross-settings stability claim.

| Option | Consequence | Ruling |
| --- | --- | --- |
| Four-axis object; digest = canonical JSON of `{target, outputMode, theme, policy}` | Matches RFC/ADR; extra output-affecting facts must bind into an axis | **Adopt** |
| Extra top-level digest fields (locale, viewport, host clock, worker count) beside the four axes | Splits identity domains; invites hashing execution-only choices into settings | Reject |
| Derived IDs scoped to `(scene identity, adapter/profile, expansion path)` | Same expansion of the same scene by the same adapter is deterministic; settings are not an ID input | **Adopt** |
| Derived IDs include settings digest | Cross-settings IDs always differ, implying a stability story this RFC forbids us to infer | Reject as a hidden stability claim |
| Collision → typed refusal before publish | Failed identity is visible; no silent rename | **Adopt** |
| Collision → rename or suffix and continue | Two nodes share a law-level identity until a later rewrite; receipts lie | Reject |

_Table 1. Q4 options. The adopted pair keeps settings identity separate from authored scene identity and from derived representation identity._

F1 cites these schemas. Numeric expansion limits stay unset here; their **fields** belong on `policy` so that when present they participate in the settings digest.

## Adopted choice

**`LoweringSettings` is the explicit object `{target, outputMode, theme, policy}`.** Density, motion, contrast, accessibility, and expansion budget live on `policy` (or as named constraints inside it), not as a fifth axis and not as an interactivity enum. Theme resolves token and typographic identity; policy constrains how those resources may be used. Required constraints win; impossible combinations fail closed, as the RFC already requires.

**The settings digest hashes the effective four-axis object** after versioned defaults are resolved. Encoder and digest alphabet are the inventory v1 rules: key-sorted canonical JSON, then SHA-256 over UTF-8, formatted `sha256:` plus lowercase hexadecimal. Settings never enter the scene digest.

**Derived occurrence IDs are scoped to `(scene identity, adapter/profile, expansion path)`.** They are deterministic under that tuple. They are **not** claimed stable across different settings digests, different scenes, or different adapters. A collision inside one publish is a typed refusal, not a successful Bloom.

These three rulings together are the Q4 exit: canonical encoding, deterministic origin mapping, and collision policy. Budget tests remain F3/F1 work against the field names recorded below.

## LoweringSettings object

The adopted v1 settings object has exactly four axes. After default resolution, those four keys are the only members of the hashed JSON object. No `settingsVersion` field is a digest input; the profile pin belongs in invocation identity and in the derived-ID `adapterProfile` field.

| Axis | JSON type | Responsibility | Digest member? |
| --- | --- | --- | --- |
| `target` | string | Endpoint and capability contract (examples: `bijou-terminal`, HTML, Geordi visual, facet text) | Yes |
| `outputMode` | string enum | Representation purpose | Yes |
| `theme` | object | Token pack, font identity, palette identity — resources to resolve, not Bloom pixels | Yes |
| `policy` | object | Chrome, motion, contrast, accessibility, expansion budget, and other realization constraints | Yes |

_Table 2. Four axes. An output-affecting locale, font, or viewport must be bound into `theme` or `policy` before hashing; it must not appear as a sibling key._

`outputMode` for the shared UI profile is one of `interactive`, `static`, `pipe`, `inspection`, matching the RFC examples. Product-specific modes (for example Bijou `accessible`) map through the adapter onto these values and/or onto `policy` constraints; they are not a silent fifth WUI axis.

`theme` and `policy` are JSON objects whose keys are sorted by the encoder. Unknown required keys refuse at preflight. Optional absent keys are omitted (`undefined` stripped) so they do not change bytes.

Execution-only choices (worker count, scheduling, host observation) stay out of this object, following the Lumen ADR 0005 split that the RFC already cites: scene and settings identity are not invocation-runtime identity.

```json
{
  "outputMode": "interactive",
  "policy": {
    "chrome": "thick",
    "expansionBudget": {
      "maxDepth": 8,
      "maxOutputSize": 1048576,
      "maxWork": 10000
    },
    "motion": "allowed"
  },
  "target": "bijou-terminal",
  "theme": {
    "fontIdentity": "terminus",
    "tokenPack": "bijou-book/1"
  }
}
```

_Listing 1. Illustrative effective `LoweringSettings` after key sort. Not a frozen fixture; F1 may pin real token and budget values._

F1 may add keys inside `theme` and `policy` as profile data; it may not add a fifth axis beside these four.

## Settings digest

The settings digest is a separate identity domain from the scene digest, the invocation identity, the output digest, and the receipt digest (RFC Identity and evidence). Dual-compile must not mix them.

| Rule | Adopted encoding | Citation |
| --- | --- | --- |
| Input object | Effective `{target, outputMode, theme, policy}` only | This decision; RFC four axes; identity ADR decision 4 |
| Key order | Object keys sorted lexicographically by UTF-16 code unit before `JSON.stringify` | Inventory Table 4 |
| `undefined` | Properties omitted; `null` retained | Inventory Table 4 |
| Numbers | Non-finite rejected; `-0` normalized to `0` | Inventory Table 4 |
| Top-level `undefined` | Rejected | Inventory Table 4 |
| Hash | SHA-256 over UTF-8 text of that canonical JSON | Inventory Table 4; Bijou `hashStableJson` / `sha256Text` |
| Alphabet | `sha256:` prefix plus lowercase hexadecimal (eight zero-padded 8-hex words, concatenated) | Bijou `packages/bijou/src/core/sha256-text.ts` |
| Normalize/error contract label | `lowering-settings/1` (error domain only; **not** concatenated into the hash and **not** a JSON field) | Distinct from `ui-scene-ir/1` so settings are not scene content |
| Defaults | Versioned, resolved, then hashed; unresolved required defaults refuse | RFC Settings and expansion |
| Scene digest membership | Settings are **not** scene digest inputs | Identity ADR decisions 3 and 7; inventory Tables 3–4 |

_Table 3. Settings digest inputs. Changing presentation-only settings must not rewrite the authored scene digest; it must change this digest when any of the four axes changes._

The contract label is not mixed into the JSON bytes in today's Bijou `hashStableJson` implementation. Naming `lowering-settings/1` keeps error text and a future explicit contract split from pretending settings are `ui-scene-ir/1` content.

Presentation-only changes (theme, compact/thick chrome, motion preference) therefore produce a new settings digest and a new invocation identity while the scene digest stays put. That is the projection law already recorded for Q5.

## Expansion budget identity fields

Expansion must terminate within a declared resource budget or refuse (identity ADR decision 6). The v1 Bijou oracle has no named budget field today; Q5 still records **Refuse** when a budget is present and exhausted.

This decision places the identity fields on `policy.expansionBudget` so F1 does not invent a sibling axis.

| Field | JSON type | Meaning | In settings digest? |
| --- | --- | --- | --- |
| `policy.expansionBudget.maxDepth` | finite number | Maximum expansion depth | Yes, when present |
| `policy.expansionBudget.maxWork` | finite number | Maximum expansion work units (adapter-defined unit, declared in the profile) | Yes, when present |
| `policy.expansionBudget.maxOutputSize` | finite number | Maximum output size (adapter-defined unit, declared in the profile) | Yes, when present |

_Table 4. Expansion budget identity fields. Absent optional fields are omitted from canonical JSON. This note does not adopt numeric defaults or a global authored-tree size cap._

When any of these fields is present, exhausting it is a typed refusal (Q5), not a truncated successful Bloom. When none is present, F1/F3 still must not silently clip; they document the refusal code and wait for an explicit budget rather than inventing a hidden default limit.

## Authored occurrence IDs

Authored occurrence IDs are the scene's `nodes[].id` values (and the unique IDs of authored actions and bindings). They are scene-digest members. Repeated references to a reusable Bud definition do not collapse distinct occurrences.

Authored IDs are stable across Blooms of the **same** scene. Lowering must not rewrite them. They are out of Q4's derived-ID schema except as origin inputs and as names that derived IDs must not collide with inside one publish.

## Derived occurrence IDs

Derived occurrence IDs name representation nodes created by expansion (Bloomin' Onion frames, synthetic chrome, adapter-only structure). They are **not** authored scene content and are **not** scene digest inputs.

### Scope tuple

Each derived ID is a deterministic function of this tuple only:

| Scope field | What it binds | Notes |
| --- | --- | --- |
| Scene identity | Pair `(scene.id, sceneHash)` | `sceneHash` is `hashUiSceneValue(scene)` under inventory rules, so a recycled `id` with different content cannot reuse derived IDs |
| Adapter/profile | Versioned lowerer pin | Example shape: product + target + IR/profile versions. F1 picks the exact pin string; it must change when expansion grammar changes |
| Expansion path | Ordered stable path from an authored occurrence through expansion frames | Adapter-owned token vocabulary; order is significant; do **not** sort the path array |

_Table 5. Derived-ID scope. Settings digest is **not** a scope field. No cross-settings stability is claimed or inferred._

```mermaid
flowchart LR
  scene["Scene identity"] --> authored["Authored occurrence IDs"]
  scene --> derived["Derived occurrence IDs"]
  adapter["Adapter / profile"] --> derived
  path["Expansion path"] --> derived
  scene --> invocation["Invocation identity"]
  settings["Settings digest"] --> invocation
  adapter --> invocation
```

_Figure 1. Identity domains. Derived IDs share scene identity with authored IDs but add adapter/profile and expansion path. Settings belong to invocation identity, not to derived-ID scope._

Settings can change the expansion tree, which changes paths, which changes IDs as a consequence of different paths—not because settings are hashed into the ID.

### Expansion path

An expansion path is a JSON array of objects, in expansion order, that uniquely locates the derived node under one adapter's grammar.

| Segment field | JSON type | Meaning |
| --- | --- | --- |
| `originId` | string | Authored occurrence ID this frame expands |
| `slot` | string | Stable slot name or ordinal token in that adapter's expansion grammar (`children.0`, `chrome.focus-ring`, …) |

_Table 6. One path segment. Additional adapter-private keys are forbidden on v1 segments so two implementations of the same profile hash the same path._

Path arrays keep authored order. Encoder key-sort applies **inside** each segment object (`originId` then `slot` after sort), not across the array.

### Derived-ID digest input

The derived ID string is the same `sha256:` alphabet as the settings digest, over canonical JSON of:

| Key | Value |
| --- | --- |
| `adapterProfile` | Adapter/profile pin string |
| `expansionPath` | Path array as above |
| `kind` | Constant `derived-occurrence/1` |
| `sceneHash` | Scene digest string |
| `sceneId` | Scene `id` string |

_Table 7. Derived-ID hash membership. Keys sort as `adapterProfile`, `expansionPath`, `kind`, `sceneHash`, `sceneId`. Normalize/error contract label: `derived-occurrence/1`._

```json
{
  "adapterProfile": "bijou-terminal@ui-scene-ir/1",
  "expansionPath": [
    {"originId": "field:submit", "slot": "bloom:control"},
    {"originId": "field:submit", "slot": "chrome:focus-ring"}
  ],
  "kind": "derived-occurrence/1",
  "sceneHash": "sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "sceneId": "navigation-list"
}
```

_Listing 2. Illustrative derived-ID input. The `sceneHash` value is a placeholder, not a fixture pin._

Same tuple ⇒ same derived ID. Different adapter, different scene identity, or different path ⇒ different ID. Different settings with the **same** tuple **may** yield the same ID string; consumers must not treat that equality as a stability guarantee across settings.

## Deterministic origin mapping

Every derived node carries an origin relation to one or more authored occurrence IDs. One authored node may map to many representation nodes; one compact summary may account for many authored nodes. Synthetic decorations carry provenance and no independent authored action authority (RFC data model; identity ADR decision 2).

The origin map is a function of the same scope tuple as the derived ID: scene identity, adapter/profile, expansion path. It is recorded on the Bloom / lowering receipt, not written back into Scene IR. Lowering never mutates the canonical scene.

Required semantic facts of the authored origins must be accounted for. Coverage failure is a typed refusal (Q5 origin-coverage row), not a derived-ID rewrite.

## Collision refusal

Before a lowerer publishes a successful Bloom (artifact + lowering receipt), it checks identity uniqueness in that publish:

1. Every derived ID is unique among derived IDs in the Bloom.
2. No derived ID equals an authored occurrence ID that the origin map still names in the same ID namespace.
3. No two expansion paths in the same publish hash to the same derived ID.

On any hit: **typed refusal**, no successful publication, evidence records the colliding IDs and paths. The lowerer must not suffix, rehash-with-salt, or otherwise rename to force uniqueness. A collision is a grammar or scoping bug, not a presentation residual.

Duplicate **authored** IDs remain a scene-validation refusal (`duplicate-node-id` and kin) before lowering, as inventoried.

## Non-claims

This decision does not implement derivation code, freeze fixture bytes, or authorize a compiler package.

It does **not** claim:

- Cross-settings derived-ID stability (forbidden inference; RFC data model).
- Cross-scene derived-ID stability from matching labels or content hashes.
- Cross-adapter derived-ID stability.
- That every combination of the four axes is supported (unsupported combinations refuse).
- Numeric expansion defaults.
- A new `ui-scene-ir/2` or a settings field on the scene object.

Bijou's current `UiSceneLoweringOptions` (`lowerMode`, `tokenColors`, `supportedRequirements`) is an oracle implementation detail. F1 maps those facts into the four axes (or into preflight, not into the digest) rather than treating the TypeScript options object as the WUI schema.

## Binding for F1

F1 (flyingrobots/wesley-ui#10) cites this note for:

- Constructing effective `{target, outputMode, theme, policy}` and hashing it with inventory encoder rules and the `sha256:` alphabet.
- Emitting derived IDs from Table 7 inputs.
- Origin maps that do not mutate Scene IR.
- Collision checks that refuse before publish.

F1 does not get to add digest keys, promise cross-settings ID equality, or rename on collision. Profile pin strings and concrete `theme` / `policy` key sets for the first emitters may be filled as implementation data so long as they remain inside the four axes and the scope tuple.

## Evidence for flyingrobots/wesley-ui#8

| Acceptance check | Where it is recorded |
| --- | --- |
| Settings digest inputs listed | Tables 2–4 |
| Derived ID scoping rule stated (scene, adapter/profile, expansion path) | Table 5 and Figure 1 |
| Collision refusal behavior stated | Collision refusal |
| Canonical encoding | Table 3 (settings) and Table 7 (derived IDs) |
| Deterministic origin mapping | Deterministic origin mapping |
| Expansion budget identity fields | Table 4 |
| Out of scope: F1 implementation; cross-scene stability promises | Non-claims; Binding for F1 |

_Table 8. Issue acceptance mapping._

Those rows are the Q4 schemas F1 must cite; they are not an implementation grant.

## Appendices

### Glossary (this note)

| Term | Meaning here |
| --- | --- |
| Effective settings | Four-axis object after versioned default resolution, immediately before hashing |
| Settings digest | `sha256:` identity of effective settings |
| Authored occurrence ID | Scene-owned identity; scene digest member |
| Derived occurrence ID | Representation identity; scoped tuple in Table 5 |
| Expansion path | Ordered adapter slots from an authored origin to a derived node |
| Publish | Returning a successful Bloom plus lowering receipt |

_Table 9. Terms used in this decision. Everyday WUI vocabulary remains in `GLOSSARY.md`._

### Prior art

| Source | What this decision takes |
| --- | --- |
| [Identity ADR](../adr/ADR-wesley-ui-identity-and-expansion.md) | Four axes; authored vs derived domains; no implicit cross-settings representation-ID stability; budget-or-refuse |
| [RFC Settings and expansion](../adr/RFC-wesley-ui-scene-hexagon.md#settings-and-expansion) | Axis responsibilities; independent axes; finite expansion limits |
| [Q3 inventory](../inventory/ui-scene-ir-1-and-bijou-block-1.md) | Canonical JSON rules and SHA-256 membership that settings and derived-ID hashes must reuse |
| [Q5 residuals matrix](../residuals-refusal-matrix.md) | Expansion-budget exhaustion refuses; presentation-only settings must not rewrite the scene digest |
| Lumen ADR 0005 | Content identity distinct from render/execution settings |

_Table 10. Citations. No repository tests were executed for this docs-only decision._

### Colophon

Written 2026-12-11 for flyingrobots/wesley-ui#8 against wesley-ui `origin/main` (RFC 0.2.1 adopted, Q3 inventory present) and Bijou `sha256-text.ts` alphabet. Agent-authored (Cursor Grok 4.6); human editorial review still pending. Formatted for `MARKDOWN.md` / `wide-md`. Does not edit spine ADR/RFC files or `docs/inventory/`.
