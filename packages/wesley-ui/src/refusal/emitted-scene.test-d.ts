import { describe, expectTypeOf, it } from 'vitest';
import { emitUiScene } from '../emit-scene.js';
import type { BijouBlockArtifact, LoweringSettings } from '../types.js';
import {
  evaluateBloomPreflight,
  evaluateStaticActionPreservation,
  validateUiSceneIr,
  type RefusalResult,
} from './index.js';

declare const artifact: BijouBlockArtifact;
declare const settings: LoweringSettings;

// Oracle: CodeRabbit finding on flyingrobots/wesley-ui#28 — exported validators must accept
// an emitted `UiSceneIr` without a cast.
describe('refusal validators accept emitted Scene IR', () => {
  it('validateUiSceneIr takes an emitUiScene result', () => {
    expectTypeOf(validateUiSceneIr(emitUiScene(artifact))).toEqualTypeOf<RefusalResult>();
  });

  it('evaluateBloomPreflight takes an emitUiScene result', () => {
    expectTypeOf(evaluateBloomPreflight({ scene: emitUiScene(artifact), settings })).toEqualTypeOf<RefusalResult>();
  });

  it('evaluateStaticActionPreservation takes an emitUiScene result', () => {
    const scene = emitUiScene(artifact);
    expectTypeOf(
      evaluateStaticActionPreservation(scene, settings, { actions: scene.actions, receiptActionIds: [] }),
    ).toEqualTypeOf<RefusalResult>();
  });
});
