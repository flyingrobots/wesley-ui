import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { findRepoRoot } from '../paths.js';
import type { BijouBlockArtifact, CompileFailure } from '../types.js';

export interface OraclePathDigests {
  readonly path: 'bijou-oracle';
  readonly lowerer: 'lowerBijouBlockToUiScene';
  readonly hasher: 'bijou.hashUiSceneValue';
  readonly sourceHash: string;
  readonly artifactHash: string;
  readonly sceneHash: string;
}

export type OracleCompileResult =
  | {
    readonly ok: true;
    readonly artifact: BijouBlockArtifact;
    readonly digests: OraclePathDigests;
  }
  | CompileFailure;

export function compileSdlViaOracle(
  sdl: string,
  sourceName: string,
  bijouRoot: string,
): OracleCompileResult {
  if (!existsSync(bijouRoot)) {
    return {
      ok: false,
      code: 'missing-bijou-root',
      message: `missing BIJOU_ROOT: ${bijouRoot}`,
    };
  }
  const childTs = fileURLToPath(new URL('./compile-child.ts', import.meta.url));
  const childJs = fileURLToPath(new URL('./compile-child.js', import.meta.url));
  const child = existsSync(childTs) ? childTs : childJs;
  const registerLoader = fileURLToPath(new URL('./register-no-surface.mjs', import.meta.url));
  if (!existsSync(registerLoader)) {
    return {
      ok: false,
      code: 'oracle-adapter-failed',
      message: `oracle-adapter register loader missing: ${registerLoader}`,
    };
  }
  // tsx stays on so the Surface-free shim can load Bijou pin `.ts` sources.
  const result = spawnSync(
    process.execPath,
    ['--import', 'tsx', '--import', registerLoader, child],
    {
      input: JSON.stringify({ sdl, sourceName, bijouRoot }),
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
  const parsed = parseChildOutput(stdout);
  if (parsed !== undefined) {
    return parsed;
  }
  const stderr = result.stderr.trim();
  return {
    ok: false,
    code: 'oracle-adapter-failed',
    message: `oracle-adapter child failed (exit ${String(result.status)}): ${stderr || stdout || 'no output'}`,
  };
}

function parseChildOutput(stdout: string): OracleCompileResult | undefined {
  if (stdout.length === 0) {
    return undefined;
  }
  let raw: unknown;
  try {
    raw = JSON.parse(stdout);
  } catch {
    return undefined;
  }
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return undefined;
  }
  const record = raw as Record<string, unknown>;
  if (record['ok'] === true && isArtifact(record['artifact']) && isOracleDigests(record['digests'])) {
    return { ok: true, artifact: record['artifact'], digests: record['digests'] };
  }
  if (record['ok'] === false && typeof record['code'] === 'string' && typeof record['message'] === 'string') {
    const code = record['code'];
    if (
      code === 'invalid-sdl'
      || code === 'missing-file'
      || code === 'missing-bijou-root'
      || code === 'digest-mismatch'
      || code === 'oracle-adapter-failed'
      || code === 'derived-id-collision'
    ) {
      return { ok: false, code, message: record['message'] };
    }
  }
  return undefined;
}

function isOracleDigests(value: unknown): value is OraclePathDigests {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return record['path'] === 'bijou-oracle'
    && record['lowerer'] === 'lowerBijouBlockToUiScene'
    && record['hasher'] === 'bijou.hashUiSceneValue'
    && typeof record['sourceHash'] === 'string'
    && typeof record['artifactHash'] === 'string'
    && typeof record['sceneHash'] === 'string';
}

function isArtifact(value: unknown): value is BijouBlockArtifact {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return record['artifactVersion'] === 'bijou-block/1'
    && typeof record['id'] === 'string'
    && typeof record['sourceHash'] === 'string'
    && Array.isArray(record['fields'])
    && Array.isArray(record['groups']);
}
