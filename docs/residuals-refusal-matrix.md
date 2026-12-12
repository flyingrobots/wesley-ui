---
title: Target residuals and capability refusal matrix (Q5)
summary: Proposed residuals and typed-refusal matrix with the Bijou oracle column filled. Second-endpoint column deferred pending flyingrobots/wesley-ui#3. Awaiting maintainer merge.
type: decision
visibility: public
status: draft
created: 2026-12-12T20:00:00-08:00
related:
  - flyingrobots/wesley-ui#6
  - flyingrobots/wesley-ui#3
  - docs/adr/RFC-wesley-ui-scene-hexagon.md
  - docs/adr/ADR-wesley-ui-evidence-and-conformance.md
  - docs/adr/ADR-wesley-ui-identity-and-expansion.md
---

# Residuals and capability refusal matrix (Q5)

This matrix answers RFC Q5 for flyingrobots/wesley-ui#6: which residuals a target may keep, and which cases must typed-refuse. It is a proposed decision **awaiting maintainer merge**. F3 implements against it. It does not implement refusal machinery and does not claim universal target support.

Impossible combinations fail closed. Silent degrade is out of bounds.

## Proposed choice (awaiting maintainer merge)

Fill the **Bijou oracle** column now from the landed DX-044–046 terminal path and the RFC/ADR refusal law. **Defer the second-endpoint column** until flyingrobots/wesley-ui#3 names that endpoint, so this pull request stays independently mergeable and does not invent Geordi (or other) rows.

| Option | Consequence | Ruling |
| --- | --- | --- |
| Bijou column now; second-endpoint column deferred with reason | F3 can code oracle refusals; F4 fills the other column after Q7 | **Propose** |
| Wait for both endpoints before any matrix | Blocks F3 on Q7 without need | Reject |
| Invent second-endpoint rows without a named owner | Couples this decision to an unmerged Q7 choice | Reject |

_Table 1. Q5 sequencing. Deferral is explicit, not an empty table hole._

## Why the second-endpoint column is deferred

