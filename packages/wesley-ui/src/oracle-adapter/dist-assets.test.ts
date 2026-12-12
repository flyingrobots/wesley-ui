import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { findRepoRoot, resolveBijouRoot } from '../paths.js';

describe('oracle-adapter dist assets', () => {
  it('build copies loaders and dist compile works without Surface', () => {
    const repo = findRepoRoot();
    const build = spawnSync('npm', ['run', 'build'], {
      cwd: repo,
      encoding: 'utf8',
      env: process.env,
    });
    expect(build.status, build.stderr || build.stdout).toBe(0);
    const distAdapter = join(repo, 'packages/wesley-ui/dist/oracle-adapter');
    expect(existsSync(join(distAdapter, 'register-no-surface.mjs'))).toBe(true);
    expect(existsSync(join(distAdapter, 'no-surface-loader.mjs'))).toBe(true);
    expect(existsSync(join(distAdapter, 'surface-free-ui-scene-ir.js'))).toBe(true);
    expect(existsSync(join(distAdapter, 'compile-child.js'))).toBe(true);

    const bijouRoot = resolveBijouRoot(undefined);
    expect(bijouRoot).toBeDefined();
    const sdl = readFileSync(
      join(bijouRoot!, 'examples/docs/fixtures/graphql/navigation-list.graphql'),
      'utf8',
    );
    const probe = `
      import { compileSdlViaOracle } from './packages/wesley-ui/dist/oracle-adapter/index.js';
      const r = compileSdlViaOracle(${JSON.stringify(sdl)}, 'examples/docs/fixtures/graphql/navigation-list.graphql', ${JSON.stringify(bijouRoot)});
      if (!r.ok) { console.error(JSON.stringify(r)); process.exit(1); }
      console.log(JSON.stringify({ ok: true, artifactVersion: r.artifact.artifactVersion }));
    `;
    const run = spawnSync(process.execPath, ['--input-type=module', '-e', probe], {
      cwd: repo,
      encoding: 'utf8',
      env: process.env,
    });
    expect(run.status, run.stderr || run.stdout).toBe(0);
    const line = JSON.parse(run.stdout.trim()) as { ok: boolean; artifactVersion: string };
    expect(line.ok).toBe(true);
    expect(line.artifactVersion).toBe('bijou-block/1');
  });
});
