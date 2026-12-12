import { describe, expect, it } from 'vitest';
import { emitUiScene } from './emit-scene.js';
import { hashUiSceneValue } from './hash.js';
import type { BijouBlockArtifact } from './types.js';

const artifact: BijouBlockArtifact = {
  artifactVersion: 'bijou-block/1',
  id: 'probe.block',
  component: 'ProbeBlock',
  sourceTypeName: 'ProbeType',
  sourceName: 'probe.graphql',
  sourceHash: 'sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  rootNodeId: 'probe.block.root',
  groups: [
    {
      id: 'probe.block.header',
      label: 'Header',
      source: 'probe.graphql#type.ProbeType.group.probe.block.header',
      layout: { x: 1, y: 0 },
    },
  ],
  fields: [
    {
      fieldName: 'title',
      nodeId: 'probe.block.title',
      groupId: 'probe.block.header',
      graphqlType: 'String!',
      source: 'probe.graphql#type.ProbeType.field.title',
      layout: { x: 2, y: 0 },
      text: { kind: 'i18n', key: 'probe.title', fallback: 'Title' },
      style: { fg: { token: 'semantic.title.fg' } },
    },
  ],
  targetProfiles: [{ kind: 'bijou-terminal', cols: 80, rows: 8 }],
};

describe('emitUiScene', () => {
  it('applies GraphQL oracle always-on fills and hashes as ui-scene-ir/1', () => {
    const scene = emitUiScene(artifact);
    expect(scene.irVersion).toBe('ui-scene-ir/1');
    expect(scene.portability).toEqual({ level: 'portable' });
    expect(scene.rootNodeId).toBe('probe.block.root');
    expect(scene.nodes[0]?.metadata).toEqual({
      artifactVersion: 'bijou-block/1',
      sourceTypeName: 'ProbeType',
    });
    expect(hashUiSceneValue(scene)).toMatch(/^sha256:[0-9a-f]{64}$/);
  });
});