RFC Q5 asks for a target-specific matrix for the oracle path **and** the chosen second endpoint. The second endpoint is the Q7 decision (flyingrobots/wesley-ui#3), a separate independently mergeable outcome. Filling that column here would either guess the owner or create a hidden merge dependency. F3's first job is Bijou-column parity with the oracle; F4 extends the matrix once Q7 is merged.

The column exists in the table headings so later rows can be added without renaming the file.

## Matrix

Outcome values:

- **Refuse** — typed failure, no successful Bloom, receipt or diagnostic records the code/reason.
- **Admit with residual** — success allowed only with a named, bounded loss listed in the residual column.
- **Admit** — required facts preserved; no residual.
- **Deferred** — no ruling until flyingrobots/wesley-ui#3.

Required acceptance rows come first. Extra RFC conformance rows follow so F3 does not have to guess.

| Case | Bijou oracle (`bijou-terminal`, DX-044–046) | Permitted residual (Bijou) | Second endpoint | Citation |
| --- | --- | --- | --- | --- |
| Malformed declarations (unparseable SDL, missing required directive args, duplicate `@bijou*` of the same name where the compiler forbids it) | Refuse before Bloom | None | Deferred | GraphQL oracle throws (`graphql-bijou-block.part08.ts`); RFC conformance list |
| Malformed Scene IR (unsupported `irVersion`, missing root, invalid node state) | Refuse (`UiSceneIssueCode`, e.g. `unsupported-ir-version`, `root-node-missing`, `invalid-node-state`) | None | Deferred | `ui-scene-contract.ts`; `ui-scene-validation.ts` |
| Duplicate identities (node, action, binding) | Refuse (`duplicate-node-id`, `duplicate-action-id`, `duplicate-binding-id`) | None | Deferred | RFC; `UiSceneIssueCode` |
| Dangling references (child, parent, action target, binding target, token node, i18n node/action, source-map node) | Refuse (matching `*-missing` codes) | None | Deferred | RFC; `UiSceneIssueCode` |
| Unsupported / unknown required capability | Refuse before paint. Example: `requires: ['ui-scene/markdown/1']` when `supportedRequirements` is only `ui-scene/core/1` throws `Unsupported ui-scene-ir/1 requirement for bijou-terminal: ui-scene/markdown/1` | None | Deferred | RFC unknown required capabilities; `ui-scene-ir.part07.test.ts` |
| Unsupported settings combination (required constraint vs target) | Refuse. Required constraints win; impossible theme/policy/target mixes fail closed | None | Deferred | RFC settings section; evidence ADR |
| Expansion budget exhausted | Refuse. v1 oracle has no named budget field on `LoweringSettings` today; when policy carries an explicit budget, exhausting depth/work/output size must typed-refuse rather than truncate. F3 must not silently clip | None | Deferred | Identity ADR decision 6; RFC "finite, explicit resource limits" |
| Static-action / noninteractive action handling | Admit with residual when `outputMode` is static, pipe, or inspection: action **ids and commands remain in structural evidence** (`actions[]`, `ui-scene-receipt/1.actionIds`); no activation affordance and no execution authority | Interactive keybinding/focus chrome may be omitted; action declarations must not disappear | Deferred | RFC: action may remain without activation; evidence ADR: preserving a reference is not granting authority |
| Origin coverage failure (Bloom nodes that cannot map to authored identities; required facts dropped) | Refuse | None | Deferred | RFC origin coverage; evidence ADR |
| Presentation-only settings (theme, compact/thick chrome, motion preference) | Admit. Authored scene digest must not change | Visual chrome differences are Bloom residuals, not scene edits | Deferred | RFC projection law; identity ADR |
| Optional token color missing in browser-style maps | Admit with residual on seams that already allow "no color declaration" when a token has no entry; a **required** unsupported token/capability still refuses | Unresolved optional color | Deferred | Bijou `ui-scene-browser` `tokenColors` behavior — optional only |
| Node kind the terminal cannot draw | Refuse (do not emit a successful Surface that dropped the node) | None | Deferred | Portable ≠ universal; typed refusal |

_Table 2. Residuals and refusals. The four acceptance cases — malformed, unsupported capability, expansion budget, static-action — are rows 1, 5, 7, and 8._

Static output is not interactive evidence. A successful static Bloom that lists `actionIds` has not executed those commands and has not observed a host effect.

## Bijou oracle notes

The oracle GraphQL path emits `kind: text` and `kind: group` under `bijou-terminal`. Other `UiNodeKind` values exist on the contract; admitting them on this target is a later, explicit capability, not an inferred residual. Bindings are recorded, not resolved, at compile time.

Expansion budget is the one row where today's TypeScript lowerer is thinner than the ADR. The matrix still records **Refuse** as the WUI law so F3 cannot treat "no field yet" as permission to drop nodes when a budget later appears.

## What F3 should implement first

Negative fixtures for malformed SDL/IR, duplicate and dangling identities, unsupported `requires`, and static-action preservation. Expansion-budget fixtures can land with the first settings object that carries an explicit budget; until then, document the refusal code without inventing a silent default limit.

F3 fixture index (flyingrobots/wesley-ui#12): [`docs/oracle/refusal-fixture-index.md`](./oracle/refusal-fixture-index.md) and [`docs/oracle/refusal-fixtures.json`](./oracle/refusal-fixtures.json).

## Appendices

### Colophon

Written 2026-12-12 for flyingrobots/wesley-ui#6 from RFC conformance language, the evidence and identity ADRs, and Bijou oracle tests on `main`. Agent-authored (Cursor Grok 4.6); human review and maintainer merge pending. Formatted for `MARKDOWN.md` / `wide-md`. Does not edit spine ADR/RFC ratification lines or `docs/inventory/`.
