import { hashStableJson } from './hash.js';

export interface DerivedOccurrenceInput {
  readonly adapterProfile: string;
  readonly expansionPath: readonly { readonly originId: string; readonly slot: string }[];
  readonly sceneHash: string;
  readonly sceneId: string;
}

export function hashDerivedOccurrenceId(input: DerivedOccurrenceInput): string {
  return hashStableJson({
    adapterProfile: input.adapterProfile,
    expansionPath: input.expansionPath,
    kind: 'derived-occurrence/1',
    sceneHash: input.sceneHash,
    sceneId: input.sceneId,
  }, 'derived-occurrence/1');
}

export function assertNoDerivedIdCollision(
  authoredIds: readonly string[],
  derivedIds: readonly string[],
): void {
  const authored = new Set(authoredIds);
  const seen = new Set<string>();
  for (const id of derivedIds) {
    if (authored.has(id) || seen.has(id)) {
      throw new Error(`derived-id-collision: ${id}`);
    }
    seen.add(id);
  }
}
