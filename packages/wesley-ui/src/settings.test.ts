import { describe, expect, it } from 'vitest';
import { hashUiSceneValue, isSha256Digest } from './hash.js';
import { hashLoweringSettings } from './settings.js';
import type { LoweringSettings } from './types.js';

const base: LoweringSettings = {
  target: 'bijou-terminal',
  outputMode: 'inspection',
  theme: { tokenPack: 'bijou-book/1' },
  policy: { chrome: 'thick' },
};

describe('LoweringSettings digest', () => {
  it('hashes the four axes as sha256: plus 64 hex', () => {
    const digest = hashLoweringSettings(base);
    expect(isSha256Digest(digest)).toBe(true);
  });

  it('changes when a presentation axis changes and does not rewrite a scene digest', () => {
    const scene = { irVersion: 'ui-scene-ir/1', id: 'same' };
    const sceneHash = hashUiSceneValue(scene);
    const thick = hashLoweringSettings(base);
    const compact = hashLoweringSettings({
      ...base,
      policy: { chrome: 'compact' },
    });
    expect(compact).not.toBe(thick);
    expect(hashUiSceneValue(scene)).toBe(sceneHash);
  });
});
