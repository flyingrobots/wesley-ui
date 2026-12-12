import { notImplemented } from './not-implemented.js';
import type { CompileResult } from './types.js';

export function compileSdl(_input: {
  readonly sdl: string;
  readonly sourceName: string;
  readonly bijouRoot: string;
}): CompileResult {
  notImplemented('compileSdl');
}

export function compileSdlFile(_input: {
  readonly sdlPath: string;
  readonly sourceName?: string;
  readonly bijouRoot: string;
}): CompileResult {
  notImplemented('compileSdlFile');
}
