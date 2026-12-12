import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compileSdlFile } from './compile.js';
import { sha256FileBytesHex } from './hash.js';
import { findRepoRoot } from './paths.js';
import { loadCompileProfile } from './profile.js';

export interface VerifyCorpusResult {
  readonly ok: boolean;
  readonly checked: number;
  readonly message: string;
}

export function verifyFrozenCorpus(bijouRoot: string): VerifyCorpusResult {
  const repoRoot = findRepoRoot();
  const corpusPath = join(repoRoot, 'docs/oracle/dx-044-046-fixture-corpus.json');
  if (!existsSync(corpusPath)) {
    return { ok: false, checked: 0, message: `missing corpus manifest: ${corpusPath}` };
  }
  const corpus = parseCorpus(JSON.parse(readFileSync(corpusPath, 'utf8')));
  const profile = loadCompileProfile(repoRoot);
  if (!existsSync(bijouRoot)) {
    return { ok: false, checked: 0, message: `missing BIJOU_ROOT: ${bijouRoot}` };
  }
  let checked = 0;
  for (const fixture of corpus.fixtures) {
    const sdlPath = join(bijouRoot, fixture.path);
    if (!existsSync(sdlPath)) {
      return { ok: false, checked, message: `missing fixture file: ${sdlPath}` };
    }
    const bytes = new Uint8Array(readFileSync(sdlPath));
    const sdlSha256 = sha256FileBytesHex(bytes);
    if (sdlSha256 !== fixture.sha256) {
      return {
        ok: false,
        checked,
        message: `SDL-byte digest mismatch for ${fixture.path}: got ${sdlSha256}`,
      };
    }
    const declared = profile.declaredDigests.find((row) => row.path === fixture.path);
    if (declared === undefined) {
      return {
        ok: false,
        checked,
        message: `profile has no declared digest for ${fixture.path}`,
      };
    }
    const compiled = compileSdlFile({
      sdlPath,
      sourceName: declared.sourceName,
      bijouRoot,
    });
    if (!compiled.ok) {
      return { ok: false, checked, message: compiled.message };
    }
    if (compiled.sdlSha256 !== declared.sdlSha256) {
      return {
        ok: false,
        checked,
        message: `declared sdlSha256 mismatch for ${fixture.path}`,
      };
    }
    if (
      compiled.sourceHash !== declared.sourceHash
      || compiled.artifactHash !== declared.artifactHash
      || compiled.sceneHash !== declared.sceneHash
    ) {
      return {
        ok: false,
        checked,
        message: `declared digest mismatch for ${fixture.path}: sceneHash ${compiled.sceneHash}`,
      };
    }
    checked += 1;
  }
  return { ok: true, checked, message: `verified ${String(checked)} live fixture(s)` };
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
