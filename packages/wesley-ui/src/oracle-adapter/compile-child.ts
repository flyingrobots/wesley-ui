/**
 * Temporary F1 oracle child. F2 (flyingrobots/wesley-ui#11) replaces this with Wesley parse.
 *
 * Loads Bijou `compileGraphqlBijouBlock` from BIJOU_ROOT source or dist files.
 * Does not import `@flyingrobots/bijou` or any Surface/host package.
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

function resolveCompileModule(bijouRoot: string): string {
  // Prefer pin source over gitignored dist (F-4): dist may diverge from T1.
  const src = join(bijouRoot, 'packages/bijou/src/core/graphql-bijou-block.part02.ts');
  if (existsSync(src)) {
    return src;
  }
  const dist = join(bijouRoot, 'packages/bijou/dist/core/graphql-bijou-block.part02.js');
  if (existsSync(dist)) {
    return dist;
  }
  writeResult({
    ok: false,
    code: 'oracle-adapter-failed',
    message: `Bijou compileGraphqlBijouBlock module not found under ${bijouRoot}`,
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
  const moduleUrl = pathToFileURL(resolveCompileModule(request.bijouRoot)).href;
  const loaded: unknown = await import(moduleUrl);
  if (!isRecord(loaded) || typeof loaded['compileGraphqlBijouBlock'] !== 'function') {
    writeResult({
      ok: false,
      code: 'oracle-adapter-failed',
      message: 'loaded Bijou module has no compileGraphqlBijouBlock function',
    }, 1);
  }
  const compile = loaded['compileGraphqlBijouBlock'] as (
    sdl: string,
    options: { readonly sourceName: string },
  ) => unknown;
  try {
    const artifact = compile(request.sdl, { sourceName: request.sourceName });
    writeResult({ ok: true, artifact }, 0);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    writeResult({ ok: false, code: 'invalid-sdl', message }, 1);
  }
}

await main();
