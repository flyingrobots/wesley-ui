import { existsSync, readFileSync } from 'node:fs';
import { emitUiScene } from './emit-scene.js';
import { hashUiSceneValue, sha256FileBytesHex } from './hash.js';
import { compileSdlViaOracle } from './oracle-adapter/index.js';
import type { BijouBlockArtifact, CompileResult, UiSceneIr } from './types.js';

export interface CompileSdlDeps {
  readonly compileOracle?: typeof compileSdlViaOracle;
  readonly emitScene?: (artifact: BijouBlockArtifact) => UiSceneIr;
  readonly hashValue?: (value: unknown) => string;
}

export function compileSdl(
  input: {
    readonly sdl: string;
    readonly sourceName: string;
    readonly bijouRoot: string;
  },
  deps: CompileSdlDeps = {},
): CompileResult {
  if (input.bijouRoot.length === 0 || !existsSync(input.bijouRoot)) {
    return {
      ok: false,
      code: 'missing-bijou-root',
      message: `missing BIJOU_ROOT: ${input.bijouRoot}`,
    };
  }
  const compileOracle = deps.compileOracle ?? compileSdlViaOracle;
  const emitScene = deps.emitScene ?? emitUiScene;
  const hashValue = deps.hashValue ?? hashUiSceneValue;
  const oracle = compileOracle(input.sdl, input.sourceName, input.bijouRoot);
  if (!oracle.ok) {
    return oracle;
  }
  const hashed = withWuiHashes(oracle.artifact, hashValue);
  const scene = emitScene(hashed.artifact);
  const sceneHash = hashValue(scene);
  return {
    ok: true,
    artifact: hashed.artifact,
    scene,
    sourceHash: hashed.sourceHash,
    artifactHash: hashed.artifactHash,
    sceneHash,
    sdlSha256: sha256FileBytesHex(new TextEncoder().encode(input.sdl)),
    sourceName: input.sourceName,
  };
}

export function compileSdlFile(input: {
  readonly sdlPath: string;
  readonly sourceName?: string;
  readonly bijouRoot: string;
}): CompileResult {
  if (!existsSync(input.sdlPath)) {
    return {
      ok: false,
      code: 'missing-file',
      message: `missing SDL file: ${input.sdlPath}`,
    };
  }
  const bytes = new Uint8Array(readFileSync(input.sdlPath));
  const sdl = new TextDecoder('utf8').decode(bytes);
  const sourceName = input.sourceName ?? input.sdlPath;
  const compiled = compileSdl({
    sdl,
    sourceName,
    bijouRoot: input.bijouRoot,
  });
  if (!compiled.ok) {
    return compiled;
  }
  return {
    ...compiled,
    sdlSha256: sha256FileBytesHex(bytes),
  };
}

/** True when reported digests are the WUI hashes of the returned artifact/scene. */
export function wuiDigestsMatchEmittedScene(result: {
  readonly artifact: BijouBlockArtifact;
  readonly scene: UiSceneIr;
  readonly sourceHash: string;
  readonly artifactHash: string;
  readonly sceneHash: string;
}, hashValue: (value: unknown) => string = hashUiSceneValue): boolean {
  const body: Record<string, unknown> = { ...result.artifact };
  delete body['sourceHash'];
  const sourceHash = hashValue(body);
  const withHash = { ...result.artifact, sourceHash };
  return (
    result.sourceHash === sourceHash
    && result.artifactHash === hashValue(withHash)
    && result.sceneHash === hashValue(result.scene)
  );
}

function withWuiHashes(
  artifact: BijouBlockArtifact,
  hashValue: (value: unknown) => string,
): {
  readonly artifact: BijouBlockArtifact;
  readonly sourceHash: string;
  readonly artifactHash: string;
} {
  const body: Record<string, unknown> = { ...artifact };
  delete body['sourceHash'];
  const sourceHash = hashValue(body);
  const withHash = { ...artifact, sourceHash };
  return {
    artifact: withHash,
    sourceHash,
    artifactHash: hashValue(withHash),
  };
}
