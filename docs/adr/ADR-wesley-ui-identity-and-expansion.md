---
id: ADR-wesley-ui-identity-and-expansion
title: Atomicity is relative; lowering preserves authored identity
type: decision
status: accepted
date: 2026-12-10
scope: architecture-only
ratification: owner-adoption-pending
related:
  - RFC-wesley-ui-scene-hexagon.md
  - ADR-wesley-ui-compiler-boundary.md
  - ADR-wesley-ui-bud-garden.md
  - ../../GLOSSARY.md
---

# ADR: Atomicity is relative; lowering preserves authored identity

**Disposition: Accept contextual recursive expansion (the Bloomin' Onion) and reject mutation of the canonical Scene IR during lowering.** The accepted-status record is prepared for owner adoption and does not assert that it has been committed or ratified in any repository. Vocabulary: see [`GLOSSARY.md`](../../GLOSSARY.md).

## Context

A semantic Button can be a string, decorated primitive tree, animated control or HTML. A composite can itself be a single opaque unit to its parent. A permanent Atom/Composite type split would confuse authored identity with one particular representation. Treating density, motion and endpoint as mutually exclusive variants would repeat the same mistake in settings. The recursive expansion pattern under `LoweringSettings` is the **Bloomin' Onion**: same Bud, different Bloom.

## Decision

1. A **Bud** is a semantic compositional unit; Atom and Composite are relative observations of a Bud at a boundary, not intrinsic authored subclasses or mandatory serialized node kinds. (Earlier drafts said Brick; prefer Bud.)
2. Lowering creates a separate target **Bloom** and origin relation without mutating the canonical scene; one-to-many and many-to-one mappings must account for required semantic facts, and synthetic elements cannot manufacture authored meaning.
3. Authored occurrence identities are stable across Blooms of the same scene; derived representation IDs are scoped, deterministic and collision-checked under a versioned law, with no implicit promise of cross-scene or cross-settings representation ID stability.
4. `LoweringSettings` has four independent axes: `target`, `outputMode`, `theme` and `policy`; density, motion, contrast and accessibility are explicit constraints or preferences, not one interactivity enum.
5. The effective settings record binds defaults and every output-affecting input; execution-only choices and observations remain separate, with determinism claims limited to the evidence that establishes them.
6. Expansion must terminate within a declared resource budget or refuse; required semantics cannot be lost through summarization, chrome changes or unsupported settings.
7. Scene identity, settings identity, invocation identity, representation/output identity and evidence identity are distinct domains; preserve the existing v1 hash law and version any incompatible encoding or semantic change.

## Rejected alternatives

- Rewriting the scene for compact, thick, motion or HTML variants would turn presentation choices into authored semantic changes.
- Declaring `CompactButton`, `ThickButton` and `AnimatedButton` as required semantic subclasses would confuse Blooms with Bud meaning.
- Hashing ambient environment or execution choices into the authored scene would defeat stable content identity.

## Consequences

A single authored Button can have many receipts without having many authored identities. A static summary may expose less presentation detail while preserving references and explicitly accounting for any permitted residuals. Actual changes to actions, required behavior or meaning require a new artifact or a separately governed semantic transformation. Exact settings encoding, ID derivation and budget values remain profile implementation decisions. Relative atomicity is unchanged: Atom and Composite classify Blooms at a boundary, not authored Bud types.

## Acceptance boundary

Accept the invariants above; do not accept a wire schema, new version of `ui-scene-ir`, runtime class hierarchy or fixed numerical limit by implication. This ADR resolves the earlier open question about whether expansion mutates IR: it does not. Bloomin' Onion names the architecture pattern; it is not a CLI noun or wire tag.

## References

- [WUI Bloomin' Onion RFC — data model](./RFC-wesley-ui-scene-hexagon.md#data-model)
- [GLOSSARY](../../GLOSSARY.md)
- [Lumen ADR 0005: A scene's content identity](https://github.com/flyingrobots/lumen/blob/df5a3a146ed9869fbe63fad129efb4ee22535381/docs/adr/0005-scene-content-identity.md)
- [Profunctor page block contract](https://github.com/flyingrobots/profunctor-optics-website/blob/fe482ee1a455642941ada9b4bf59e00118132167/packages/page-contract/generated/page-blocks.md)
