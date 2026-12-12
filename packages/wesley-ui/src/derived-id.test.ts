import { describe, expect, it } from 'vitest';
import { assertNoDerivedIdCollision, hashDerivedOccurrenceId } from './derived-id.js';
import { isSha256Digest } from './hash.js';

describe('derived occurrence IDs', () => {
  it('hashes the adopted scope tuple as sha256: plus 64 hex', () => {
    const digest = hashDerivedOccurrenceId({
      adapterProfile: 'wui-compile/1@ui-scene-ir/1',
      expansionPath: [{ originId: 'field:title', slot: 'bloom:control' }],
      sceneHash: 'sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      sceneId: 'dogfood.navigation',
    });
    expect(isSha256Digest(digest)).toBe(true);
  });

  it('refuses a derived ID that collides with an authored occurrence ID', () => {
    expect(() => assertNoDerivedIdCollision(['dogfood.navigation.root'], ['dogfood.navigation.root']))
      .toThrow(/derived-id-collision/);
  });
});
