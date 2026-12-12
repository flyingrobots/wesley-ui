import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { compileSdl } from './compile.js';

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

describe('invalid SDL', () => {
  it('returns a typed invalid-sdl failure when required @bijouI18n is missing', () => {
    const path = join(bijouRoot(), 'examples/docs/fixtures/graphql/navigation-list.graphql');
    const source = readFileSync(path, 'utf8').replace(
      '\n    @bijouI18n(key: "dogfood.navigation.itemCount", fallback: "Items: 7")',
      '',
    );
    const result = compileSdl({
      sdl: source,
      sourceName: 'examples/docs/fixtures/graphql/navigation-list.graphql',
      bijouRoot: bijouRoot(),
    });
    expect(result.ok).toBe(false);
    if (result.ok) {
      return;
    }
    expect(result.code).toBe('invalid-sdl');
    expect(result.message).toMatch(/bijouI18n/);
  });
});
