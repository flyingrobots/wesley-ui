/**
 * Dual-compile parity gate (F2 / flyingrobots/wesley-ui#11).
 *
 * Compares Bijou oracle digests (lowerBijouBlockToUiScene + bijou.hashUiSceneValue)
 * to the WUI path (emitUiScene + wui.hashUiSceneValue) on the T1 frozen corpus.
 * Comparator alphabet and field list come from R1 inventory; input pin from T1.
 * Mismatch fails closed; this module never regenerates fixtures or goldens.
 *
 * Path-id labels alone do not prove distinct execution. The gate requires a real
 * WUI compile result whose digests rehash from the emitted scene/artifact, and
 * records call evidence so one-path/wrap mutants cannot false-green.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compileSdl, wuiDigestsMatchEmittedScene, type CompileSdlDeps } from './compile.js';
import { emitUiScene } from './emit-scene.js';
import { hashUiSceneValue, sha256FileBytesHex, stableJsonStringify } from './hash.js';
import { compileSdlViaOracle } from './oracle-adapter/index.js';
import { findRepoRoot } from './paths.js';
import { loadCompileProfile } from './profile.js';
import type { BijouBlockArtifact, DeclaredDigest, UiSceneIr } from './types.js';

export interface ParityPathDigests {
  readonly path: 'bijou-oracle' | 'wui';
  readonly sourceHash: string;
  readonly artifactHash: string;
  readonly sceneHash: string;
  readonly lowerer?: 'lowerBijouBlockToUiScene';
  readonly emitter?: 'emitUiScene';
  readonly hasher: 'bijou.hashUiSceneValue' | 'wui.hashUiSceneValue';
}

export interface ParityComparison {
  readonly path: string;
  readonly sdlSha256: string;
  readonly oracle: ParityPathDigests;
  readonly wui: ParityPathDigests;
}

export interface ParityPathEvidence {
  readonly oracleCompileCalls: number;
  readonly wuiCompileCalls: number;
  /** Times the WUI `emitScene` dependency ran. Must equal `checked`; skipping emitUiScene fails closed. */
  readonly emitSceneCalls: number;
}

export interface ParityResult {
  readonly ok: boolean;
  readonly checked: number;
  readonly message: string;
  readonly comparisons: readonly ParityComparison[];
  readonly oraclePath: 'bijou-oracle';
  readonly wuiPath: 'wui';
  readonly pathEvidence: ParityPathEvidence;
}

export interface ParityOptions {
  readonly sdlOverrides?: Readonly<Record<string, string>>;
  readonly compileOracle?: typeof compileSdlViaOracle;
  readonly compileWui?: typeof compileSdl;
  readonly wuiCompileDeps?: CompileSdlDeps;
  readonly hashValue?: (value: unknown) => string;
}

export function compareParityDigests(input: {
  readonly path: string;
  readonly sdlSha256: string;
  readonly oracle: ParityPathDigests;
  readonly wui: ParityPathDigests;
  readonly declared: Pick<DeclaredDigest, 'sourceHash' | 'artifactHash' | 'sceneHash' | 'sdlSha256'>;
}): { readonly ok: boolean; readonly message: string } {
  if (input.oracle.path !== 'bijou-oracle' || input.wui.path !== 'wui') {
    return {
      ok: false,
      message: `parity paths must be bijou-oracle and wui for ${input.path}`,
    };
  }
  if (input.oracle.lowerer !== 'lowerBijouBlockToUiScene' || input.wui.emitter !== 'emitUiScene') {
    return {
      ok: false,
      message: `parity must invoke distinct lowerer/emitter for ${input.path}`,
    };
  }
  if (input.oracle.hasher !== 'bijou.hashUiSceneValue' || input.wui.hasher !== 'wui.hashUiSceneValue') {
    return {
      ok: false,
      message: `parity must invoke distinct hashers for ${input.path}`,
    };
  }
  const pairs: readonly (readonly [string, string, string])[] = [
    ['sourceHash', input.oracle.sourceHash, input.wui.sourceHash],
    ['artifactHash', input.oracle.artifactHash, input.wui.artifactHash],
    ['sceneHash', input.oracle.sceneHash, input.wui.sceneHash],
  ];
  for (const [name, oracleValue, wuiValue] of pairs) {
    if (oracleValue !== wuiValue) {
      return {
        ok: false,
        message: `digest mismatch for ${input.path}: ${name} oracle=${oracleValue} wui=${wuiValue}`,
      };
    }
  }
  if (
    input.oracle.sourceHash !== input.declared.sourceHash
    || input.oracle.artifactHash !== input.declared.artifactHash
    || input.oracle.sceneHash !== input.declared.sceneHash
  ) {
    return {
      ok: false,
      message: `digest mismatch for ${input.path}: oracle digests disagree with profile declared digests (sceneHash ${input.oracle.sceneHash})`,
    };
  }
  return { ok: true, message: `parity ok for ${input.path}` };
}

