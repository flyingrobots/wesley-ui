import { notImplemented } from '../not-implemented.js';
import type { BijouBlockArtifact, CompileFailure } from '../types.js';

export type OracleCompileResult =
  | { readonly ok: true; readonly artifact: BijouBlockArtifact }
  | CompileFailure;

export function compileSdlViaOracle(
  _sdl: string,
  _sourceName: string,
  _bijouRoot: string,
): OracleCompileResult {
  notImplemented('compileSdlViaOracle');
}
