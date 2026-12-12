import { describe, expect, it } from 'vitest';
import { hashUiSceneValue, isSha256Digest, sha256FileBytesHex, stableJsonStringify } from './hash.js';

describe('WUI digest alphabet', () => {
  it('emits sha256: plus 64 lowercase hex for scene values', () => {
    const digest = hashUiSceneValue({ id: 'probe', irVersion: 'ui-scene-ir/1' });
    expect(digest).toMatch(/^sha256:[0-9a-f]{64}$/);
    expect(isSha256Digest(digest)).toBe(true);
  });

  it('sorts object keys before hashing so insertion order does not change the digest', () => {
    const left = hashUiSceneValue({ b: 1, a: 2 });
    const right = hashUiSceneValue({ a: 2, b: 1 });
    expect(left).toBe(right);
  });

  it('stringifies compact JSON with sorted keys', () => {
    expect(stableJsonStringify({ b: 1, a: { z: true, m: null } }, 'ui-scene-ir/1')).toBe(
      '{"a":{"m":null,"z":true},"b":1}',
    );
  });
});

describe('SDL-byte pin alphabet', () => {
  it('hashes exact bytes as unprefixed 64 lowercase hex', () => {
    const digest = sha256FileBytesHex(new TextEncoder().encode('abc'));
    expect(digest).toMatch(/^[0-9a-f]{64}$/);
    expect(digest).not.toMatch(/^sha256:/);
  });
});
