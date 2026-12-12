import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { compileSdl } from './compile.js';
import { hashUiSceneValue } from './hash.js';
import { hashLoweringSettings } from './settings.js';
import type { LoweringSettings } from './types.js';
import { baseValidScene } from './refusal/base-scene.js';
import {
  DEFAULT_BIJOU_TERMINAL_REQUIREMENTS,
  evaluateBloomPreflight,
  evaluateExpansionBudget,
  evaluateOptionalTokenColor,
  evaluateOriginCoverage,
  evaluateStaticActionPreservation,
  expansionBudgetRefusalCode,
  EXPANSION_BUDGET_REFUSAL_CODE,
  issueCodes,
  validateUiSceneIr,
  type RefusalIssue,
  type RefusalResult,
  type SceneIrProbe,
} from './refusal/index.js';

function repoRoot(): string {
  let dir = dirname(fileURLToPath(import.meta.url));
  for (;;) {
    if (existsSync(join(dir, 'docs/residuals-refusal-matrix.md'))) {
      return dir;
    }
    const parent = dirname(dir);
    if (parent === dir) {
      throw new Error('wesley-ui repository root not found');
    }
    dir = parent;
  }
}

function bijouRoot(): string {
  const fromEnv = process.env['BIJOU_ROOT'];
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  const nested = join(repoRoot(), '.oracle/bijou');
  if (existsSync(join(nested, 'examples/docs/fixtures/graphql/navigation-list.graphql'))) {
    return nested;
  }
  throw new Error('BIJOU_ROOT is not set and .oracle/bijou is absent');
}

const presentationSettings = (theme: Record<string, unknown>): LoweringSettings => ({
  target: 'bijou-terminal',
  outputMode: 'interactive',
  theme,
  policy: {},
});

const staticSettings: LoweringSettings = {
  target: 'bijou-terminal',
  outputMode: 'static',
  theme: {},
  policy: {},
};

function refusalIssues(result: RefusalResult): readonly RefusalIssue[] {
  return result.outcome === 'Refuse' ? result.issues : [];
}

function sceneWithMarkdownItem(targetProfiles: readonly Record<string, unknown>[]): SceneIrProbe {
  const base = baseValidScene();
  return baseValidScene({
    nodes: base.nodes.map((node) => (node.id === 'item' ? { ...node, kind: 'markdown' } : node)),
    targetProfiles,
  });
}