export function verifyDualCompileParity(
  bijouRoot: string,
  options: ParityOptions = {},
): ParityResult {
  const repoRoot = findRepoRoot();
  const corpusPath = join(repoRoot, 'docs/oracle/dx-044-046-fixture-corpus.json');
  if (!existsSync(corpusPath)) {
    return emptyFail(`missing corpus manifest: ${corpusPath}`);
  }
  if (!existsSync(bijouRoot)) {
    return emptyFail(`missing BIJOU_ROOT: ${bijouRoot}`);
  }
  const corpus = parseCorpus(JSON.parse(readFileSync(corpusPath, 'utf8')));
  const profile = loadCompileProfile(repoRoot);
  const compileOracle = options.compileOracle ?? compileSdlViaOracle;
  const compileWui = options.compileWui ?? compileSdl;
  const hashValue = options.hashValue ?? hashUiSceneValue;
  const comparisons: ParityComparison[] = [];
  let checked = 0;
  let oracleCompileCalls = 0;
  let wuiCompileCalls = 0;
  let emitSceneCalls = 0;
  const evidence = (): ParityPathEvidence => ({
    oracleCompileCalls,
    wuiCompileCalls,
    emitSceneCalls,
  });
  for (const fixture of corpus.fixtures) {
    const declared = profile.declaredDigests.find((row) => row.path === fixture.path);
    if (declared === undefined) {
      return failAt(checked, comparisons, `profile has no declared digest for ${fixture.path}`, evidence());
    }
    const override = options.sdlOverrides?.[fixture.path];
    const sdlPath = join(bijouRoot, fixture.path);
    let sdl: string;
    let sdlBytes: Uint8Array;
    if (override !== undefined) {
      sdl = override;
      sdlBytes = new TextEncoder().encode(override);
    } else {
      if (!existsSync(sdlPath)) {
        return failAt(checked, comparisons, `missing fixture file: ${sdlPath}`, evidence());
      }
      sdlBytes = new Uint8Array(readFileSync(sdlPath));
      sdl = new TextDecoder('utf8').decode(sdlBytes);
      const sdlSha256 = sha256FileBytesHex(sdlBytes);
      if (sdlSha256 !== fixture.sha256) {
        return failAt(
          checked,
          comparisons,
          `SDL-byte digest mismatch for ${fixture.path}: got ${sdlSha256}`,
          evidence(),
        );
      }
      if (sdlSha256 !== declared.sdlSha256) {
        return failAt(checked, comparisons, `declared sdlSha256 mismatch for ${fixture.path}`, evidence());
      }
    }
    const sdlSha256 = sha256FileBytesHex(sdlBytes);
    oracleCompileCalls += 1;
    const oracle = compileOracle(sdl, declared.sourceName, bijouRoot);
    if (!oracle.ok) {
      return failAt(checked, comparisons, oracle.message, evidence());
    }
    const emitBefore = emitSceneCalls;
    let lastEmitted: UiSceneIr | undefined;
    const baseEmit: (artifact: BijouBlockArtifact) => UiSceneIr =
      options.wuiCompileDeps?.emitScene ?? emitUiScene;
    const trackedEmit = (artifact: BijouBlockArtifact): UiSceneIr => {
      emitSceneCalls += 1;
      lastEmitted = baseEmit(artifact);
      return lastEmitted;
    };
    wuiCompileCalls += 1;
    const wui = compileWui(
      {
        sdl,
        sourceName: declared.sourceName,
        bijouRoot,
      },
      {
        ...options.wuiCompileDeps,
        emitScene: trackedEmit,
      },
    );
    if (!wui.ok) {
      return failAt(checked, comparisons, wui.message, evidence());
    }
    if (!('scene' in wui) || wui.scene === undefined) {
      return failAt(
        checked,
        comparisons,
        `WUI path returned no emitted scene for ${fixture.path}`,
        evidence(),
      );
    }
    if (emitSceneCalls !== emitBefore + 1 || lastEmitted === undefined) {
      return failAt(
        checked,
        comparisons,
        `WUI path skipped emitUiScene for ${fixture.path} (Bijou-lowerer wrap refused)`,
        evidence(),
      );
    }
    if (!scenesBoundToEmitResult(wui.scene, lastEmitted)) {
      return failAt(
        checked,
        comparisons,
        `compared WUI scene is not the tracked emitScene result for ${fixture.path} (call-and-discard wrap refused)`,
        evidence(),
      );
    }
    if (!wuiDigestsMatchEmittedScene(wui, hashValue)) {
      return failAt(
        checked,
        comparisons,
        `WUI digests are not hashes of the emitted scene/artifact for ${fixture.path} (wrap/copy refused)`,
        evidence(),
      );
    }
    const wuiDigests: ParityPathDigests = {
      path: 'wui',
      emitter: 'emitUiScene',
      hasher: 'wui.hashUiSceneValue',
      sourceHash: wui.sourceHash,
      artifactHash: wui.artifactHash,
      sceneHash: wui.sceneHash,
    };
    const compared = compareParityDigests({
      path: fixture.path,
      sdlSha256,
      oracle: oracle.digests,
      wui: wuiDigests,
      declared,
    });
    if (!compared.ok) {
      return failAt(checked, comparisons, compared.message, evidence());
    }
    comparisons.push({
      path: fixture.path,
      sdlSha256,
      oracle: oracle.digests,
      wui: wuiDigests,
    });
    checked += 1;
  }
  if (
    oracleCompileCalls !== checked
    || wuiCompileCalls !== checked
    || emitSceneCalls !== checked
  ) {
    return failAt(
      checked,
      comparisons,
      `path evidence mismatch: oracleCompileCalls=${String(oracleCompileCalls)} wuiCompileCalls=${String(wuiCompileCalls)} emitSceneCalls=${String(emitSceneCalls)} checked=${String(checked)}`,
      evidence(),
    );
  }
  return {
    ok: true,
    checked,
    message: `parity verified ${String(checked)} live fixture(s) (bijou-oracle vs wui)`,
    comparisons,
    oraclePath: 'bijou-oracle',
    wuiPath: 'wui',
    pathEvidence: evidence(),
  };
}

