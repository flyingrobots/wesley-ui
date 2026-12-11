---
id: ADR-wesley-ui-bud-garden
title: Portable Bud Garden and Distribution
type: decision
status: accepted
date: 2026-12-11
scope: architecture-only
ratification: owner-adoption-pending
related:
  - RFC-wesley-ui-scene-hexagon.md
  - ADR-wesley-ui-compiler-boundary.md
  - ADR-wesley-ui-identity-and-expansion.md
  - ADR-wesley-ui-evidence-and-conformance.md
  - ../../GLOSSARY.md
---

# ADR: Portable Bud Garden and Distribution

**Disposition: Accept an offline, pinned Garden of versioned Bud semantic contracts; reject embedding a live registry service in the compiler.** The accepted-status record is prepared for owner adoption and does not assert that it has been committed or ratified in any repository. Vocabulary: see [`GLOSSARY.md`](../../GLOSSARY.md).

## Context

WUI compiles Buds into portable Scene IR. Adapters Bloom those Buds under `LoweringSettings`. Without a shared catalog boundary, every consumer reinvents how Bud contracts are discovered, versioned and pinned. A live central service would couple compile to network availability and invite “phone home” dependency. Shipping framework source (components, CSS, host glue) as the catalog unit would confuse distribution with product implementation—exactly what the hexagon forbids.

shadcn’s registry is a useful *distribution analogy* for web developers: pull named, versioned units into a project. It is not the canonical WUI store, and Garden entries are semantic artifacts, not copied framework source.

## Decision

1. A **Garden** is a distributable catalog of versioned **Bud** entries. Each entry is an independently distributable **semantic contract**, not a framework implementation.
2. A Garden entry may include, as pinned artifacts: schema and kind vocabulary; slots and composition rules; action and binding declarations; token and i18n references; content and contract digests; declared target requirements; and conformance fixtures that feed the evidence posture in [ADR: Evidence and conformance](./ADR-wesley-ui-evidence-and-conformance.md).
3. **Offline resolution** is required for WUI compile: resolving a Garden produces pinned inputs (digests, paths or bytes) that the compiler admits explicitly. Runtime phone-home is not required and must not be assumed.
4. A **shadcn-style registry** may exist as an **export adapter** opportunity for web consumers. It does not own the canonical Garden store, schema or digests.
5. Listing a target requirement on a Bud does not obligate every adapter to Bloom it. Lumen (and any other specialized target) may refuse unsupported Buds with typed evidence.
6. Cultivar (named reusable Bud variation) is optional vocabulary; when used, it remains a semantic variation of a Bud, not a separate distribution protocol.

## Rejected alternatives

- Embedding a Garden service inside the WUI compiler would couple compile authority to distribution infrastructure and break offline pinning.
- Making a central SaaS the sole source of Bud truth would defeat reproducible, offline compile inputs.
- Treating Garden entries as framework source packages (host components, stylesheets, runtimes) would smuggle product implementation across the hexagon boundary.
- Requiring every Bud to support every Bloom target (especially Lumen) would force false universality and hide legitimate typed refusals.

## Consequences

Consumers resolve Buds before or at the compile edge, then feed pinned contracts into WUI. Adapters remain free to refuse. Evidence gates may include Garden fixture digests when a corpus uses Garden-distributed Buds; those fixtures do not replace the DX-044–046 oracle. Packaging formats, mirror topology and CLI nouns (including any future `.bud` wire) remain future work—not authorized by this ADR.

## Acceptance boundary

Accept the Garden as an architectural distribution boundary for semantic Bud contracts with offline, pinned resolution. Do not accept a registry service scaffold, SaaS, shadcn export implementation, wire schema or compiler feature by implication. Architecture-only; no implementation is authorized here.

## References

- [WUI Bloomin' Onion RFC — Bud Garden](./RFC-wesley-ui-scene-hexagon.md#bud-garden)
- [GLOSSARY](../../GLOSSARY.md)
- [ADR: Compiler boundary](./ADR-wesley-ui-compiler-boundary.md)
- [ADR: Evidence and conformance](./ADR-wesley-ui-evidence-and-conformance.md)
