---
title: Receipt envelopes reuse vs extension (Q8)
summary: Proposed decision to reuse existing DX, VISOR, and endpoint receipt envelopes by default. No new WUI format unless a named gap requires a versioned extension. Awaiting maintainer merge.
type: decision
visibility: public
status: draft
created: 2026-12-12T20:00:00-08:00
related:
  - flyingrobots/wesley-ui#4
  - docs/adr/RFC-wesley-ui-scene-hexagon.md
  - docs/adr/ADR-wesley-ui-evidence-and-conformance.md
---

# Decision: Receipt envelopes (Q8)

This note answers RFC Q8 for flyingrobots/wesley-ui#4: whether WUI reuses existing receipt envelopes or needs a versioned extension. The RFC default is **no new format**. This proposed decision **awaits maintainer merge**. It does not implement receipt writers.

## Proposed choice (awaiting maintainer merge)

**Reuse existing envelopes by default.** Compile, structural, lowering, and host-observation claims bind the envelopes already named by DX-044–046, VISOR, and product endpoints. Do not invent a `wesley-ui-receipt/1` (or similar) unless a later issue names a gap that those envelopes cannot carry, and then only as a versioned extension with listed non-goals.

| Option | Consequence | Ruling |
| --- | --- | --- |
| Reuse existing envelopes | Less surface; WUI-specific fields must fit current envelopes or wait | **Propose** (RFC Q8 default) |
| Versioned extension now | Room for Garden fixture digests; fragments evidence before F2/F4 | Reject as the default |

_Table 1. Q8 options. A new format by default would split the oracle corpus from WUI evidence._

## Gap analysis

Each named envelope is listed with the evidence layer it already covers. A gap is "named" only when WUI needs a claim that no existing envelope can hold without lying about `receiptVersion`.

| Envelope | Owner / citation | Evidence layer | Gap for WUI compile/lower? |
| --- | --- | --- | --- |
| `graphql-bijou-block-debug/1` | Bijou DX-044–046; `GRAPHQL_BIJOU_BLOCK_DEBUG_SUMMARY_VERSION` | Compile and debug facts: artifact/scene/summary hashes, groups, fields, source maps, i18n, tokens, actions, bindings, lower-mode rows | None for the oracle path. WUI dual-compile should emit the same summary shape or an explicit comparator (flyingrobots/wesley-ui#11), not a parallel debug format. |
| `ui-scene-receipt/1` | Bijou DX-044 lineage; `UI_SCENE_RECEIPT_VERSION` | Structural identities plus optional Bloom outputs (`terminal`, `browser`, `packedCells`) | None for shared structural claims. Endpoint bytes stay in `outputs.*` or in the endpoint's own receipt. |
| `visor-artifact-bundle/1` | VISOR / Bijou `VISOR_ARTIFACT_BUNDLE_VERSION` | Cross-artifact bundle: source, `bijou-block/1`, scene, hashes | None for coordination. VISOR pins; it does not own semantics. |
| `visor-replay-metadata/1` | VISOR / Bijou `VISOR_REPLAY_METADATA_VERSION` | Replay metadata | None. Replay stays a VISOR/Bijou concern. |
| `visor-visual-scene-facts/1` | VISOR / Bijou `VISOR_VISUAL_SCENE_FACTS_VERSION` | Visual scene facts beside the bundle | None for UI compile claims. |
| `ui-scene-parity/1` | Bijou `UI_SCENE_PARITY_VERSION` | Comparison witness across two lowerings | None. Parity is a witness, not a compile envelope. |
| `ui-scene-browser/1` | Bijou browser seam endpoint version | Browser Bloom identity on elements | Endpoint version, not a receipt format. Keep beside `ui-scene-receipt/1` `outputs.browser`. |
| `packed-bijou-cells/1` | Bijou / Geordi packed-cell encoding | Packed-cell artifact (and Bijou receipt `outputs.packedCells`) | None as an output encoding. Not a compile receipt. |
| `geordi-bijou-gpu-receipt/1` | Geordi `ENDPOINT_RECEIPT_VERSION` | GPU/Canvas presenter execution receipt | None for Geordi visual Bloom. Reuse when the second endpoint is a Geordi presenter. |
| `geordi-bijou-gpu-kernel-receipt/1` | Geordi kernel docs | Shader kernel digest receipt | None; kernel-scoped, not WUI compile. |
| `geordi-ray-traced-render-receipt/1` | Geordi / Lumen ray path | Ray-traced render receipt | Different scene contract. Not the UI compile envelope. |
| `geordi-profunctor-page-receipt/1` | Geordi Profunctor page | Page-target receipt | Domain-specific. Out of Q8 default. |
| `geordi-strict-text-fixture-receipt/1` | Geordi strict text | Fixture receipt | Domain-specific. Out of Q8 default. |
| Geordi compiler `scene.geordi.json.receipt` (`inputHash`, `irHash`, `rulesetFingerprint`) | Geordi compiler-core | Geordi's own compile certificate | Parallel to Wesley/WUI compile evidence, not a replacement for `graphql-bijou-block-debug/1` on the UI profile. |

_Table 2. Named envelopes from DX, VISOR, and endpoints. No row is a named gap that requires a new WUI `receiptVersion` today._

Garden fixture digests, if F1 later needs them on a compile receipt, are the most likely future gap. They are **not** named as requiring a format now. If they cannot ride in `visor-artifact-bundle/1` (or a version bump of that bundle), a later decision may add a versioned extension with an identifier and non-goals. F2 must not invent a silent new envelope.

## Binding for F2 and F4

F2 dual-compile parity compares oracle envelopes already in the DX-044–046 corpus (`graphql-bijou-block-debug/1`, `ui-scene-receipt/1`, VISOR bundle hashes). F4 independent-endpoint proof reuses the second endpoint's existing receipt type plus shared structural fields from `ui-scene-receipt/1`. Success is scoped claims, not a new wrapper format.

This decision records **reuse**, so the acceptance branch "if extension: version identifier and non-goals" is not applicable. The extension path above is only the gated future option.

## Appendices

### Colophon

Written 2026-12-12 for flyingrobots/wesley-ui#4 from Bijou contract constants and Geordi receipt version strings on those repositories' `main` trees. Agent-authored (Cursor Grok 4.6); human review and maintainer merge pending. Formatted for `MARKDOWN.md` / `wide-md`. Does not edit spine ADR/RFC ratification lines or `docs/inventory/`.
