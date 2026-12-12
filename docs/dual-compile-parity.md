---
title: Dual-compile parity gate (F2)
summary: Documented command that fails closed when Bijou oracle and WUI digests disagree on the T1 frozen corpus under R1 comparator rules.
type: how-to
visibility: public
status: accepted
created: 2026-12-12T00:00:00-08:00
related:
  - flyingrobots/wesley-ui#11
  - docs/inventory/ui-scene-ir-1-and-bijou-block-1.md
  - docs/oracle/dx-044-046-fixture-corpus.md
  - docs/compile-profile.md
---

# Dual-compile parity gate (F2)

`npm run verify:parity` runs the Bijou oracle path and the WUI path on each live T1 fixture, then compares declared digests under the R1 inventory alphabet. A mismatch exits non-zero. The gate never regenerates fixtures or goldens.

Bijou remains production authoring until F5 (flyingrobots/bijou#531). This gate does not paint and does not switch Bijou’s authoring entry.

## Table of contents

- [Prerequisites](#prerequisites)
- [Run the gate](#run-the-gate)
- [Two paths](#two-paths)
- [Comparator rules (R1 / T1)](#comparator-rules-r1--t1)
- [Mismatch policy](#mismatch-policy)
- [What this does not claim](#what-this-does-not-claim)

The sections below are the F2 acceptance surface.

## Prerequisites

Set `BIJOU_ROOT` to a `flyingrobots/bijou` checkout at the T1 pin `21ec943e107cbbbc3aa574309aee210e9758050d` (or later, so long as frozen SDL bytes still match). CI checks Bijou out to `.oracle/bijou`.

```sh
export BIJOU_ROOT="${BIJOU_ROOT:?set to a flyingrobots/bijou checkout}"
npm install
```

_Listing 1. Point at the Bijou oracle checkout before running parity._

## Run the gate

```sh
npm run verify:parity
```

_Listing 2. Dual-compile parity. Exit 0 only when oracle and WUI agree on every live fixture under the comparator below._

Human prose: `npm run wui-compile -- --verify-parity --human`. JSON lines use schema `wui.verify.parity/1.0.0` and always name `oraclePath: "bijou-oracle"` and `wuiPath: "wui"`.

## Two paths

False green via wrapping Bijou only is forbidden. Path-id strings alone are not that defense.

| Path id | What runs | Digest owner |
| --- | --- | --- |
| `bijou-oracle` | Bijou `compileGraphqlBijouBlock` → `lowerBijouBlockToUiScene` → `bijou.hashUiSceneValue` | Bijou pin modules under `BIJOU_ROOT` |
| `wui` | WUI `emitUiScene` → `wui.hashUiSceneValue` (SDL → `bijou-block/1` still via temporary oracle-adapter until Wesley UI parse lands) | WUI thin emitters and hashes |

_Table 1. Distinct paths. Oracle uses Bijou’s lowerer; WUI uses `emitUiScene`._

The gate requires a real WUI compile result whose compared scene **is** the tracked `emitScene` result (same object or stable-JSON equal), refuses digests that do not rehash from that scene/artifact, and records `pathEvidence` (`oracleCompileCalls` / `wuiCompileCalls` / `emitSceneCalls`) equal to the fixture count. Path-id labels and a non-zero `emitSceneCalls` count are not enough: a one-path oracle copy, a wrap that steals digests while emit diverges, a skip-`emitUiScene` path, or a call-and-discard wrap that invokes `emitScene` then returns a Bijou-`lowerBijouBlockToUiScene` (or other) scene, fails closed. Receipt JSON names both path ids **and** that evidence.

SDL → `bijou-block/1` still uses the temporary `oracle-adapter` (Surface-free Bijou compile-only load). Topology still names Wesley as the sole SDL parser; full Wesley parse replacement is deferred because no Wesley UI profile CLI is wired yet. Parser retirement remains out of scope for this issue.

## Comparator rules (R1 / T1)

Comparator law cites R1 [`docs/inventory/ui-scene-ir-1-and-bijou-block-1.md`](./inventory/ui-scene-ir-1-and-bijou-block-1.md) and T1 [`docs/oracle/dx-044-046-fixture-corpus.md`](./oracle/dx-044-046-fixture-corpus.md) / [`dx-044-046-fixture-corpus.json`](./oracle/dx-044-046-fixture-corpus.json).

| Claim | Alphabet | Compared how |
| --- | --- | --- |
| T1 SDL-byte pin | Unprefixed 64 lowercase hex of exact file bytes | Must match freeze (when not using an in-memory whitespace override) |
| `sourceHash` | `sha256:` + 64 hex | Byte-equal oracle ↔ WUI ↔ profile declared |
| `artifactHash` | `sha256:` + 64 hex | Byte-equal oracle ↔ WUI ↔ profile declared |
| `sceneHash` | `sha256:` + 64 hex | Byte-equal oracle ↔ WUI ↔ profile declared |

_Table 2. F2 comparator. No soft / versioned comparator in this slice. Do not merge VISOR `hashUiSceneValue(sourceText)` with the SDL-byte pin or with artifact `sourceHash`._

Whitespace- or comment-only SDL edits change the SDL-byte pin and, per DX-044, must not change `artifactHash` / `sceneHash` when source maps use semantic anchors. The parity suite includes that edge without writing fixtures.

## Mismatch policy

On digest mismatch: keep the failure, review the drift, and do not regenerate T1 goldens or paste new hashes into the freeze to make the gate green. A reviewed freeze bump is a new T1 revision, not a fix-path edit inside this gate.

Allowed repair surfaces when the gate fails: WUI thin emitters (`emit-scene.ts`), WUI hash helpers (`hash.ts`), the temporary oracle-adapter compile child, or a reviewed profile `declaredDigests` bump after confirming Bijou pin drift. Never rewrite `docs/oracle/dx-044-046-fixture-corpus.*` from the fix path.

## What this does not claim

This gate does not Bloom, does not retire Bijou’s production authoring path, does not add negative fixtures (F3), and does not invent a new receipt envelope (D4 reuse).

## Appendices

### Colophon

Written 2026-12-12 for flyingrobots/wesley-ui#11. Agent-authored (Cursor); human editorial review pending. Formatted for `MARKDOWN.md` / `wide-md`.
