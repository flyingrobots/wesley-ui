import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { runCli } from './cli.js';
import { compileSdl, wuiDigestsMatchEmittedScene } from './compile.js';
import { emitUiScene } from './emit-scene.js';
import { hashUiSceneValue } from './hash.js';
import { compileSdlViaOracle } from './oracle-adapter/index.js';
import { compareParityDigests, verifyDualCompileParity } from './parity.js';
import { loadCompileProfile } from './profile.js';
import type { BijouBlockArtifact, UiSceneIr } from './types.js';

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
    expect(result.pathEvidence.oracleCompileCalls).toBe(result.checked);
    expect(result.pathEvidence.wuiCompileCalls).toBe(result.checked);
    expect(result.pathEvidence.emitSceneCalls).toBe(result.checked);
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

  it('records distinct path evidence; path-id labels alone are not the wrap defense', () => {
    const result = verifyDualCompileParity(bijouRoot());
    expect(result.ok, result.message).toBe(true);
    expect(result.oraclePath).toBe('bijou-oracle');
    expect(result.wuiPath).toBe('wui');
    expect(result.pathEvidence.oracleCompileCalls).toBeGreaterThan(0);
    expect(result.pathEvidence.wuiCompileCalls).toBe(result.pathEvidence.oracleCompileCalls);
    expect(result.pathEvidence.emitSceneCalls).toBe(result.pathEvidence.wuiCompileCalls);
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
      pathEvidence?: {
        oracleCompileCalls?: number;
        wuiCompileCalls?: number;
        emitSceneCalls?: number;
      };
    };
    expect(payload.ok).toBe(true);
    expect(payload._schema?.id).toBe('wui.verify.parity');
    expect(payload.oraclePath).toBe('bijou-oracle');
    expect(payload.wuiPath).toBe('wui');
    expect(payload.pathEvidence?.oracleCompileCalls).toBeGreaterThan(0);
    expect(payload.pathEvidence?.wuiCompileCalls).toBe(payload.pathEvidence?.oracleCompileCalls);
    expect(payload.pathEvidence?.emitSceneCalls).toBe(payload.pathEvidence?.wuiCompileCalls);
  });

  it('refuses one-path WUI results that skip compileSdl / omit an emitted scene', () => {
    const root = bijouRoot();
    const result = verifyDualCompileParity(root, {
      compileWui: (input) => {
        const oracle = compileSdlViaOracle(input.sdl, input.sourceName, input.bijouRoot);
        if (!oracle.ok) {
          return oracle;
        }
        return {
          ok: true as const,
          sourceHash: oracle.digests.sourceHash,
          artifactHash: oracle.digests.artifactHash,
          sceneHash: oracle.digests.sceneHash,
          artifact: oracle.artifact,
          sdlSha256: '0000000000000000000000000000000000000000000000000000000000000000',
          sourceName: input.sourceName,
          // deliberate: no scene — one-path wrap
        } as ReturnType<typeof compileSdl>;
      },
    });
    expect(result.ok).toBe(false);
    expect(result.message).toMatch(/no emitted scene|wrap\/copy refused/i);
  });

  it('refuses WUI digests copied from oracle when emitUiScene diverges', () => {
    const root = bijouRoot();
    const diverge = (artifact: BijouBlockArtifact): UiSceneIr => {
      const scene = emitUiScene(artifact);
      return { ...scene, id: `${scene.id}.wrap-mutant` };
    };
    const result = verifyDualCompileParity(root, {
      wuiCompileDeps: { emitScene: diverge },
      compileWui: (input, deps) => {
        const real = compileSdl(input, deps);
        if (!real.ok) {
          return real;
        }
        const oracle = compileSdlViaOracle(input.sdl, input.sourceName, input.bijouRoot);
        if (!oracle.ok) {
          return oracle;
        }
        // wrap-oracle-digests-with-wui-labels: keep diverging scene, steal oracle digests
        return {
          ...real,
          sourceHash: oracle.digests.sourceHash,
          artifactHash: oracle.digests.artifactHash,
          sceneHash: oracle.digests.sceneHash,
        };
      },
    });
    expect(result.ok).toBe(false);
    expect(result.message).toMatch(/wrap\/copy refused|not hashes of the emitted/i);
  });

  it('refuses WUI path that returns a scene without calling emitScene (Bijou-lowerer wrap)', () => {
    const root = bijouRoot();
    const result = verifyDualCompileParity(root, {
      compileWui: (input, deps) => {
        void deps; // ignore tracked emitScene — Moriarty wrap-bijou-lowerer-scene-skips-emituiscene
        const oracle = compileSdlViaOracle(input.sdl, input.sourceName, input.bijouRoot);
        if (!oracle.ok) {
          return oracle;
        }
        // Matching-hash stand-in that is not emitUiScene output (ids/hashes can still look corpus-like).
        const scene = emitUiScene(oracle.artifact);
        const forged = { ...scene, id: scene.id }; // new object; we will not call deps.emitScene
        const sourceBody: Record<string, unknown> = { ...oracle.artifact };
        delete sourceBody['sourceHash'];
        const sourceHash = hashUiSceneValue(sourceBody);
        const artifact = { ...oracle.artifact, sourceHash };
        return {
          ok: true as const,
          artifact,
          scene: forged,
          sourceHash,
          artifactHash: hashUiSceneValue(artifact),
          sceneHash: hashUiSceneValue(forged),
          sdlSha256: '0000000000000000000000000000000000000000000000000000000000000000',
          sourceName: input.sourceName,
        };
      },
    });
    expect(result.ok).toBe(false);
    expect(result.message).toMatch(/skipped emitUiScene|Bijou-lowerer wrap refused/i);
    expect(result.pathEvidence.emitSceneCalls).toBe(0);
  });

  it('refuses call-and-discard: emitScene runs but compared scene is not its result', () => {
    const root = bijouRoot();
    const result = verifyDualCompileParity(root, {
      compileWui: (input, deps) => {
        const oracle = compileSdlViaOracle(input.sdl, input.sourceName, input.bijouRoot);
        if (!oracle.ok) {
          return oracle;
        }
        const emit = deps?.emitScene ?? emitUiScene;
        const sourceBody: Record<string, unknown> = { ...oracle.artifact };
        delete sourceBody['sourceHash'];
        const sourceHash = hashUiSceneValue(sourceBody);
        const artifact = { ...oracle.artifact, sourceHash };
        void emit(artifact); // satisfy emitSceneCalls
        // Discard emit result; return a different scene object (Bijou-lowerer / forged).
        const discarded = {
          irVersion: 'ui-scene-ir/1' as const,
          id: artifact.rootNodeId.replace(/\.root$/, '') || 'dogfood.navigation',
          rootNodeId: artifact.rootNodeId,
          nodes: [{ id: artifact.rootNodeId, kind: 'group' as const }],
          actions: [],
          bindings: [],
        };
        return {
          ok: true as const,
          artifact,
          scene: discarded as ReturnType<typeof emitUiScene>,
          sourceHash,
          artifactHash: hashUiSceneValue(artifact),
          sceneHash: hashUiSceneValue(discarded),
          sdlSha256: '0000000000000000000000000000000000000000000000000000000000000000',
          sourceName: input.sourceName,
        };
      },
    });
    expect(result.ok).toBe(false);
    expect(result.message).toMatch(/not the tracked emitScene result|call-and-discard/i);
  });

  it('refuses call-and-discard when emit diverges but returned scene keeps corpus digests', () => {
    const root = bijouRoot();
    const result = verifyDualCompileParity(root, {
      wuiCompileDeps: {
        emitScene: (artifact) => {
          const scene = emitUiScene(artifact);
          return { ...scene, id: `${scene.id}.broken-emit` };
        },
      },
      compileWui: (input, deps) => {
        const oracle = compileSdlViaOracle(input.sdl, input.sourceName, input.bijouRoot);
        if (!oracle.ok) {
          return oracle;
        }
        const emit = deps?.emitScene ?? emitUiScene;
        const sourceBody: Record<string, unknown> = { ...oracle.artifact };
        delete sourceBody['sourceHash'];
        const sourceHash = hashUiSceneValue(sourceBody);
        const artifact = { ...oracle.artifact, sourceHash };
        void emit(artifact); // broken emit — discard
        const kept = emitUiScene(artifact); // corpus-matching scene, not the tracked emit result
        return {
          ok: true as const,
          artifact,
          scene: kept,
          sourceHash,
          artifactHash: hashUiSceneValue(artifact),
          sceneHash: hashUiSceneValue(kept),
          sdlSha256: '0000000000000000000000000000000000000000000000000000000000000000',
          sourceName: input.sourceName,
        };
      },
    });
    expect(result.ok).toBe(false);
    expect(result.message).toMatch(/not the tracked emitScene result|call-and-discard/i);
  });

  it('compileSdl digests always rehash from the emitted scene', () => {
    const root = bijouRoot();
    const profile = loadCompileProfile();
    const declared = profile.declaredDigests[0];
    expect(declared).toBeDefined();
    if (declared === undefined) {
      return;
    }
    const sdl = readFileSync(join(root, declared.path), 'utf8');
    const result = compileSdl({
      sdl,
      sourceName: declared.sourceName,
      bijouRoot: root,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(wuiDigestsMatchEmittedScene(result)).toBe(true);
    expect(result.sceneHash).toBe(hashUiSceneValue(result.scene));
  });
});
