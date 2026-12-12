---
title: WUI package topology (Q1 residual)
summary: Proposed hybrid topology — declared profile data plus thin emitters — naming each artifact and its allowed dependents. Awaiting maintainer merge.
type: decision
visibility: public
status: draft
created: 2026-12-12T20:00:00-08:00
related:
  - flyingrobots/wesley-ui#2
  - docs/adr/RFC-wesley-ui-scene-hexagon.md
  - docs/adr/ADR-wesley-ui-compiler-boundary.md
  - ../../GLOSSARY.md
---

# Decision: WUI package topology (Q1)

This note records the proposed answer to RFC Q1 for flyingrobots/wesley-ui#2: the first engineering slice ships as **declared profile data plus thin emitters**, not as a renderer, a TypeScript SDL re-parser, or a published package set. It is architecture-only and **awaits maintainer merge**; merging this pull request is human sign-off, not an implementation grant.

Cite [RFC Q1](../adr/RFC-wesley-ui-scene-hexagon.md#open-questions) and [ADR-wesley-ui-compiler-boundary](../adr/ADR-wesley-ui-compiler-boundary.md). Vocabulary: [`GLOSSARY.md`](../../GLOSSARY.md).

## Proposed choice (awaiting maintainer merge)

**Hybrid — declared profile data + thin emitters.** WUI owns the pinned UI compile profile and the thin emission of canonical `bijou-block/1` and `ui-scene-ir/1` bytes from Wesley's already-parsed L1 IR. Wesley core remains the sole SDL parser. Product adapters Bloom independently. WUI does not paint. Bunny is not UI semantics.

| Option | Consequence | Ruling |
| --- | --- | --- |
| Profile-only data consumed by Wesley | Smallest distribution; TypeScript authoring edges must still emit canonical artifacts somehow | Reject as the whole slice: keep the profile, add thin emitters |
| Rust crate beside Wesley | Shares IR rigor; TypeScript consumers need bindings or CLI | Reject as the only artifact: Wesley already parses; do not fork a second UI crate that re-implements SDL |
| TypeScript package that re-parses SDL | Fits the Bijou toolchain; recreates the dual-get defect flyingrobots/bijou#531 exists to remove | Reject |
| Hybrid: declared profile + thin emitters | More moving parts; clearest hexagon | **Propose** |

_Table 1. Q1 options. Hybrid keeps one compile authority and still serves TypeScript authoring edges without a second parser._

The physical names of npm packages or crates stay unallocated until F1. This decision binds the dependency law, not registries.

## Artifacts and allowed dependents

Each row is a named artifact the first slice may introduce or consume. Allowed dependents are the only edges F1 may draw. Runtime applications consume contract bytes and DTOs; they do not link the compiler.

```mermaid
flowchart TB
    P["WUI declared profile data"] --> W["Wesley core / CLI"]
    W --> E["Thin emitters"]
    E --> B1["bijou-block/1"]
    E --> IR["ui-scene-ir/1"]
    B1 --> IR
    IR --> BJ["Bijou Bloom"]
    IR --> GD["Geordi Bloom"]
    IR --> CP["Compound Bloom"]
    IR --> LM["Lumen Bloom"]
    BJ -.-> BN["Bunny math"]
    GD --> BN
    LM --> BN
    CP -.-> BN
```

_Figure 1. Allowed compile and Bloom edges. Solid arrows are expected first-slice dependencies; dotted Bunny edges are optional math. No arrow from WUI or Bunny into product runtimes, and no paint edge out of WUI._

| Artifact | What it is | Allowed dependents | Must not |
| --- | --- | --- | --- |
| WUI declared profile data | Pinned schema, semantic laws, capability claims, and Garden/Bud contract pins used as compile inputs | Wesley core/CLI at authoring and build time; thin emitters that read profile outputs | Be imported by product runtimes; become a live registry; paint |
| Thin emitters | Deterministic map from Wesley L1 IR (and profile validation results) to canonical `bijou-block/1` and `ui-scene-ir/1` bytes. No SDL re-parse | Bijou authoring edge (`bijou-node` / repository scripts per DL-038); later product authoring edges that already invoke Wesley | Import product runtimes; discover ambient plugins; ship as a second GraphQL parser |
| `flyingrobots/wesley-ui` repository | Design records and the profile source of truth | Humans, F1 authors, VISOR pins of docs and fixtures | Claim a shipped compiler or Garden service |
| Wesley core (`wesley-core` / `wesley-cli`) | SDL parse, normalize, and hash | WUI profile as an explicit input; thin emitters consume CLI JSON (`schema lower --json`, `schema hash --json`) | Import Bijou, Geordi, Compound, or Lumen runtimes |
| `bijou-block/1` | Bijou product artifact | Bijou Bloom; dual-compile parity (flyingrobots/wesley-ui#11) | Become a shared Block superclass |
| `ui-scene-ir/1` | Portable Scene IR | Product lowerers (Bijou, Geordi, Compound, Lumen) | Be mutated by lowering; be treated as a paint tree |
| Product Bloom adapters | Independent `lower(scene, settings)` in each product | Optional Bunny kernels | Link the WUI compiler at runtime; absorb peer product runtimes except already justified edges (Lumen on Geordi) |
| Bunny | Deterministic graphics math and geometry | Geordi, Lumen, optional Bijou or Compound numeric use | Depend on WUI profiles or product UI semantics |
| VISOR | Cross-repo evidence coordination | Test harnesses that pin implementations | Own compilation, scene authority, or rendering |

_Table 2. Named artifacts and allowed dependents. F1 may add files that realize these rows; it may not add a paint crate or a TypeScript SDL parser._

Existing product-to-product edges that the RFC already allows (Lumen on Geordi) stay allowed. They are not created by this topology.

## Non-claims

**WUI does not paint.** Compilation emits canonical artifacts, source correspondence, and compile evidence. Presentation, layout, GPU submission, terminal cells, and host event routing belong to product Blooms and hosts.

**Bunny is not UI semantics.** Bunny supplies numeric and geometric kernels. It must not grow UI kinds, SDL directives, Bud contracts, or Scene IR validation. No reverse dependency from Bunny into Bijou, WUI profiles, or other product UI runtimes.

Further non-claims: this note does not publish to crates.io or npm, does not authorize a Garden service, and does not retire Bijou's custom parser.

## Consequences for F1

F1 authors should treat Wesley as the parser, this repository as the profile owner, and emitters as byte-exact adapters onto the oracle artifacts. A TypeScript helper that re-walks GraphQL SDL is out of bounds. A Rust UI widget crate is out of bounds. Packaging names remain a later, reversible choice until something is published.

Owner adoption of RFC 0.2.1 (flyingrobots/wesley-ui#1) is a separate human merge. This topology may be cited once both decisions are on the default branch.

## Appendices

### Colophon

Written 2026-12-12 for flyingrobots/wesley-ui#2 as a proposed decision. Agent-authored (Cursor Grok 4.6); human review and maintainer merge pending. Formatted for `MARKDOWN.md` / `wide-md`. Does not edit spine ADR/RFC ratification lines or `docs/inventory/`.
