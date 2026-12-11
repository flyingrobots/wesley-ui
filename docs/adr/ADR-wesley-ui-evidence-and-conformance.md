---
id: ADR-wesley-ui-evidence-and-conformance
title: Portable claims are scoped evidence, and migration is earned
type: decision
status: accepted
date: 2026-12-10
scope: architecture-only
ratification: owner-adoption-pending
related:
  - RFC-wesley-ui-scene-hexagon.md
  - ADR-wesley-ui-compiler-boundary.md
  - ADR-wesley-ui-identity-and-expansion.md
  - ADR-wesley-ui-bud-garden.md
  - ../../GLOSSARY.md
---

# ADR: Portable claims are scoped evidence, and migration is earned

**Disposition: Accept explicit capability admission, scoped evidence and fixture-gated migration.** The accepted-status record is prepared for owner adoption and does not assert that it has been committed or ratified in any repository. Vocabulary: see [`GLOSSARY.md`](../../GLOSSARY.md).

## Context

The landed Bijou proofs already bind SDL, intermediate artifacts, scene facts, terminal output and debug evidence. Geordi's endpoint design distinguishes shared structural evidence from target-specific claims. A port is not portable simply because it can emit a receipt or because a second product wraps the first product's renderer. Garden-distributed Buds carry conformance fixtures as part of their semantic contract; those fixtures feed the same evidence posture.

## Decision

1. Compilation, structural correspondence, target Bloom (lowering) and actual host observations are separately scoped claims; reuse existing evidence envelopes where sufficient and bind any extension under a versioned contract.
2. A lowerer must preflight declared requirements, validate effective settings and account for semantic obligations through an origin relation; unsupported requirements or invalid expansion yield typed refusal, not a successful degraded result.
3. Optional residuals require explicit policy permission, named loss and bounded claims; preserving an action reference is not granting the authority to execute it, and static output is not interactive evidence.
4. A receipt binds actual admitted inputs, applicable identities, outcome and claims; it does not establish authorization, correctness by assertion or host effects that have not been separately observed.
5. The immutable DX-044/045/046 fixture corpus is the first migration oracle: compare canonical bytes/hashes wherever the contract promises them, and permit a different comparison only through a pinned, explicitly reviewed compatibility law. Garden-supplied Bud conformance fixtures, when present, are additional pinned inputs—not substitutes for the oracle corpus.
6. Require independent endpoint consumption of the same canonical scene, scoped structural equivalence, negative fixtures, release/replay compatibility and a tested rollback before parser retirement; a wrapper around the original lowerer is not independent proof.
7. No golden regeneration may conceal a discrepancy, and no unsupported capability may be inferred from an upstream claim or another adapter's success. A Bud's Garden entry listing target requirements does not prove that every listed target can Bloom it.

## Minimum evidence gates

| Gate | Required evidence |
| --- | --- |
| Compile parity | Same frozen corpus, pinned versions, intermediate Block and Scene IR compatibility, source/debug correspondence. |
| Refusal and limits | Malformed input, duplicate IDs, dangling references, unsupported requirements/settings, expansion budget and origin coverage failures. |
| Projection law | Unchanged authored digest under presentation-only settings; explicit Bloom mappings and residual accounting. |
| Independent endpoint | Separate product lowerer consumes the same scene; compare required structural claims, not unlike output bytes. |
| Authority boundary | Static actions remain declarations; actual host dispatch requires separately established authority. |
| Migration and rollback | Reviewable evidence, compatible release/replay behavior, and a demonstrated way to return to the prior compiler until authorized retirement. |
| Garden fixtures (when used) | Pinned Bud contract digests and conformance fixtures resolve offline; compile inputs match the resolved set. |

## Rejected alternatives

- Counting matching screenshots or receipt envelopes as semantic parity would not establish which facts survived.
- Accepting unexplained byte drift as semantic equivalence would undermine the existing proof corpus.
- Silently dropping unsupported behavior would make target claims misleading.
- Automatically retiring the custom parser after a new compiler exists would discard the only established oracle prematurely.
- Treating a central Garden service as live compile authority would defeat offline, pinned resolution.

## Consequences

VISOR may coordinate the evidence packet; each implementation owner remains accountable for its own claim. Failed conformance blocks migration rather than lowering the gate. Exact receipt schemas, comparators and the second-endpoint fixture must be chosen and reviewed before implementation acceptance. Garden distribution details live in [ADR: Portable Bud Garden](./ADR-wesley-ui-bud-garden.md).

## Acceptance boundary

Accept these gates as architectural requirements, not as evidence that any gate has passed. No implementation, merge, release or parser retirement is authorized by this accepting record alone.

## References

- [DX-044 archive](https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0140-dx-044-graphql-authored-bijou-block-ir-proof.tex)
- [DX-045 archive](https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0141-dx-045-graphql-block-groups-and-debug-facts.tex)
- [DX-046 archive](https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0142-dx-046-graphql-authored-dogfood-block-fixture.tex)
- [Geordi endpoint design](https://github.com/flyingrobots/geordi/blob/1f08cef54c8668b79dbe2f87db555362d24057db/docs/design/2026-06-portable-bijou-ui-render-endpoints.md)
- [Geordi Profunctor page proof](https://github.com/flyingrobots/geordi/blob/1f08cef54c8668b79dbe2f87db555362d24057db/docs/design/2026-07-profunctor-page-target-proof.md)
- [GLOSSARY](../../GLOSSARY.md)
- [ADR: Portable Bud Garden](./ADR-wesley-ui-bud-garden.md)
