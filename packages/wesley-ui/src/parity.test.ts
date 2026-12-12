import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { runCli } from './cli.js';
import { compareParityDigests, verifyDualCompileParity } from './parity.js';
import { loadCompileProfile } from './profile.js';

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

describe('dual-compile parity gate (F2)', () => {
  it('passes on the frozen corpus when Bijou oracle and WUI digests agree', () => {
    const result = verifyDualCompileParity(bijouRoot());
    expect(result.ok, result.message).toBe(true);
    expect(result.checked).toBeGreaterThan(0);
    expect(result.comparisons.length).toBe(result.checked);
    for (const row of result.comparisons) {
      expect(row.oracle.path).toBe('bijou-oracle');
      expect(row.wui.path).toBe('wui');
      expect(row.oracle.lowerer).toBe('lowerBijouBlockToUiScene');
      expect(row.wui.emitter).toBe('emitUiScene');
      expect(row.oracle.sceneHash).toBe(row.wui.sceneHash);
      expect(row.oracle.artifactHash).toBe(row.wui.artifactHash);
      expect(row.oracle.sourceHash).toBe(row.wui.sourceHash);
    }
  });

  it('names both oracle and WUI paths so Bijou-only wrapping cannot false-green', () => {
    const result = verifyDualCompileParity(bijouRoot());
    expect(result.ok, result.message).toBe(true);
    const paths = new Set(result.comparisons.flatMap((row) => [row.oracle.path, row.wui.path]));
    expect(paths.has('bijou-oracle')).toBe(true);
    expect(paths.has('wui')).toBe(true);
    expect(paths.size).toBe(2);
    for (const row of result.comparisons) {
      expect(row.oracle.lowerer).not.toBe(row.wui.emitter);
      expect(row.wui.hasher).toBe('wui.hashUiSceneValue');
      expect(row.oracle.hasher).toBe('bijou.hashUiSceneValue');
    }
  });

  it('fails closed on digest mismatch without regenerating fixtures', () => {
    const profile = loadCompileProfile();
    const declared = profile.declaredDigests[0];
    expect(declared).toBeDefined();
    if (declared === undefined) {
      return;
    }
    const mismatched = compareParityDigests({
      path: declared.path,
      sdlSha256: declared.sdlSha256,
      oracle: {
        path: 'bijou-oracle',
        lowerer: 'lowerBijouBlockToUiScene',
        hasher: 'bijou.hashUiSceneValue',
        sourceHash: declared.sourceHash,
        artifactHash: declared.artifactHash,
        sceneHash: declared.sceneHash,
      },
      wui: {
        path: 'wui',
        emitter: 'emitUiScene',
        hasher: 'wui.hashUiSceneValue',
        sourceHash: declared.sourceHash,
        artifactHash: declared.artifactHash,
        sceneHash: 'sha256:0000000000000000000000000000000000000000000000000000000000000000',
      },
      declared,
    });
    expect(mismatched.ok).toBe(false);
    expect(mismatched.message).toMatch(/digest mismatch|sceneHash/i);
    expect(mismatched.message).not.toMatch(/regenerat/i);
    const corpusPath = join(repoRoot(), 'docs/oracle/dx-044-046-fixture-corpus.json');
    const before = readFileSync(corpusPath, 'utf8');
    expect(before).toContain(declared.sdlSha256);
    expect(readFileSync(corpusPath, 'utf8')).toBe(before);
  });

  it('keeps semantic digests stable across intentional whitespace SDL changes', () => {
    const root = bijouRoot();
    const profile = loadCompileProfile();
    const declared = profile.declaredDigests[0];
    expect(declared).toBeDefined();
    if (declared === undefined) {
      return;
    }
    const sdlPath = join(root, declared.path);
    const original = readFileSync(sdlPath, 'utf8');
    const spaced = `${original}\n\n`;
    expect(spaced).not.toBe(original);
    const result = verifyDualCompileParity(root, {
      sdlOverrides: {
        [declared.path]: spaced,
      },
    });
    expect(result.ok, result.message).toBe(true);
    const row = result.comparisons[0];
    expect(row).toBeDefined();
    if (row === undefined) {
      return;
    }
    expect(row.sdlSha256).not.toBe(declared.sdlSha256);
    expect(row.oracle.sceneHash).toBe(declared.sceneHash);
    expect(row.wui.sceneHash).toBe(declared.sceneHash);
    expect(row.oracle.artifactHash).toBe(declared.artifactHash);
    expect(row.wui.artifactHash).toBe(declared.artifactHash);
  });

  it('CLI --verify-parity exits 0 on matching corpus digests', () => {
    const lines: string[] = [];
    const code = runCli(['--verify-parity', '--bijou-root', bijouRoot()], {
      writeOut: (line) => lines.push(line),
      writeErr: (line) => lines.push(line),
    });
    expect(code).toBe(0);
    const payload = JSON.parse(lines[0] ?? '{}') as {
      ok?: boolean;
      _schema?: { id?: string };
      oraclePath?: string;
      wuiPath?: string;
    };
    expect(payload.ok).toBe(true);
    expect(payload._schema?.id).toBe('wui.verify.parity');
    expect(payload.oraclePath).toBe('bijou-oracle');
    expect(payload.wuiPath).toBe('wui');
  });
});
