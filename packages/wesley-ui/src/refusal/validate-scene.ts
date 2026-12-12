import type { RefusalIssue, RefusalResult, UiSceneIssueCode } from './codes.js';

/** Looser input for negative fixtures (wrong version, bad state, etc.). */
export type SceneIrProbe = {
  readonly irVersion: string;
  readonly id: string;
  readonly sourceHash: string;
  readonly rootNodeId: string;
  readonly nodes: readonly SceneNodeProbe[];
  readonly bindings: readonly {
    readonly id: string;
    readonly targetNodeId: string;
    readonly targetProperty: string;
    readonly source: { readonly kind: string; readonly path: string };
    readonly when?: string;
  }[];
  readonly actions: readonly {
    readonly id: string;
    readonly command: string;
    readonly targetNodeId?: string;
    readonly keybindings?: readonly string[];
    readonly label?: unknown;
  }[];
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

const UI_SCENE_IR_VERSION = 'ui-scene-ir/1';

/**
 * WUI-owned Scene IR validator with Bijou `UiSceneIssueCode` parity.
 * Does not import Bijou; keeps the production oracle path unchanged.
 */
export function validateUiSceneIr(scene: SceneIrProbe): RefusalResult {
  const issues: RefusalIssue[] = [];
  if (scene.irVersion !== UI_SCENE_IR_VERSION) {
    add(issues, 'unsupported-ir-version', `Unsupported UI scene IR version: ${scene.irVersion}`, scene.irVersion);
  }
  const nodeIds = ids(scene.nodes);
  const actionIds = ids(scene.actions);
  const bindingIds = ids(scene.bindings);
  if (!nodeIds.all.has(scene.rootNodeId)) {
    add(issues, 'root-node-missing', `Root node does not exist: ${scene.rootNodeId}`, scene.rootNodeId);
  }
  for (const id of nodeIds.duplicates) {
    add(issues, 'duplicate-node-id', `Duplicate node id: ${id}`, id);
  }
  for (const id of actionIds.duplicates) {
    add(issues, 'duplicate-action-id', `Duplicate action id: ${id}`, id);
  }
  for (const id of bindingIds.duplicates) {
    add(issues, 'duplicate-binding-id', `Duplicate binding id: ${id}`, id);
  }
  for (const node of scene.nodes) {
    if (node.parentId != null && !nodeIds.all.has(node.parentId)) {
      add(issues, 'parent-node-missing', `Node ${node.id} references missing parent ${node.parentId}`, node.id);
    }
    for (const childId of node.children ?? []) {
      if (!nodeIds.all.has(childId)) {
        add(issues, 'child-node-missing', `Node ${node.id} references missing child ${childId}`, node.id);
      }
    }
    const checked: unknown = node.state?.checked;
    if (checked !== undefined && typeof checked !== 'boolean') {
      add(issues, 'invalid-node-state', `Node ${node.id} declares a state.checked that is not a boolean`, node.id);
    }
    for (const actionId of node.actions ?? []) {
      if (!actionIds.all.has(actionId)) {
        add(issues, 'node-action-missing', `Node ${node.id} references missing action ${actionId}`, node.id);
      }
    }
  }
  for (const action of scene.actions) {
    if (action.targetNodeId != null && !nodeIds.all.has(action.targetNodeId)) {
      add(
        issues,
        'action-target-missing',
        `Action ${action.id} references missing target ${action.targetNodeId}`,
        action.id,
      );
    }
  }
  for (const binding of scene.bindings) {
    if (!nodeIds.all.has(binding.targetNodeId)) {
      add(
        issues,
        'binding-target-missing',
        `Binding ${binding.id} references missing target ${binding.targetNodeId}`,
        binding.id,
      );
    }
  }
  for (const use of scene.tokenUses) {
    if (!nodeIds.all.has(use.nodeId)) {
      add(issues, 'token-node-missing', `Token ${use.token} references missing node ${use.nodeId}`, use.nodeId);
    }
  }
  for (const use of scene.i18nUses) {
    if (use.nodeId != null && !nodeIds.all.has(use.nodeId)) {
      add(issues, 'i18n-node-missing', `I18n key ${use.key} references missing node ${use.nodeId}`, use.nodeId);
    }
    if (use.actionId != null && !actionIds.all.has(use.actionId)) {
      add(issues, 'i18n-action-missing', `I18n key ${use.key} references missing action ${use.actionId}`, use.actionId);
    }
  }
  for (const entry of scene.sourceMap) {
    if (!nodeIds.all.has(entry.nodeId)) {
      add(issues, 'source-map-node-missing', `Source map references missing node ${entry.nodeId}`, entry.nodeId);
    }
  }
  for (const [index, profile] of scene.targetProfiles.entries()) {
    const issue = validateTargetProfile(profile, index);
    if (issue !== undefined) {
      issues.push(issue);
    }
  }
  if (issues.length === 0) {
    return { outcome: 'Admit', ok: true };
  }
  return refuse(issues);
}

export function issueCodes(result: RefusalResult): readonly UiSceneIssueCode[] {
  if (result.outcome !== 'Refuse') {
    return [];
  }
  return result.issues.map((issue) => issue.code as UiSceneIssueCode);
}

export function refuse(issues: readonly RefusalIssue[]): RefusalResult {
  return { outcome: 'Refuse', ok: false, issues };
}

function ids(items: readonly { readonly id: string }[]): {
  readonly all: ReadonlySet<string>;
  readonly duplicates: ReadonlySet<string>;
} {
  const all = new Set<string>();
  const duplicates = new Set<string>();
  for (const item of items) {
    if (all.has(item.id)) {
      duplicates.add(item.id);
    } else {
      all.add(item.id);
    }
  }
  return { all, duplicates };
}

function add(
  issues: RefusalIssue[],
  code: UiSceneIssueCode,
  message: string,
  id: string,
): void {
  issues.push({ code, message, id });
}

function validateTargetProfile(
  profile: Record<string, unknown>,
  index: number,
): RefusalIssue | undefined {
  const kind = profile['kind'];
  if (typeof kind !== 'string' || kind.length === 0) {
    return {
      code: 'invalid-target-profile',
      message: `targetProfiles[${String(index)}] is missing a kind`,
      id: String(index),
    };
  }
  if (kind === 'bijou-terminal') {
    if (!positiveInt(profile['cols']) || !positiveInt(profile['rows'])) {
      return {
        code: 'invalid-target-profile',
        message: 'bijou-terminal target profiles require positive integer cols and rows',
        id: String(index),
      };
    }
  }
  return undefined;
}

function positiveInt(value: unknown): boolean {
  return typeof value === 'number' && Number.isInteger(value) && value > 0;
}
