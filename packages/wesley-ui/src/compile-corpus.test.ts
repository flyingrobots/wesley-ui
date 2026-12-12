import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { compileSdlFile } from './compile.js';
import { isSha256Digest } from './hash.js';
import { loadCompileProfile } from './profile.js';
import { verifyFrozenCorpus } from './verify-corpus.js';

function repoRoot(): string {
  let dir = dirname(fileURLToPath(import.meta.url));
  for (;;) {
    if (existsSync(join(dir, 'docs/oracle/dx-044-046-fixture-corpus.json'))) {
      return dir;
    }
    const parent = dirname(dir);
    if (parent === dir) {
      throw new Error('wesley-ui repository root not found');
    }
    dir = parent;
  }
}

function bijouRoot(): string {
  const fromEnv = process.env['BIJOU_ROOT'];
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  const nested = join(repoRoot(), '.oracle/bijou');
  if (existsSync(join(nested, 'examples/docs/fixtures/graphql/navigation-list.graphql'))) {
    return nested;
  }
  throw new Error('BIJOU_ROOT is not set and .oracle/bijou is absent');
}

describe('frozen corpus compile', () => {
  it('compiles each live fixture entry to the profile’s declared sceneHash', () => {
    const profile = loadCompileProfile();
    const root = bijouRoot();
    const corpus = JSON.parse(
      readFileSync(join(repoRoot(), 'docs/oracle/dx-044-046-fixture-corpus.json'), 'utf8'),
    ) as { fixtures: readonly { path: string }[] };
    expect(corpus.fixtures.length).toBeGreaterThan(0);
    for (const fixture of corpus.fixtures) {
      const declared = profile.declaredDigests.find((row) => row.path === fixture.path);
      expect(declared, fixture.path).toBeDefined();
      if (declared === undefined) {
        continue;
      }
      const result = compileSdlFile({
        sdlPath: join(root, fixture.path),
        sourceName: declared.sourceName,
        bijouRoot: root,
      });
      expect(result.ok, result.ok ? '' : result.message).toBe(true);
      if (!result.ok) {
        continue;
      }
      expect(isSha256Digest(result.sceneHash)).toBe(true);
      expect(result.sceneHash).toBe(declared.sceneHash);
      expect(result.sourceHash).toBe(declared.sourceHash);
      expect(result.artifactHash).toBe(declared.artifactHash);
      expect(result.scene.irVersion).toBe('ui-scene-ir/1');
      expect(result.scene.id).toBe('dogfood.navigation');
    }
  });

  it('verifyFrozenCorpus fails when the live fixture file is missing', () => {
    const result = verifyFrozenCorpus(join(repoRoot(), 'does-not-exist-bijou-root'));
    expect(result.ok).toBe(false);
    expect(result.message).toMatch(/missing/i);
  });
});
