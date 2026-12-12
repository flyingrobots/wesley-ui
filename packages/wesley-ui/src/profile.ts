import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { findRepoRoot } from './paths.js';
import type { DeclaredDigest, LoweringSettings, WuiCompileProfile } from './types.js';

export function loadCompileProfile(repoRoot = findRepoRoot()): WuiCompileProfile {
  const path = join(repoRoot, 'packages/wesley-ui/profile/wui-compile-profile.json');
  const raw: unknown = JSON.parse(readFileSync(path, 'utf8'));
  return parseProfile(raw, path);
}

function parseProfile(raw: unknown, path: string): WuiCompileProfile {
  if (!isRecord(raw)) {
    throw new Error(`compile profile is not an object: ${path}`);
  }
  const settings = raw['settingsDefaults'];
  const corpus = raw['corpus'];
  const oracle = raw['oracleAdapter'];
  const digests = raw['declaredDigests'];
  if (!isRecord(settings) || !isRecord(corpus) || !isRecord(oracle) || !Array.isArray(digests)) {
    throw new Error(`compile profile is missing required fields: ${path}`);
  }
  const id = requiredString(raw, 'id', path);
  return {
    schema: requiredString(raw, 'schema', path),
    version: requiredString(raw, 'version', path),
    id,
    adapterProfile: requiredString(raw, 'adapterProfile', path),
    settingsDefaults: parseSettings(settings, path),
    corpus: {
      manifest: requiredString(corpus, 'manifest', path),
      bijouCommit: requiredString(corpus, 'bijouCommit', path),
    },
    declaredDigests: digests.map((row, index) => parseDeclaredDigest(row, `${path} declaredDigests[${index}]`)),
    oracleAdapter: {
      temporary: true,
      module: requiredString(oracle, 'module', path),
      replacedBy: requiredString(oracle, 'replacedBy', path),
    },
  };
}

function parseSettings(raw: Record<string, unknown>, path: string): LoweringSettings {
  const outputMode = requiredString(raw, 'outputMode', path);
  if (
    outputMode !== 'interactive'
    && outputMode !== 'static'
    && outputMode !== 'pipe'
    && outputMode !== 'inspection'
  ) {
    throw new Error(`compile profile has unsupported outputMode: ${outputMode}`);
  }
  const theme = raw['theme'];
  const policy = raw['policy'];
  if (!isRecord(theme) || !isRecord(policy)) {
    throw new Error(`compile profile settingsDefaults need theme and policy objects: ${path}`);
  }
  return {
    target: requiredString(raw, 'target', path),
    outputMode,
    theme,
    policy,
  };
}

function parseDeclaredDigest(raw: unknown, path: string): DeclaredDigest {
  if (!isRecord(raw)) {
    throw new Error(`declared digest is not an object: ${path}`);
  }
  return {
    path: requiredString(raw, 'path', path),
    sdlSha256: requiredString(raw, 'sdlSha256', path),
    sourceName: requiredString(raw, 'sourceName', path),
    sourceHash: requiredString(raw, 'sourceHash', path),
    artifactHash: requiredString(raw, 'artifactHash', path),
    sceneHash: requiredString(raw, 'sceneHash', path),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function requiredString(raw: Record<string, unknown>, key: string, path: string): string {
  const value = raw[key];
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error(`compile profile missing ${key}: ${path}`);
  }
  return value;
}
