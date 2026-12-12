import { notImplemented } from './not-implemented.js';

export interface DerivedOccurrenceInput {
  readonly adapterProfile: string;
  readonly expansionPath: readonly { readonly originId: string; readonly slot: string }[];
  readonly sceneHash: string;
  readonly sceneId: string;
}

export function hashDerivedOccurrenceId(_input: DerivedOccurrenceInput): string {
  notImplemented('hashDerivedOccurrenceId');
}

export function assertNoDerivedIdCollision(
  _authoredIds: readonly string[],
  _derivedIds: readonly string[],
): void {
  notImplemented('assertNoDerivedIdCollision');
}
