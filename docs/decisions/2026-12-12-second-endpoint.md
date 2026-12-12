---
title: Smallest independent second endpoint (Q7)
summary: Proposed choice of a Geordi visual lowerer slice as the first non-Bijou portability proof consumer. Awaiting maintainer merge.
type: decision
visibility: public
status: draft
created: 2026-12-12T20:00:00-08:00
related:
  - flyingrobots/wesley-ui#3
  - docs/adr/RFC-wesley-ui-scene-hexagon.md
  - docs/adr/ADR-wesley-ui-evidence-and-conformance.md
---

# Decision: Smallest independent second endpoint (Q7)

This note names the first non-Bijou consumer for the RFC Q7 portability proof (flyingrobots/wesley-ui#3). It is a proposed decision **awaiting maintainer merge**. It does not implement an endpoint and does not claim that every target can Bloom every Bud.

## Proposed choice (awaiting maintainer merge)

**Geordi visual lowerer slice**, owned by [flyingrobots/geordi](https://github.com/flyingrobots/geordi), as the smallest valid independent second endpoint. The slice consumes the same canonical `ui-scene-ir/1` scene the Bijou oracle already proves, and emits a Geordi-owned visual receipt (packed cells, browser/image, or GPU presenter — F4 picks the cheapest existing Geordi endpoint that already has a receipt type).

A wrapper around Bijou's lowerer does not count: RFC migration rule and the evidence ADR require independently owned consumption of the same scene, and calling `lowerUiSceneToSurface` (or another Bijou Bloom) then repackaging its output is not independent proof.

| Option | Ownership | Fixture cost | Ruling |
| --- | --- | --- | --- |
| Geordi visual lowerer slice | flyingrobots/geordi | Low: visual endpoints and receipts already exist | **Propose** |
| Compound facet text path | flyingrobots/compound | High: Eye/Ommatidium/Facet mapping is Q6 and unverified | Defer |
| Lumen ray realization | flyingrobots/lumen | High: different scene-content contract (ADR 0005), not a UI Bloom of `ui-scene-ir/1` | Reject as the *first* second endpoint |
| Wrapper of Bijou's lowerer | flyingrobots/bijou | Misleadingly cheap | Reject: not independent |

_Table 1. Q7 candidates. Geordi is independently owned, already speaks visual receipts, and does not wait on Compound reconciliation._

F4 (flyingrobots/wesley-ui#13) implements against this named owner. Changing the second endpoint before F4 merges remains cheap.

## Appendices

### Colophon

Written 2026-12-12 for flyingrobots/wesley-ui#3. Agent-authored (Cursor Grok 4.6); human review and maintainer merge pending. Formatted for `MARKDOWN.md` / `wide-md`. Does not edit spine ADR/RFC ratification lines or `docs/inventory/`.
