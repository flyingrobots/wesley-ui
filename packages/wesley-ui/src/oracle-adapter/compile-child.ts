/**
 * Temporary oracle child for F1/F2. SDL → bijou-block/1 still uses Bijou
 * compileGraphqlBijouBlock from BIJOU_ROOT. F2 dual-compile also lowers and
 * hashes with Bijou's lowerBijouBlockToUiScene + hashUiSceneValue so the
 * parity gate can compare that oracle path to WUI emitUiScene + WUI hashes.
 *
 * Does not import `@flyingrobots/bijou` or any Surface/host package.
 * Wesley parse replacement remains deferred until a Wesley UI profile CLI exists
 * (parser retirement is out of scope for flyingrobots/wesley-ui#11).
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

interface OracleRequest {
  readonly sdl: string;
  readonly sourceName: string;
  readonly bijouRoot: string;
}

function writeResult(value: unknown, exit: number): never {
  process.stdout.write(`${JSON.stringify(value)}\n`);
  process.exit(exit);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function resolveCoreModule(bijouRoot: string, fileBase: string): string {
  const src = join(bijouRoot, 'packages/bijou/src/core', `${fileBase}.ts`);
  if (existsSync(src)) {
    return src;
  }
  const dist = join(bijouRoot, 'packages/bijou/dist/core', `${fileBase}.js`);
  if (existsSync(dist)) {
    return dist;
  }
  writeResult({
    ok: false,
    code: 'oracle-adapter-failed',
    message: `Bijou core module not found: ${fileBase} under ${bijouRoot}`,
  }, 1);
}

async function main(): Promise<void> {
  const raw: unknown = JSON.parse(readFileSync(0, 'utf8'));
  if (!isRecord(raw)) {
    writeResult({
      ok: false,
      code: 'oracle-adapter-failed',
      message: 'oracle-adapter child expected { sdl, sourceName, bijouRoot }',
    }, 1);
  }
  const sdl = raw['sdl'];
  const sourceName = raw['sourceName'];
  const bijouRoot = raw['bijouRoot'];
  if (typeof sdl !== 'string' || typeof sourceName !== 'string' || typeof bijouRoot !== 'string') {
    writeResult({
      ok: false,
      code: 'oracle-adapter-failed',
      message: 'oracle-adapter child expected { sdl, sourceName, bijouRoot }',
    }, 1);
  }
  const request: OracleRequest = { sdl, sourceName, bijouRoot };
  const compileUrl = pathToFileURL(resolveCoreModule(request.bijouRoot, 'graphql-bijou-block.part02')).href;
  const lowerUrl = pathToFileURL(resolveCoreModule(request.bijouRoot, 'graphql-bijou-block.part03')).href;
  const hashUrl = pathToFileURL(resolveCoreModule(request.bijouRoot, 'ui-scene-canonical')).href;
  const loadedCompile: unknown = await import(compileUrl);
  if (!isRecord(loadedCompile) || typeof loadedCompile['compileGraphqlBijouBlock'] !== 'function') {
    writeResult({
      ok: false,
      code: 'oracle-adapter-failed',
      message: 'loaded Bijou module has no compileGraphqlBijouBlock function',
    }, 1);
  }
  const compile = loadedCompile['compileGraphqlBijouBlock'] as (
    sdl: string,
    options: { readonly sourceName: string },
  ) => Record<string, unknown>;
  try {
    const artifact = compile(request.sdl, { sourceName: request.sourceName });
    const loadedLower: unknown = await import(lowerUrl);
    if (!isRecord(loadedLower) || typeof loadedLower['lowerBijouBlockToUiScene'] !== 'function') {
      writeResult({
        ok: false,
        code: 'oracle-adapter-failed',
        message: 'loaded Bijou module has no lowerBijouBlockToUiScene function',
      }, 1);
    }
    const lower = loadedLower['lowerBijouBlockToUiScene'] as (
      artifact: Record<string, unknown>,
    ) => unknown;
    const loadedHash: unknown = await import(hashUrl);
    if (!isRecord(loadedHash) || typeof loadedHash['hashUiSceneValue'] !== 'function') {
      writeResult({
        ok: false,
        code: 'oracle-adapter-failed',
        message: 'loaded Bijou module has no hashUiSceneValue function',
      }, 1);
    }
    const hash = loadedHash['hashUiSceneValue'] as (value: unknown) => string;
    const scene = lower(artifact);
    const sourceHash = artifact['sourceHash'];
    if (typeof sourceHash !== 'string') {
      writeResult({
        ok: false,
        code: 'oracle-adapter-failed',
        message: 'Bijou artifact missing sourceHash string',
      }, 1);
    }
    writeResult({
      ok: true,
      artifact,
      digests: {
        path: 'bijou-oracle',
        lowerer: 'lowerBijouBlockToUiScene',
        hasher: 'bijou.hashUiSceneValue',
        sourceHash,
        artifactHash: hash(artifact),
        sceneHash: hash(scene),
      },
    }, 0);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    writeResult({ ok: false, code: 'invalid-sdl', message }, 1);
  }
}

await main();
