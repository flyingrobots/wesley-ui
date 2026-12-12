import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export function findRepoRoot(start = fileURLToPath(new URL('.', import.meta.url))): string {
  let dir = start;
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

export function resolveBijouRoot(explicit: string | undefined): string | undefined {
  if (explicit !== undefined && explicit.length > 0) {
    return explicit;
  }
  const fromEnv = process.env['BIJOU_ROOT'];
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  const nested = join(findRepoRoot(), '.oracle/bijou');
  if (existsSync(join(nested, 'examples/docs/fixtures/graphql/navigation-list.graphql'))) {
    return nested;
  }
  return undefined;
}
