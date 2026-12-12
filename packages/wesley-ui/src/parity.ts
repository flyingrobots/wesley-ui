/**
 * Dual-compile parity stub (RED). GREEN implementation lands in the next commit.
 * flyingrobots/wesley-ui#11
 */

export interface ParityPathDigests {
  readonly path: 'bijou-oracle' | 'wui';
  readonly sourceHash: string;
  readonly artifactHash: string;
  readonly sceneHash: string;
  readonly lowerer?: 'lowerBijouBlockToUiScene';
  readonly emitter?: 'emitUiScene';
  readonly hasher: 'bijou.hashUiSceneValue' | 'wui.hashUiSceneValue';
}

export interface ParityComparison {
  readonly path: string;
  readonly sdlSha256: string;
  readonly oracle: ParityPathDigests;
  readonly wui: ParityPathDigests;
}

export interface ParityResult {
  readonly ok: boolean;
  readonly checked: number;
  readonly message: string;
  readonly comparisons: readonly ParityComparison[];
  readonly oraclePath: 'bijou-oracle';
  readonly wuiPath: 'wui';
}

export interface ParityOptions {
  readonly sdlOverrides?: Readonly<Record<string, string>>;
}

export function compareParityDigests(_input: {
  readonly path: string;
  readonly sdlSha256: string;
  readonly oracle: ParityPathDigests;
  readonly wui: ParityPathDigests;
  readonly declared: {
    readonly sourceHash: string;
    readonly artifactHash: string;
    readonly sceneHash: string;
    readonly sdlSha256: string;
  };
}): { readonly ok: boolean; readonly message: string } {
  return {
    ok: true,
    message: 'RED stub: compareParityDigests always passes (must fail on mismatch)',
  };
}

export function verifyDualCompileParity(
  _bijouRoot: string,
  _options: ParityOptions = {},
): ParityResult {
  return {
    ok: false,
    checked: 0,
    message: 'RED stub: dual-compile parity not implemented',
    comparisons: [],
    oraclePath: 'bijou-oracle',
    wuiPath: 'wui',
  };
}
