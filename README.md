# Wesley-UI (WUI)

**WUI** (`wesley-ui`, pronounced WOOIEEE) is the proposed compile edge for portable UI scenes: GraphQL/UI SDL is normalized and validated under a Wesley profile into versioned Scene IR. Bijou, Geordi, Compound, and Lumen remain independent domain owners and Bloom that IR under explicit settings. Bunny supplies graphics mathematics, not UI meaning.

**Compile once. Lower by contract. Preserve meaning.**

**Build with Buds. Let them bloom.**

Canonical vocabulary lives in [`GLOSSARY.md`](GLOSSARY.md). Short form:

| Term | Meaning |
| --- | --- |
| Bud | Everyday semantic compositional unit |
| Bloom | Target-specific realization of a Bud |
| Garden | Distributable catalog of versioned Buds |
| Bloomin' Onion | Recursive expansion architecture (affectionate) |

UI is a garden: a Bud declares what it is, not what it looks like when it blooms.

## Project status

This repository holds the adopted architecture baseline (RFC 0.2.1 and four companion ADRs) and the F1 compile profile that emits `ui-scene-ir/1` for the frozen DX corpus. No Garden service, published npm release, or Bijou authoring switch is claimed. Bijou remains production authoring until F5 (flyingrobots/bijou#531). Design records live under [`docs/adr/`](docs/adr/). Compile how-to: [`docs/compile-profile.md`](docs/compile-profile.md).

| Document | Ruling | Ratification |
| --- | --- | --- |
| [RFC: WUI Bloomin' Onion](docs/adr/RFC-wesley-ui-scene-hexagon.md) | Shared compile edge, hexagon adapters, Bud/Bloom/Garden, settings and evidence | adopted |
| [ADR: Compiler boundary](docs/adr/ADR-wesley-ui-compiler-boundary.md) | WUI owns compile; products own meaning and Bloom | adopted |
| [ADR: Identity and expansion](docs/adr/ADR-wesley-ui-identity-and-expansion.md) | Authored identity is stable; lowering does not mutate Scene IR | adopted |
| [ADR: Evidence and conformance](docs/adr/ADR-wesley-ui-evidence-and-conformance.md) | Scoped receipts; fixture-gated migration | adopted |
| [ADR: Portable Bud Garden](docs/adr/ADR-wesley-ui-bud-garden.md) | Offline, pinned semantic contracts; not a live registry in the compiler | adopted |

Owner adoption recorded for flyingrobots/wesley-ui#1. Existing Bijou `ui-scene-ir/1` and `bijou-block/1` proofs remain the first compatibility oracle.

Field-level digest inventory for dual-compile parity (Q3): [`docs/inventory/ui-scene-ir-1-and-bijou-block-1.md`](docs/inventory/ui-scene-ir-1-and-bijou-block-1.md) (flyingrobots/wesley-ui#7).

LoweringSettings encoding and derived occurrence ID schemas (Q4): [`docs/decisions/2026-12-12-lowering-settings-ids.md`](docs/decisions/2026-12-12-lowering-settings-ids.md) (flyingrobots/wesley-ui#8).

Frozen DX-044–046 fixture corpus (T1): [`docs/oracle/dx-044-046-fixture-corpus.md`](docs/oracle/dx-044-046-fixture-corpus.md) (flyingrobots/wesley-ui#9). Verify SDL bytes with the commands on that page; do not regenerate goldens.

WUI compile profile (F1): [`docs/compile-profile.md`](docs/compile-profile.md) (flyingrobots/wesley-ui#10). `npm run wui-compile` compiles live corpus fixtures; `npm run verify:corpus` checks the profile’s declared `sha256:` digests.

Dual-compile parity (F2): [`docs/dual-compile-parity.md`](docs/dual-compile-parity.md) (flyingrobots/wesley-ui#11). `npm run verify:parity` compares Bijou oracle digests to the WUI path on the frozen corpus and fails closed on mismatch.

## Non-goals (today)

- A universal widget runtime, layout engine, or action dispatcher inside Wesley
- Renaming Bijou Blocks, Compound eye concepts, or Profunctor page blocks
- Pixel parity across unlike endpoints
- Garden service, shadcn export, or endpoint Bloom in this pass
- Replacing Bijou production authoring (F5 / flyingrobots/bijou#531)

## License

Licensed under the [Apache License, Version 2.0](LICENSE) (`Apache-2.0`). See [NOTICE](NOTICE).
