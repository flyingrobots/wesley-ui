import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { findRepoRoot, resolveBijouRoot } from '../paths.js';

describe('oracle-adapter child module graph', () => {
  it('compiles without loading Surface or lowering modules', () => {
    const bijouRoot = resolveBijouRoot(undefined);
    expect(bijouRoot, 'BIJOU_ROOT or .oracle/bijou required').toBeDefined();
    const sdlPath = join(
      bijouRoot!,
      'examples/docs/fixtures/graphql/navigation-list.graphql',
    );
    const sdl = readFileSync(sdlPath, 'utf8');
    const child = fileURLToPath(new URL('./compile-child.ts', import.meta.url));
    const registerLoader = fileURLToPath(new URL('./register-no-surface.mjs', import.meta.url));
    const result = spawnSync(
      process.execPath,
      ['--import', 'tsx', '--import', registerLoader, child],
      {
        input: JSON.stringify({
          sdl,
          sourceName: 'examples/docs/fixtures/graphql/navigation-list.graphql',
          bijouRoot,
        }),
        encoding: 'utf8',
        maxBuffer: 16 * 1024 * 1024,
        cwd: findRepoRoot(),
        env: {
          ...process.env,
          WUI_ORACLE_BIJOU_ROOT: bijouRoot,
        },
      },
    );
    const stdout = result.stdout.trim();
    expect(result.status, result.stderr || stdout).toBe(0);
    const parsed = JSON.parse(stdout) as {
      ok?: boolean;
      artifact?: { artifactVersion?: string };
      digests?: { path?: string; lowerer?: string; sceneHash?: string };
    };
    expect(parsed.ok).toBe(true);
    expect(parsed.artifact?.artifactVersion).toBe('bijou-block/1');
    expect(parsed.digests?.path).toBe('bijou-oracle');
    expect(parsed.digests?.lowerer).toBe('lowerBijouBlockToUiScene');
    expect(parsed.digests?.sceneHash).toMatch(/^sha256:[0-9a-f]{64}$/u);
    // Refusal path: a direct import of Surface must fail under the same loader.
    const probe = `
      import { pathToFileURL } from 'node:url';
      import { join } from 'node:path';
      const url = pathToFileURL(join(process.env.WUI_ORACLE_BIJOU_ROOT, 'packages/bijou/src/ports/surface.ts')).href;
      await import(url);
    `;
    const probeResult = spawnSync(
      process.execPath,
      ['--import', 'tsx', '--import', registerLoader, '--input-type=module', '-e', probe],
      {
        encoding: 'utf8',
        env: {
          ...process.env,
          WUI_ORACLE_BIJOU_ROOT: bijouRoot,
        },
      },
    );
    expect(probeResult.status).not.toBe(0);
    expect(`${probeResult.stderr}${probeResult.stdout}`).toMatch(/refused to load Surface|lowering/i);
  });
});
