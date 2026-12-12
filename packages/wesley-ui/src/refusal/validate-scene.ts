import type { UiSceneIr } from '../types.js';
import type { RefusalIssue, RefusalResult, UiSceneIssueCode } from './codes.js';

/**
 * RED stub: always admits. F3 suite must fail until real validation lands.
 */
export function validateUiSceneIr(_scene: UiSceneIr | SceneIrProbe): RefusalResult {
  return { outcome: 'Admit', ok: true };
}

/** Looser input for negative fixtures (wrong version, bad state, etc.). */
export type SceneIrProbe = {
  readonly irVersion: string;
  readonly id: string;
  readonly sourceHash: string;
  readonly rootNodeId: string;
  readonly nodes: readonly SceneNodeProbe[];
  readonly bindings: readonly { readonly id: string; readonly targetNodeId: string; readonly targetProperty: string; readonly source: { readonly kind: string; readonly path: string }; readonly when?: string }[];
  readonly actions: readonly { readonly id: string; readonly command: string; readonly targetNodeId?: string; readonly keybindings?: readonly string[]; readonly label?: unknown }[];
  readonly tokenUses: readonly { readonly nodeId: string; readonly slot: string; readonly token: string }[];
  readonly i18nUses: readonly { readonly nodeId?: string; readonly actionId?: string; readonly key: string }[];
  readonly sourceMap: readonly { readonly nodeId: string; readonly source: string }[];
  readonly targetProfiles: readonly Record<string, unknown>[];
  readonly portability?: { readonly level: string };
};

export type SceneNodeProbe = {
  readonly id: string;
  readonly kind: string;
  readonly parentId?: string;
  readonly children?: readonly string[];
  readonly actions?: readonly string[];
  readonly state?: { readonly checked?: unknown };
  readonly text?: unknown;
  readonly style?: unknown;
  readonly layout?: unknown;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly component?: string;
  readonly role?: string;
};

export function issueCodes(result: RefusalResult): readonly UiSceneIssueCode[] {
  if (result.outcome !== 'Refuse') {
    return [];
  }
  return result.issues.map((issue) => issue.code as UiSceneIssueCode);
}

export function refuse(issues: readonly RefusalIssue[]): RefusalResult {
  return { outcome: 'Refuse', ok: false, issues };
}
