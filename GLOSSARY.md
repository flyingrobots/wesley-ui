# WUI glossary

This file owns Wesley-UI vocabulary. Design records link here rather than forking definitions. One term per concept.

**UI is a garden.** A Bud declares what it is, not what it looks like when it blooms. Different environments yield different Blooms. Authored identity stays the same.

## Core terms

| Term | Meaning |
| --- | --- |
| `wesley-ui` | Canonical package and repository name for the portable UI compile edge. |
| WUI | Public shorthand for `wesley-ui`. Pronounced **WOOIEEE** (once is enough). |
| Bud | Everyday semantic compositional unit. Opaque or open relative to an observation boundary. |
| Bloom | A target-specific realization of a Bud under `LoweringSettings`. |
| Garden | A distributable catalog of versioned Buds (semantic contracts, not framework source). |
| Cultivar | A named, reusable variation of a Bud. |
| Scene | A composition of Buds forming one portable semantic tree. |
| Scene IR | Versioned portable scene artifact; initially `ui-scene-ir/1`. |
| Lower | The operation that realizes a Scene (or Bud) for a target: `lower(scene, settings)`. |
| LoweringSettings | Explicit `{ target, outputMode, theme, policy }` for one lowering invocation. |
| Bloomin' Onion | Affectionate name for the recursive expansion *architecture*—not a CLI noun. |
| Hexagon | Ports-and-adapters dependency boundary around portable IR and shared math. |
| Profile | Pinned schema, semantic laws, validation rules and capability claims for a contract. |
| Receipt | Scoped evidence binding inputs, operation, claims and outcome; not self-proving authority. |
| Atom / Composite | Relative observations of a Bud at a boundary: one opaque unit, or an ordered composition. |
| Bijou Block | Bijou's product contract (`bijou-block/1`). A Bijou Block can be a Bud without losing Bijou identity. |
| Brick | Legacy alias from earlier drafts. Prefer **Bud**. Kept only when citing older prose. |
| Eye | Compound's aggregate observation and composition concept. |
| Ommatidium | One Compound client's contribution to the eye. |
| Facet | A Compound (or analogous) presentation boundary that realizes a declared view. |
| Endpoint | A consumer that presents, inspects or renders a lowered artifact. |

_Table 1. Core WUI vocabulary. Buds compose; Blooms realize; Gardens distribute; the Bloomin' Onion names the expansion pattern._

## Ecosystem actors

| Actor | Responsibility |
| --- | --- |
| Wesley | Semantic compiler infrastructure (SDL → IR, profiles, hashes). |
| WUI / `wesley-ui` | Portable UI compilation profile and artifacts. |
| Bijou | Terminal interaction, Surface, TEA, Bijou Block meaning and lowering. |
| Geordi | Visual render endpoints, GPU/browser/image/packed-cell receipts. |
| Compound | Multi-client composition (eye, ommatidia, facets). |
| Lumen | Ray-traced realization and scene content identity. |
| Bunny | Deterministic graphics math and geometry; never UI semantics. |
| VISOR | Cross-repo proof coordination; not implementation ownership. |

_Table 2. Ecosystem actors. Compile, meaning, presentation and math stay separable._

## Everyday vs affectionate names

| Everyday | Affectionate / architecture |
| --- | --- |
| Bud | — |
| Bloom | — |
| Garden | — |
| Hexagon | — |
| Recursive expansion under settings | Bloomin' Onion |

Build with Buds. Let them bloom. Dig the garden.
