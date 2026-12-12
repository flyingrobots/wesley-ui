---
title: WUI compile profile (F1)
summary: Documented compile command and digest verification for the frozen DX-044–046 corpus. Implementation follows on this branch.
type: how-to
visibility: public
status: draft
created: 2026-12-12T00:00:00-08:00
related:
  - flyingrobots/wesley-ui#10
  - docs/decisions/2026-12-12-package-topology.md
  - docs/oracle/dx-044-046-fixture-corpus.md
---

# WUI compile profile (F1)

This page will document the WUI compile profile that emits `ui-scene-ir/1` for each live frozen corpus fixture, under the hybrid topology (declared profile data plus thin emitters). The command and digest checks land in the same pull request as this stub.

Bijou remains production authoring until F5 (flyingrobots/bijou#531). This profile does not paint, does not import product runtimes, and does not claim Garden service or endpoint lowering.

See [frozen corpus](./oracle/dx-044-046-fixture-corpus.md) and [package topology](./decisions/2026-12-12-package-topology.md).

## Appendices

### Colophon

Written 2026-12-12 to open flyingrobots/wesley-ui#10. Agent-authored (Cursor Grok 4.6).
