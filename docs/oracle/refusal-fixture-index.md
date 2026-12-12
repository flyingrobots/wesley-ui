---
title: F3 refusal fixture index (D7 parity)
summary: Maps each negative fixture in the F3 refusal suite to a residuals-refusal-matrix (D7) row and expected typed outcome for the Bijou oracle column.
type: reference
visibility: public
status: draft
created: 2026-12-12T00:00:00-08:00
related:
  - flyingrobots/wesley-ui#12
  - docs/residuals-refusal-matrix.md
  - docs/oracle/dx-044-046-fixture-corpus.md
---

# F3 refusal fixture index (D7 parity)

Machine companion: [`refusal-fixtures.json`](./refusal-fixtures.json). Source of truth for outcomes: [`docs/residuals-refusal-matrix.md`](../residuals-refusal-matrix.md) (Bijou oracle column). Suite: `packages/wesley-ui/src/refusal-parity.test.ts`.

Silent degrade without a typed refusal fails the suite. Production Bijou authoring is unchanged.

## Fixture → matrix row

| Fixture id | Matrix case | Expected outcome | Typed code(s) |
| --- | --- | --- | --- |
| `malformed-sdl-missing-bijouI18n` | Malformed declarations | Refuse | `invalid-sdl` |
| `malformed-ir-unsupported-version` | Malformed Scene IR | Refuse | `unsupported-ir-version` |
| `malformed-ir-root-missing` | Malformed Scene IR | Refuse | `root-node-missing` |
| `malformed-ir-invalid-node-state` | Malformed Scene IR | Refuse | `invalid-node-state` |
| `duplicate-identities` | Duplicate identities | Refuse | `duplicate-node-id`, `duplicate-action-id`, `duplicate-binding-id` |
| `dangling-references` | Dangling references | Refuse | `*-missing` family |
| `unsupported-requires-markdown` | Unsupported / unknown required capability | Refuse | `unsupported-requirement` |
| `unsupported-settings-output-mode` | Unsupported settings combination | Refuse | `unsupported-settings` |
| `expansion-budget-documented` | Expansion budget exhausted | Refuse (documented) | `expansion-budget-exhausted` (no silent default when budget absent) |
| `expansion-budget-exhausted-explicit` | Expansion budget exhausted | Refuse | `expansion-budget-exhausted` |
| `static-action-preservation` | Static-action / noninteractive action handling | Admit with residual | residual: activation chrome omitted; `actionIds` preserved |
| `origin-coverage-drop` | Origin coverage failure | Refuse | `origin-coverage-failure` |
| `presentation-theme-digest` | Presentation-only settings | Admit | scene digest unchanged; settings digest changes |
| `optional-token-missing` | Optional token color missing | Admit with residual | unresolved optional color |
| `required-token-unsupported` | Optional token color missing (required path) | Refuse | `unsupported-requirement` |
| `unsupported-node-kind-markdown` | Node kind the terminal cannot draw | Refuse | `unsupported-node-kind` |
| `silent-degrade-guard` | (suite guard) | Refuse | `origin-coverage-failure` — success without refusal fails |

_Table 1. Fixture index. Second-endpoint column remains Deferred per D7._

## Drivers

| Driver | What runs |
| --- | --- |
| `sdl-compile` | `compileSdl` via temporary oracle-adapter (typed `invalid-sdl`) |
| `scene-validation` | WUI `validateUiSceneIr` (`UiSceneIssueCode` parity) |
| `bloom-preflight` | Requirements, node kinds, settings, origin coverage |
| `expansion-budget` | Explicit `policy.expansionBudget` only |
| `static-action` | Residual evidence under static/pipe/inspection |
| `digest` | `hashUiSceneValue` / `hashLoweringSettings` |
| `optional-token` | Optional vs required token color maps |

## Expansion budget note

v1 oracle has no named budget on `LoweringSettings` today. The refusal code `expansion-budget-exhausted` is documented and enforced only when `policy.expansionBudget` is present. Absent budget must not silently clip; F3 does not invent a default limit.