describe('F3 refusal parity (D7 matrix)', () => {
  it('catalog covers every Bijou-oracle matrix case that is not Deferred', () => {
    const catalogPath = join(repoRoot(), 'docs/oracle/refusal-fixtures.json');
    const catalog = JSON.parse(readFileSync(catalogPath, 'utf8')) as {
      readonly fixtures: readonly { readonly matrixCase: string; readonly expectedOutcome: string }[];
    };
    const covered = new Set(catalog.fixtures.map((fixture) => fixture.matrixCase));
    const matrix = readFileSync(join(repoRoot(), 'docs/residuals-refusal-matrix.md'), 'utf8');
    const missing: string[] = [];
    for (const line of matrix.split('\n')) {
      if (!line.startsWith('| ') || line.startsWith('| Case') || line.startsWith('| ---')) {
        continue;
      }
      const cells = line.split('|').map((cell) => cell.trim()).filter((cell) => cell.length > 0);
      if (cells.length < 2) {
        continue;
      }
      const caseName = cells[0]!;
      const oracle = cells[1]!;
      if (oracle === 'Deferred' || (!oracle.startsWith('Refuse') && !oracle.startsWith('Admit'))) {
        continue;
      }
      if (!covered.has(caseName)) {
        missing.push(caseName);
      }
    }
    expect(missing).toEqual([]);
  });

  describe('Malformed declarations', () => {
    it('refuses unparseable / missing required @bijouI18n SDL as invalid-sdl', () => {
      const path = join(bijouRoot(), 'examples/docs/fixtures/graphql/navigation-list.graphql');
      const source = readFileSync(path, 'utf8').replace(
        '\n    @bijouI18n(key: "dogfood.navigation.itemCount", fallback: "Items: 7")',
        '',
      );
      const result = compileSdl({
        sdl: source,
        sourceName: 'examples/docs/fixtures/graphql/navigation-list.graphql',
        bijouRoot: bijouRoot(),
      });
      expect(result.ok).toBe(false);
      if (result.ok) {
        return;
      }
      expect(result.code).toBe('invalid-sdl');
    });
  });

  describe('Malformed Scene IR', () => {
    it('refuses unsupported irVersion', () => {
      const scene = baseValidScene({ irVersion: 'ui-scene-ir/0' });
      const result = validateUiSceneIr(scene);
      expect(result.outcome).toBe('Refuse');
      expect(issueCodes(result)).toContain('unsupported-ir-version');
    });

    it('refuses missing root', () => {
      const scene = baseValidScene({ rootNodeId: 'missing-root' });
      const result = validateUiSceneIr(scene);
      expect(result.outcome).toBe('Refuse');
      expect(issueCodes(result)).toContain('root-node-missing');
    });

    it('refuses invalid node state', () => {
      const scene = baseValidScene({
        nodes: [
          ...baseValidScene().nodes,
          {
            id: 'toggle',
            kind: 'text',
            parentId: 'root',
            state: { checked: 'yes' },
          },
        ],
      });
      const result = validateUiSceneIr(scene);
      expect(result.outcome).toBe('Refuse');
      expect(issueCodes(result)).toContain('invalid-node-state');
    });
  });

  describe('Duplicate identities', () => {
    it('refuses duplicate node, action, and binding ids', () => {
      const base = baseValidScene();
      const scene = baseValidScene({
        nodes: [...base.nodes, { ...base.nodes[1]!, id: 'title' }],
        actions: [...base.actions, { ...base.actions[0]!, id: 'open.item' }],
        bindings: [...base.bindings, { ...base.bindings[0]!, id: 'bind.title' }],
      });
      const result = validateUiSceneIr(scene);
      expect(result.outcome).toBe('Refuse');
      const codes = issueCodes(result);
      expect(codes).toContain('duplicate-node-id');
      expect(codes).toContain('duplicate-action-id');
      expect(codes).toContain('duplicate-binding-id');
    });
  });

  describe('Dangling references', () => {
    it('refuses missing child, parent, action, binding, token, i18n, and source-map targets', () => {
      const base = baseValidScene();
      const scene = baseValidScene({
        nodes: [
          {
            id: 'root',
            kind: 'group',
            children: ['title', 'ghost-child'],
          },
          {
            id: 'title',
            kind: 'text',
            parentId: 'missing-parent',
            actions: ['missing-action'],
          },
        ],
        bindings: [
          {
            id: 'bad-binding',
            targetNodeId: 'missing-node',
            targetProperty: 'text',
            source: { kind: 'state', path: 'x' },
          },
        ],
        actions: [
          {
            id: 'open.item',
            command: 'open.item',
            targetNodeId: 'missing-target',
          },
        ],
        tokenUses: [{ nodeId: 'missing-token-node', slot: 'fg', token: 't' }],
        i18nUses: [
          { nodeId: 'missing-i18n-node', key: 'k' },
          { actionId: 'missing-i18n-action', key: 'k2' },
        ],
        sourceMap: [{ nodeId: 'missing-source-node', source: 'x' }],
      });
      const result = validateUiSceneIr(scene);
      expect(result.outcome).toBe('Refuse');
      const codes = issueCodes(result);
      expect(codes).toEqual(expect.arrayContaining([
        'child-node-missing',
        'parent-node-missing',
        'node-action-missing',
        'action-target-missing',
        'binding-target-missing',
        'token-node-missing',
        'i18n-node-missing',
        'i18n-action-missing',
        'source-map-node-missing',
      ]));
      void base;
    });
  });

  describe('Unsupported required capability', () => {
    it('refuses unsupported requires before bloom', () => {
      const scene = baseValidScene({
        targetProfiles: [
          {
            kind: 'bijou-terminal',
            cols: 32,
            rows: 4,
            requires: ['ui-scene/core/1', 'ui-scene/markdown/1'],
          },
        ],
      });
      const result = evaluateBloomPreflight({
        scene,
        settings: presentationSettings({}),
        supportedRequirements: ['ui-scene/core/1'],
      });
      expect(result.outcome).toBe('Refuse');
      if (result.outcome !== 'Refuse') {
        return;
      }
      expect(result.issues.some((issue) => issue.code === 'unsupported-requirement')).toBe(true);
      expect(result.issues[0]?.message).toMatch(/ui-scene\/markdown\/1/);
    });
  });

  describe('Unsupported settings combination', () => {
    it('refuses required constraint that contradicts settings', () => {
      const result = evaluateBloomPreflight({
        scene: baseValidScene(),
        settings: {
          target: 'bijou-terminal',
          outputMode: 'interactive',
          theme: {},
          policy: { requiredOutputMode: 'static' },
        },
      });
      expect(result.outcome).toBe('Refuse');
      if (result.outcome !== 'Refuse') {
        return;
      }
      expect(result.issues.some((issue) => issue.code === 'unsupported-settings')).toBe(true);
    });
  });

  describe('Expansion budget malformed', () => {
    // Oracle: Q4 decision, Table 4 — each present budget field is a finite number.
    it.each([
      ['maxDepth as a string', { maxDepth: '2' }],
      ['maxWork as NaN', { maxWork: Number.NaN }],
      ['maxOutputSize as Infinity', { maxOutputSize: Number.POSITIVE_INFINITY }],
      ['maxDepth negative', { maxDepth: -1 }],
      ['maxWork as null', { maxWork: null }],
    ])('refuses an explicit budget with %s as unsupported-settings', (_label, expansionBudget) => {
      const result = evaluateExpansionBudget({ expansionBudget }, { depth: 0, work: 0, outputSize: 0 });
      expect(result.outcome).toBe('Refuse');
      expect(refusalIssues(result).map((issue) => issue.code)).toEqual(['unsupported-settings']);
    });

    it('admits a zero limit that usage does not exceed', () => {
      const result = evaluateExpansionBudget(
        { expansionBudget: { maxDepth: 0, maxWork: 0, maxOutputSize: 0 } },
        { depth: 0, work: 0, outputSize: 0 },
      );
      expect(result).toEqual({ outcome: 'Admit', ok: true });
    });
  });

  describe('Bloom target selection', () => {
    // Oracle: RFC settings section — target is the endpoint selector; impossible combinations fail closed.
    it.each([
      ['no target profile', []],
      ['only a geordi-browser profile', [{ kind: 'geordi-browser' }]],
    ])('refuses an undrawable node for a bijou-terminal target with %s', (_label, targetProfiles) => {
      const result = evaluateBloomPreflight({
        scene: sceneWithMarkdownItem(targetProfiles),
        settings: presentationSettings({}),
      });
      expect(result.outcome).toBe('Refuse');
      expect(refusalIssues(result)).toEqual([
        expect.objectContaining({ code: 'unsupported-node-kind', id: 'item' }),
      ]);
    });

    it('refuses a settings target that has no Bloom capability table', () => {
      const result = evaluateBloomPreflight({
        scene: baseValidScene(),
        settings: { ...presentationSettings({}), target: 'geordi-browser' },
      });
      expect(result.outcome).toBe('Refuse');
      expect(refusalIssues(result).map((issue) => issue.code)).toEqual(['unsupported-settings']);
    });
  });

  describe('Malformed requires', () => {
    it.each([
      ['a bare string', 'ui-scene/markdown/1'],
      ['an array holding a number', [42]],
      ['an object', { 'ui-scene/core/1': true }],
    ])('refuses a bijou-terminal profile whose requires is %s', (_label, requires) => {
      const result = evaluateBloomPreflight({
        scene: baseValidScene({
          targetProfiles: [{ kind: 'bijou-terminal', cols: 32, rows: 4, requires }],
        }),
        settings: presentationSettings({}),
      });
      expect(result.outcome).toBe('Refuse');
      expect(refusalIssues(result).map((issue) => issue.code)).toEqual(['invalid-target-profile']);
    });
  });

  describe('Expansion budget exhausted', () => {
    it('documents expansion-budget-exhausted without inventing a silent default', () => {
      expect(expansionBudgetRefusalCode()).toBe(EXPANSION_BUDGET_REFUSAL_CODE);
      const absent = evaluateExpansionBudget({}, { depth: 99, work: 99, outputSize: 99 });
      expect(absent.outcome).toBe('Admit');
    });

    it('refuses when an explicit budget is present and exhausted', () => {
      const result = evaluateExpansionBudget(
        {
          expansionBudget: { maxDepth: 2, maxWork: 10, maxOutputSize: 100 },
        },
        { depth: 3, work: 1, outputSize: 1 },
      );
      expect(result.outcome).toBe('Refuse');
      if (result.outcome !== 'Refuse') {
        return;
      }
      expect(result.issues[0]?.code).toBe(EXPANSION_BUDGET_REFUSAL_CODE);
    });
  });

  describe('Static-action / noninteractive action handling', () => {
    it('admits with residual and preserves action ids under static outputMode', () => {
      const scene = baseValidScene();
      const result = evaluateStaticActionPreservation(scene, staticSettings, {
        actions: [{ id: 'open.item', command: 'open.item' }],
        receiptActionIds: ['open.item'],
      });
      expect(result.outcome).toBe('Admit with residual');
      if (result.outcome !== 'Admit with residual') {
        return;
      }
      expect(result.residual).toMatch(/activation|interactive/i);
      const actionIds = result.evidence?.['actionIds'];
      expect(actionIds).toEqual(['open.item']);
      expect(result.evidence?.['actions']).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ id: 'open.item', command: 'open.item' }),
        ]),
      );
    });

    // Oracle: D7 matrix static-action row — "action declarations must not disappear".
    it('refuses when the Bloom evidence drops an authored action', () => {
      const result = evaluateStaticActionPreservation(baseValidScene(), staticSettings, {
        actions: [],
        receiptActionIds: [],
      });
      expect(result.outcome).toBe('Refuse');
      expect(refusalIssues(result)).toEqual([
        expect.objectContaining({ code: 'origin-coverage-failure', id: 'open.item' }),
      ]);
    });

    it('refuses when the Bloom evidence changes an authored action command', () => {
      const result = evaluateStaticActionPreservation(baseValidScene(), staticSettings, {
        actions: [{ id: 'open.item', command: 'delete.item' }],
        receiptActionIds: ['open.item'],
      });
      expect(result.outcome).toBe('Refuse');
      expect(refusalIssues(result)).toEqual([
        expect.objectContaining({ code: 'origin-coverage-failure', id: 'open.item' }),
      ]);
    });

    it('refuses when the receipt actionIds omit an authored action', () => {
      const result = evaluateStaticActionPreservation(baseValidScene(), staticSettings, {
        actions: [{ id: 'open.item', command: 'open.item' }],
        receiptActionIds: [],
      });
      expect(result.outcome).toBe('Refuse');
      expect(refusalIssues(result)).toEqual([
        expect.objectContaining({ code: 'origin-coverage-failure', id: 'open.item' }),
      ]);
    });
  });

  describe('Origin coverage failure', () => {
    it('refuses when bloomed nodes drop authored identities', () => {
      const result = evaluateOriginCoverage(['root', 'title', 'item'], [
        { id: 'root', originIds: ['root'] },
        { id: 'title', originIds: ['title'] },
      ]);
      expect(result.outcome).toBe('Refuse');
      if (result.outcome !== 'Refuse') {
        return;
      }
      expect(result.issues[0]?.code).toBe('origin-coverage-failure');
    });

    // Oracle: D7 origin-coverage row — "Bloom nodes that cannot map to authored identities" refuse.
    it('refuses a bloomed node that has no authored origin', () => {
      const result = evaluateOriginCoverage(['root'], [
        { id: 'root', originIds: ['root'] },
        { id: 'unmapped', originIds: [] },
      ]);
      expect(result.outcome).toBe('Refuse');
      expect(refusalIssues(result)).toEqual([
        expect.objectContaining({ code: 'origin-coverage-failure', id: 'unmapped' }),
      ]);
    });

    it('refuses a bloomed node whose origin is not an authored identity', () => {
      const result = evaluateOriginCoverage(['root'], [
        { id: 'root', originIds: ['root'] },
        { id: 'ghost-chrome', originIds: ['ghost'] },
      ]);
      expect(result.outcome).toBe('Refuse');
      expect(refusalIssues(result)).toEqual([
        expect.objectContaining({ code: 'origin-coverage-failure', id: 'ghost-chrome' }),
      ]);
    });

    // Oracle: Q4 decision, Deterministic origin mapping — derived IDs differ from authored IDs by design.
    it('admits derived nodes whose origins are authored identities', () => {
      const result = evaluateOriginCoverage(['root', 'title'], [
        { id: 'root', originIds: ['root'] },
        { id: 'derived:title:chrome', originIds: ['title'] },
        { id: 'derived:summary', originIds: ['root', 'title'] },
      ]);
      expect(result).toEqual({ outcome: 'Admit', ok: true });
    });
  });

  describe('Presentation-only settings', () => {
    it('does not rewrite authored scene digest when theme changes', () => {
      const scene = baseValidScene();
      const digestA = hashUiSceneValue(scene);
      const digestB = hashUiSceneValue(scene);
      expect(digestA).toBe(digestB);
      const settingsA = hashLoweringSettings(presentationSettings({ chrome: 'compact' }));
      const settingsB = hashLoweringSettings(presentationSettings({ chrome: 'thick' }));
      expect(settingsA).not.toBe(settingsB);
      expect(hashUiSceneValue(scene)).toBe(digestA);
    });
  });

  describe('Optional token color missing', () => {
    it('admits with residual when an optional token has no color entry', () => {
      const result = evaluateOptionalTokenColor('semantic.missing.fg', { 'semantic.title.fg': '#fff' }, false);
      expect(result.outcome).toBe('Admit with residual');
      if (result.outcome !== 'Admit with residual') {
        return;
      }
      expect(result.residual).toMatch(/unresolved optional color/i);
    });

    it('refuses when a required token is unsupported', () => {
      const result = evaluateOptionalTokenColor('semantic.required.fg', {}, true);
      expect(result.outcome).toBe('Refuse');
      if (result.outcome !== 'Refuse') {
        return;
      }
      expect(result.issues.some((issue) => issue.code === 'unsupported-requirement')).toBe(true);
    });
  });

  describe('Node kind the terminal cannot draw', () => {
    it('refuses markdown (and other non text/group) kinds for bijou-terminal', () => {
      const base = baseValidScene();
      const scene = baseValidScene({
        nodes: base.nodes.map((node) => (
          node.id === 'item' ? { ...node, kind: 'markdown' } : node
        )),
      });
      const result = evaluateBloomPreflight({
        scene,
        settings: presentationSettings({}),
        supportedRequirements: [...DEFAULT_BIJOU_TERMINAL_REQUIREMENTS],
      });
      expect(result.outcome).toBe('Refuse');
      if (result.outcome !== 'Refuse') {
        return;
      }
      expect(result.issues.some((issue) => issue.code === 'unsupported-node-kind')).toBe(true);
    });
  });

  describe('Silent degrade guard', () => {
    it('fails closed when required facts would be dropped without typed refusal', () => {
      const result = evaluateBloomPreflight({
        scene: baseValidScene(),
        settings: presentationSettings({}),
        authoredNodeIds: ['root', 'title', 'item'],
        bloomedNodes: [{ id: 'root', originIds: ['root'] }],
      });
      expect(result.outcome).toBe('Refuse');
      if (result.outcome !== 'Refuse') {
        return;
      }
      expect(result.issues.some((issue) => issue.code === 'origin-coverage-failure')).toBe(true);
    });
  });
});

