---
id: ADR-wesley-ui-compiler-boundary
title: Wesley owns the portable UI compile boundary
type: decision
status: accepted
date: 2026-12-10
scope: architecture-only
ratification: owner-adoption-pending
related:
  - RFC-wesley-ui-scene-hexagon.md
  - ADR-wesley-ui-identity-and-expansion.md
  - ADR-wesley-ui-evidence-and-conformance.md
  - ADR-wesley-ui-bud-garden.md
  - ../../GLOSSARY.md
---

# ADR: Wesley owns the portable UI compile boundary

**Disposition: Accept Option A of the [WUI Bloomin' Onion RFC](./RFC-wesley-ui-scene-hexagon.md).** The accepted-status record is prepared for owner adoption and does not assert that it has been committed or ratified in any repository. Vocabulary: see [`GLOSSARY.md`](../../GLOSSARY.md).

## Context

DX-042 and DX-043 proposed a shared portable UI scene contract and Wesley compilation; DX-044 through DX-046 landed a narrower Bijou GraphQL-to-Block-to-Scene proof. Retaining the local parser indefinitely would create a second SDL authority. Moving all product behavior to Wesley would create a framework rather than a compiler.

## Decision

1. **WUI** (`wesley-ui`) is the logical authority for GraphQL/UI SDL parsing through Wesley, normalization, profile application, common IR validation and canonical artifact emission; its physical distribution is not decided.
2. Bijou, Geordi, Compound and Lumen retain domain meaning and independently owned target Bloom (lowering); Bunny owns shared math and never UI semantics; VISOR owns coordination, not implementation authority.
3. Domain declarations and deterministic validation hooks remain explicit, versioned inputs owned by their respective products; the compiler must not import product runtimes or discover ambient plugins. Bud contracts may arrive as pinned Garden resolution outputs (see [Bud Garden ADR](./ADR-wesley-ui-bud-garden.md)).
4. Runtime consumers depend on the portable contract, not on linking the compiler; products are not required to depend on one another, and existing explicitly justified dependencies such as Lumen on Geordi remain allowed.
5. `ui-scene-ir/1` and `bijou-block/1` remain the initial compatibility targets; existing encoding and digest semantics cannot be changed silently. A Bijou Block may be a Bud without ceasing to be a Bijou Block.
6. Bijou's custom compiler remains the oracle until the evidence gates in the [conformance ADR](./ADR-wesley-ui-evidence-and-conformance.md) have passed; retirement requires separate migration authorization.

## Rejected alternatives

- Making Bijou's temporary constrained SDL frontend the permanent common compiler would subordinate other products to Bijou's dialect.
- Making Wesley a renderer or universal component runtime would entangle compilation with presentation and execution authority.
- Replacing product contracts with a common Block superclass would erase independent domain meaning without establishing compatibility.

## Consequences

The first engineering slice is a profile and conformance contract, not a new runtime. Packaging, language bindings and shared versus namespaced directives require a separate bounded design. A future adapter may reject a scene whose requirements it does not support; portable does not mean universally renderable. A Garden entry is a semantic contract for compile inputs, not a claim that every Bloom target can realize every Bud.

## Acceptance boundary

Accept the ownership law, not a repository creation, implementation, release or migration. The current RFC and ADRs may be adopted together after owner review; Compound's exact local source mapping must be reconciled before its implementation profile is accepted.

## References

- [DX-042 archive](https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0138-dx-042-shared-ui-scene-ir-and-bijou-render-target.tex)
- [DX-043 archive](https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0139-dx-043-portable-bijou-blocks-and-multi-endpoint-ir.tex)
- [VISOR constellation](https://github.com/flyingrobots/visor/blob/ec13b155a9d83967dce23be6a739117bf69aeb58/README.md)
- [GLOSSARY](../../GLOSSARY.md)
