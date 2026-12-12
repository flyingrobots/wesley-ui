import {
  UI_SCENE_IR_VERSION,
  type BijouBlockArtifact,
  type BijouBlockField,
  type BijouBlockGroup,
  type UiAction,
  type UiBinding,
  type UiI18nUse,
  type UiNode,
  type UiSceneIr,
  type UiSourceMapEntry,
  type UiTextRef,
  type UiTokenUse,
} from './types.js';

export function emitUiScene(artifact: BijouBlockArtifact): UiSceneIr {
  const nodes: UiNode[] = [
    {
      id: artifact.rootNodeId,
      kind: 'group',
      component: artifact.component,
      children: rootChildNodeIds(artifact.groups, artifact.fields),
      metadata: {
        artifactVersion: artifact.artifactVersion,
        sourceTypeName: artifact.sourceTypeName,
      },
    },
  ];
  const actions: UiAction[] = [];
  const bindings: UiBinding[] = [];
  const tokenUses: UiTokenUse[] = [];
  const i18nUses: UiI18nUse[] = [];
  const sourceMap: UiSourceMapEntry[] = [];

  for (const group of artifact.groups) {
    nodes.push(nodeForGroup(artifact, group));
    sourceMap.push({ nodeId: group.id, source: group.source });
  }

  for (const field of artifact.fields) {
    nodes.push(nodeForField(artifact, field));
    sourceMap.push({ nodeId: field.nodeId, source: field.source });
    appendTokenUses(tokenUses, field);
    appendI18nUse(i18nUses, field.nodeId, field.text);
    if (field.action !== undefined) {
      actions.push({
        id: field.action.id,
        command: field.action.command,
        keybindings: field.action.keybindings,
        label: field.text,
        targetNodeId: field.nodeId,
      });
      appendI18nUse(i18nUses, field.action.id, field.text, 'action');
    }
    if (field.binding !== undefined) {
      const binding: UiBinding = {
        id: field.binding.id,
        targetNodeId: field.nodeId,
        targetProperty: field.binding.targetProperty,
        source: field.binding.source,
      };
      if (field.binding.when !== undefined) {
        bindings.push({ ...binding, when: field.binding.when });
      } else {
        bindings.push(binding);
      }
    }
  }

  return {
    irVersion: UI_SCENE_IR_VERSION,
    id: artifact.id,
    sourceHash: artifact.sourceHash,
    rootNodeId: artifact.rootNodeId,
    nodes,
    bindings,
    actions,
    tokenUses,
    i18nUses,
    sourceMap,
    targetProfiles: artifact.targetProfiles,
    portability: { level: 'portable' },
  };
}

function rootChildNodeIds(
  groups: readonly BijouBlockGroup[],
  fields: readonly BijouBlockField[],
): readonly string[] {
  if (groups.length === 0) {
    return fields.map((field) => field.nodeId);
  }
  return [
    ...groups.map((group) => group.id),
    ...fields.flatMap((field) => field.groupId === undefined ? [field.nodeId] : []),
  ];
}

function nodeForGroup(artifact: BijouBlockArtifact, group: BijouBlockGroup): UiNode {
  const metadata: Record<string, unknown> = {
    graphqlGroup: group.id,
  };
  if (group.label !== undefined) {
    metadata['label'] = group.label;
  }
  return {
    id: group.id,
    kind: 'group',
    component: artifact.component,
    parentId: artifact.rootNodeId,
    children: artifact.fields
      .filter((field) => field.groupId === group.id)
      .map((field) => field.nodeId),
    layout: group.layout,
    metadata,
  };
}

function nodeForField(artifact: BijouBlockArtifact, field: BijouBlockField): UiNode {
  return {
    id: field.nodeId,
    kind: 'text',
    component: artifact.component,
    parentId: field.groupId ?? artifact.rootNodeId,
    layout: field.layout,
    text: field.text,
    metadata: {
      graphqlField: field.fieldName,
      graphqlType: field.graphqlType,
    },
    ...(field.style === undefined ? {} : { style: field.style }),
    ...(field.action === undefined ? {} : { actions: [field.action.id] }),
  };
}

function appendTokenUses(tokenUses: UiTokenUse[], field: BijouBlockField): void {
  const style = field.style;
  if (style?.fg?.token !== undefined) {
    tokenUses.push({ nodeId: field.nodeId, slot: 'fg', token: style.fg.token });
  }
  if (style?.bg?.token !== undefined) {
    tokenUses.push({ nodeId: field.nodeId, slot: 'bg', token: style.bg.token });
  }
  if (style?.border?.token !== undefined) {
    tokenUses.push({ nodeId: field.nodeId, slot: 'border', token: style.border.token });
  }
}

function appendI18nUse(
  i18nUses: UiI18nUse[],
  id: string,
  text: UiTextRef,
  kind: 'node' | 'action' = 'node',
): void {
  if (text.kind !== 'i18n') {
    return;
  }
  i18nUses.push(kind === 'node' ? { nodeId: id, key: text.key } : { actionId: id, key: text.key });
}