interface CatalogFixture {
  readonly id: string;
  readonly matrixCase: string;
  readonly expectedOutcome: string;
  readonly expectedCodes: readonly string[];
  readonly residual?: string;
}

interface ObservedOutcome {
  readonly outcome: string;
  readonly codes: readonly string[];
  readonly residual?: string;
}

function observe(result: RefusalResult): ObservedOutcome {
  switch (result.outcome) {
    case 'Refuse':
      return { outcome: result.outcome, codes: [...new Set(result.issues.map((issue) => issue.code))].sort() };
    case 'Admit':
      return { outcome: result.outcome, codes: [] };
    case 'Admit with residual':
      return { outcome: result.outcome, codes: [], residual: result.residual };
    default: {
      const exhaustive: never = result;
      return exhaustive;
    }
  }
}

function loadCatalog(): readonly CatalogFixture[] {
  const raw: unknown = JSON.parse(readFileSync(join(repoRoot(), 'docs/oracle/refusal-fixtures.json'), 'utf8'));
  const fixtures = (raw as { readonly fixtures?: unknown }).fixtures;
  if (!Array.isArray(fixtures)) {
    throw new Error('refusal-fixtures.json has no fixtures array');
  }
  return fixtures as readonly CatalogFixture[];
}

const terminalProfileWith = (requires: unknown): SceneIrProbe => baseValidScene({
  targetProfiles: [{ kind: 'bijou-terminal', cols: 32, rows: 4, requires }],
});