function emptyFail(message: string): ParityResult {
  return {
    ok: false,
    checked: 0,
    message,
    comparisons: [],
    oraclePath: 'bijou-oracle',
    wuiPath: 'wui',
    pathEvidence: { oracleCompileCalls: 0, wuiCompileCalls: 0, emitSceneCalls: 0 },
  };
}

function failAt(
  checked: number,
  comparisons: readonly ParityComparison[],
  message: string,
  pathEvidence: ParityPathEvidence,
): ParityResult {
  return {
    ok: false,
    checked,
    message,
    comparisons,
    oraclePath: 'bijou-oracle',
    wuiPath: 'wui',
    pathEvidence,
  };
}

/** Compared scene must be the tracked emitScene return (same object or stable-JSON equal). */
export function scenesBoundToEmitResult(returned: UiSceneIr, emitted: UiSceneIr): boolean {
  if (returned === emitted) {
    return true;
  }
  try {
    return (
      stableJsonStringify(returned, 'ui-scene-ir/1')
      === stableJsonStringify(emitted, 'ui-scene-ir/1')
    );
  } catch {
    return false;
  }
}

function parseCorpus(raw: unknown): { fixtures: readonly { path: string; sha256: string }[] } {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('corpus manifest is not an object');
  }
  const fixtures = (raw as Record<string, unknown>)['fixtures'];
  if (!Array.isArray(fixtures)) {
    throw new Error('corpus manifest missing fixtures[]');
  }
  return {
    fixtures: fixtures.map((row, index) => {
      if (row === null || typeof row !== 'object' || Array.isArray(row)) {
        throw new Error(`corpus fixtures[${String(index)}] is not an object`);
      }
      const record = row as Record<string, unknown>;
      if (typeof record['path'] !== 'string' || typeof record['sha256'] !== 'string') {
        throw new Error(`corpus fixtures[${String(index)}] needs path and sha256`);
      }
      return { path: record['path'], sha256: record['sha256'] };
    }),
  };
}
