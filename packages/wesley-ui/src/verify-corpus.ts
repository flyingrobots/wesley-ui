import { notImplemented } from './not-implemented.js';

export interface VerifyCorpusResult {
  readonly ok: boolean;
  readonly checked: number;
  readonly message: string;
}

export function verifyFrozenCorpus(_bijouRoot: string): VerifyCorpusResult {
  notImplemented('verifyFrozenCorpus');
}