/**
 * One driver per catalog fixture id. Each driver runs the fixture through the
 * WUI check its catalog `driver` field names and reports the observed outcome,
 * so the catalog, not the test body, carries the expected outcome and codes.
 */
const CATALOG_DRIVERS: Readonly<Record<string, () => ObservedOutcome>> = {
  'malformed-sdl-missing-bijouI18n': () => {
    const path = join(bijouRoot(), 'examples/docs/fixtures/graphql/navigation-list.graphql');
    const source = readFileSync(path, 'utf8').replace(
      '\n    @bijouI18n(key: "dogfood.navigation.itemCount", fallback: "Items: 7")',
      '',
    );
    const result = compileSdl({
      sdl: source,
      sourceName: 'examples/docs/fixtures/graphql/navigation-list.graphql',
      bijouRoot: bijouRoot(),
    });
    return result.ok ? { outcome: 'Admit', codes: [] } : { outcome: 'Refuse', codes: [result.code] };
  },
  'malformed-ir-unsupported-version': () => observe(validateUiSceneIr(baseValidScene({ irVersion: 'ui-scene-ir/0' }))),
  'malformed-ir-root-missing': () => observe(validateUiSceneIr(baseValidScene({ rootNodeId: 'missing-root' }))),
  'malformed-ir-invalid-node-state': () => observe(validateUiSceneIr(baseValidScene({
    nodes: [...baseValidScene().nodes, { id: 'toggle', kind: 'text', parentId: 'root', state: { checked: 'yes' } }],
  }))),
  'duplicate-identities': () => {
    const base = baseValidScene();
    return observe(validateUiSceneIr(baseValidScene({
      nodes: [...base.nodes, { ...base.nodes[1]!, id: 'title' }],
      actions: [...base.actions, { ...base.actions[0]!, id: 'open.item' }],
      bindings: [...base.bindings, { ...base.bindings[0]!, id: 'bind.title' }],
    })));
  },
  'dangling-references': () => observe(validateUiSceneIr(baseValidScene({
    nodes: [
      { id: 'root', kind: 'group', children: ['title', 'ghost-child'] },
      { id: 'title', kind: 'text', parentId: 'missing-parent', actions: ['missing-action'] },
    ],
    bindings: [
      { id: 'bad-binding', targetNodeId: 'missing-node', targetProperty: 'text', source: { kind: 'state', path: 'x' } },
    ],
    actions: [{ id: 'open.item', command: 'open.item', targetNodeId: 'missing-target' }],
    tokenUses: [{ nodeId: 'missing-token-node', slot: 'fg', token: 't' }],
    i18nUses: [
      { nodeId: 'missing-i18n-node', key: 'k' },
      { actionId: 'missing-i18n-action', key: 'k2' },
    ],
    sourceMap: [{ nodeId: 'missing-source-node', source: 'x' }],
  }))),
  'unsupported-requires-markdown': () => observe(evaluateBloomPreflight({
    scene: terminalProfileWith(['ui-scene/core/1', 'ui-scene/markdown/1']),
    settings: presentationSettings({}),
    supportedRequirements: ['ui-scene/core/1'],
  })),
  'malformed-requires-not-string-array': () => observe(evaluateBloomPreflight({
    scene: terminalProfileWith('ui-scene/markdown/1'),
    settings: presentationSettings({}),
  })),
  'unsupported-settings-output-mode': () => observe(evaluateBloomPreflight({
    scene: baseValidScene(),
    settings: { ...presentationSettings({}), policy: { requiredOutputMode: 'static' } },
  })),
  'unsupported-settings-target': () => observe(evaluateBloomPreflight({
    scene: baseValidScene(),
    settings: { ...presentationSettings({}), target: 'geordi-browser' },
  })),
  'expansion-budget-documented': () => observe(evaluateExpansionBudget({}, { depth: 99, work: 99, outputSize: 99 })),
  'expansion-budget-exhausted-explicit': () => observe(evaluateExpansionBudget(
    { expansionBudget: { maxDepth: 2, maxWork: 10, maxOutputSize: 100 } },
    { depth: 3, work: 1, outputSize: 1 },
  )),
  'expansion-budget-malformed-limit': () => observe(evaluateExpansionBudget(
    { expansionBudget: { maxDepth: '2' } },
    { depth: 3, work: 0, outputSize: 0 },
  )),
  'static-action-preservation': () => observe(evaluateStaticActionPreservation(baseValidScene(), staticSettings, {
    actions: [{ id: 'open.item', command: 'open.item' }],
    receiptActionIds: ['open.item'],
  })),
  'static-action-dropped-in-bloom': () => observe(evaluateStaticActionPreservation(baseValidScene(), staticSettings, {
    actions: [],
    receiptActionIds: [],
  })),
  'origin-coverage-drop': () => observe(evaluateOriginCoverage(['root', 'title', 'item'], [
    { id: 'root', originIds: ['root'] },
    { id: 'title', originIds: ['title'] },
  ])),
  'origin-coverage-orphan-bloom-node': () => observe(evaluateOriginCoverage(['root'], [
    { id: 'root', originIds: ['root'] },
    { id: 'unmapped', originIds: [] },
  ])),
  'origin-coverage-derived-node': () => observe(evaluateOriginCoverage(['root', 'title'], [
    { id: 'root', originIds: ['root'] },
    { id: 'derived:title:chrome', originIds: ['title'] },
  ])),
  'presentation-theme-digest': () => {
    const scene = baseValidScene();
    const before = hashUiSceneValue(scene);
    const settingsA = hashLoweringSettings(presentationSettings({ chrome: 'compact' }));
    const settingsB = hashLoweringSettings(presentationSettings({ chrome: 'thick' }));
    const holds = settingsA !== settingsB && hashUiSceneValue(scene) === before;
    return holds ? { outcome: 'Admit', codes: [] } : { outcome: 'Refuse', codes: ['presentation-rewrote-scene'] };
  },
  'optional-token-missing': () => observe(
    evaluateOptionalTokenColor('semantic.missing.fg', { 'semantic.title.fg': '#fff' }, false),
  ),
  'required-token-unsupported': () => observe(evaluateOptionalTokenColor('semantic.required.fg', {}, true)),
  'unsupported-node-kind-markdown': () => observe(evaluateBloomPreflight({
    scene: sceneWithMarkdownItem([{ kind: 'bijou-terminal', cols: 32, rows: 4 }]),
    settings: presentationSettings({}),
    supportedRequirements: [...DEFAULT_BIJOU_TERMINAL_REQUIREMENTS],
  })),
  'unsupported-node-kind-no-terminal-profile': () => observe(evaluateBloomPreflight({
    scene: sceneWithMarkdownItem([]),
    settings: presentationSettings({}),
  })),
  'silent-degrade-guard': () => observe(evaluateBloomPreflight({
    scene: baseValidScene(),
    settings: presentationSettings({}),
    authoredNodeIds: ['root', 'title', 'item'],
    bloomedNodes: [{ id: 'root', originIds: ['root'] }],
  })),
};

describe('F3 refusal catalog (docs/oracle/refusal-fixtures.json)', () => {
  const catalog = loadCatalog();

  it('has exactly one driver per catalog fixture', () => {
    const catalogIds = catalog.map((fixture) => fixture.id).sort();
    expect(Object.keys(CATALOG_DRIVERS).sort()).toEqual(catalogIds);
    expect(catalogIds.length).toBeGreaterThan(0);
  });

  // Oracle: the catalog row, which mirrors the D7 matrix Bijou column.
  it.each(catalog.map((fixture) => [fixture.id, fixture] as const))(
    'fixture %s has the catalogued outcome, codes and residual',
    (id, fixture) => {
      const driver = CATALOG_DRIVERS[id];
      expect(driver, `no driver for catalog fixture ${id}`).toBeDefined();
      const observed = driver!();
      expect(observed).toEqual({
        outcome: fixture.expectedOutcome,
        codes: [...fixture.expectedCodes].sort(),
        ...(fixture.residual === undefined ? {} : { residual: fixture.residual }),
      });
    },
  );
});
