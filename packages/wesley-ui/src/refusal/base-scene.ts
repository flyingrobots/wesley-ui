import type { SceneIrProbe } from './validate-scene.js';

/** Minimal valid portable scene used as a base for negative mutations. */
export function baseValidScene(overrides: Partial<SceneIrProbe> = {}): SceneIrProbe {
  const base: SceneIrProbe = {
    irVersion: 'ui-scene-ir/1',
    id: 'refusal.probe',
    sourceHash: 'sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
    rootNodeId: 'root',
    nodes: [
      {
        id: 'root',
        kind: 'group',
        children: ['title', 'item'],
        layout: { x: 0, y: 0, width: 32, height: 3 },
      },
      {
        id: 'title',
        kind: 'text',
        parentId: 'root',
        layout: { x: 0, y: 0 },
        text: { kind: 'i18n', key: 'refusal.title', fallback: 'Title' },
        style: { fg: { token: 'semantic.title.fg' } },
      },
      {
        id: 'item',
        kind: 'text',
        parentId: 'root',
        layout: { x: 2, y: 2 },
        text: { kind: 'i18n', key: 'refusal.item', fallback: 'Item' },
        style: { fg: { token: 'semantic.item.fg' } },
        actions: ['open.item'],
      },
    ],
    bindings: [
      {
        id: 'bind.title',
        targetNodeId: 'title',
        targetProperty: 'text',
        source: { kind: 'state', path: 'page.title' },
      },
    ],
    actions: [
      {
        id: 'open.item',
        command: 'open.item',
        keybindings: ['Enter'],
        targetNodeId: 'item',
        label: { kind: 'i18n', key: 'refusal.open', fallback: 'Open' },
      },
    ],
    tokenUses: [
      { nodeId: 'title', slot: 'fg', token: 'semantic.title.fg' },
      { nodeId: 'item', slot: 'fg', token: 'semantic.item.fg' },
    ],
    i18nUses: [
      { nodeId: 'title', key: 'refusal.title' },
      { nodeId: 'item', key: 'refusal.item' },
      { actionId: 'open.item', key: 'refusal.open' },
    ],
    sourceMap: [
      { nodeId: 'title', source: 'refusal.graphql#title' },
      { nodeId: 'item', source: 'refusal.graphql#item' },
    ],
    targetProfiles: [
      { kind: 'bijou-terminal', cols: 32, rows: 4 },
    ],
    portability: { level: 'portable' },
  };
  return { ...base, ...overrides };
}
