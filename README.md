# Wesley-UI

Wesley-UI is the proposed compile edge for portable UI scenes: GraphQL/UI SDL is normalized and validated under a Wesley profile into versioned Scene IR. Bijou, Geordi, Compound, and Lumen remain independent domain owners and lower that IR under explicit settings. Bunny supplies graphics mathematics, not UI meaning.

**Compile once. Lower by contract. Preserve meaning.**

## Project status

This repository currently holds architecture drafts only. No compiler package, migration, or release is claimed here. The working design is the editors-edition RFC and three companion ADRs under [`docs/adr/`](docs/adr/).

| Document | Ruling |
| --- | --- |
| [RFC: Portable Scene Hexagon](docs/adr/RFC-wesley-ui-scene-hexagon.md) | Shared compile edge, hexagon adapters, settings and evidence |
| [ADR: Compiler boundary](docs/adr/ADR-wesley-ui-compiler-boundary.md) | Wesley owns compile; products own meaning and lowering |
| [ADR: Identity and expansion](docs/adr/ADR-wesley-ui-identity-and-expansion.md) | Authored identity is stable; lowering does not mutate Scene IR |
| [ADR: Evidence and conformance](docs/adr/ADR-wesley-ui-evidence-and-conformance.md) | Scoped receipts; fixture-gated migration |

Ratification and owner adoption are still pending. Existing Bijou `ui-scene-ir/1` and `bijou-block/1` proofs remain the first compatibility oracle.

## Non-goals (today)

- A universal widget runtime, layout engine, or action dispatcher inside Wesley
- Renaming Bijou Blocks, Compound eye concepts, or Profunctor page blocks
- Pixel parity across unlike endpoints
- Implementing the compiler in this pass

## License

Licensed under the [Apache License, Version 2.0](LICENSE) (`Apache-2.0`). See [NOTICE](NOTICE).
