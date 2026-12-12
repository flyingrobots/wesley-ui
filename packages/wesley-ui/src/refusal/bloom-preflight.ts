import type { LoweringSettings } from '../types.js';
import {
  EXPANSION_BUDGET_REFUSAL_CODE,
  type RefusalIssue,
  type RefusalResult,
} from './codes.js';
import { refuse, validateUiSceneIr, type SceneIrProbe } from './validate-scene.js';

export const DEFAULT_BIJOU_TERMINAL_REQUIREMENTS = [
  'ui-scene/core/1',
  'ui-scene/text/1',
  'ui-scene/tokens/1',
  'ui-scene/i18n/1',
  'ui-scene/actions/1',
  'ui-scene/bindings/1',
] as const;

const BIJOU_TERMINAL_DRAWABLE = new Set(['group', 'text']);

export interface ExpansionBudgetUsage {
  readonly depth: number;
  readonly work: number;
  readonly outputSize: number;
}

export interface BloomPreflightInput {
  readonly scene: SceneIrProbe;
  readonly settings: LoweringSettings;
  readonly supportedRequirements?: readonly string[];
  readonly authoredNodeIds?: readonly string[];
  readonly bloomedNodeIds?: readonly string[];
  readonly expansionUsage?: ExpansionBudgetUsage;
  readonly tokenColors?: Readonly<Record<string, string>>;
  readonly requiredTokens?: readonly string[];
}

/**
 * Preflight Bloom against D7 Bijou-oracle refusal law.
 * Silent drop of authored nodes or unsupported capabilities is out of bounds.
 */
export function evaluateBloomPreflight(input: BloomPreflightInput): RefusalResult {
  const structural = validateUiSceneIr(input.scene);
  if (structural.outcome === 'Refuse') {
    return structural;
  }

  const issues: RefusalIssue[] = [];
  issues.push(...unsupportedRequirementIssues(input.scene, input.supportedRequirements));
  issues.push(...unsupportedNodeKindIssues(input.scene));
  issues.push(...unsupportedSettingsIssues(input.settings));

  if (input.authoredNodeIds !== undefined && input.bloomedNodeIds !== undefined) {
    const coverage = evaluateOriginCoverage(input.authoredNodeIds, input.bloomedNodeIds);
    if (coverage.outcome === 'Refuse') {
      issues.push(...coverage.issues);
    }
  }

  if (input.expansionUsage !== undefined) {
    const budget = evaluateExpansionBudget(input.settings.policy, input.expansionUsage);
    if (budget.outcome === 'Refuse') {
      issues.push(...budget.issues);
    }
  }

  if (input.requiredTokens !== undefined) {
    const colors = input.tokenColors ?? {};
    for (const token of input.requiredTokens) {
      const tokenResult = evaluateOptionalTokenColor(token, colors, true);
      if (tokenResult.outcome === 'Refuse') {
        issues.push(...tokenResult.issues);
      }
    }
  }

  if (issues.length > 0) {
    return refuse(issues);
  }
  return { outcome: 'Admit', ok: true };
}

export function evaluateStaticActionPreservation(
  scene: SceneIrProbe,
  settings: LoweringSettings,
): RefusalResult {
  const structural = validateUiSceneIr(scene);
  if (structural.outcome === 'Refuse') {
    return structural;
  }
  if (settings.outputMode === 'interactive') {
    return { outcome: 'Admit', ok: true };
  }
  const actionIds = scene.actions.map((action) => action.id);
  if (actionIds.length !== scene.actions.length || actionIds.some((id) => id.length === 0)) {
    return refuse([
      {
        code: 'origin-coverage-failure',
        message: 'static/pipe/inspection Bloom dropped action declarations',
      },
    ]);
  }
  return {
    outcome: 'Admit with residual',
    ok: true,
    residual: 'Interactive keybinding/focus chrome may be omitted; action declarations must not disappear',
    evidence: {
      actionIds,
      actions: scene.actions.map((action) => ({
        id: action.id,
        command: action.command,
      })),
      outputMode: settings.outputMode,
    },
  };
}

/** Documented refusal code for expansion budget (Identity ADR / D7). */
export function expansionBudgetRefusalCode(): typeof EXPANSION_BUDGET_REFUSAL_CODE {
  return EXPANSION_BUDGET_REFUSAL_CODE;
}

export function evaluateExpansionBudget(
  policy: Readonly<Record<string, unknown>>,
  usage: ExpansionBudgetUsage,
): RefusalResult {
  const raw = policy['expansionBudget'];
  if (raw === undefined || raw === null) {
    // No named budget: do not invent a silent default limit; do not refuse on usage alone.
    return { outcome: 'Admit', ok: true };
  }
  if (typeof raw !== 'object' || Array.isArray(raw)) {
    return refuse([
      {
        code: 'unsupported-settings',
        message: 'policy.expansionBudget must be an object when present',
      },
    ]);
  }
  const budget = raw as Record<string, unknown>;
  const issues: RefusalIssue[] = [];
  if (exceeds(budget['maxDepth'], usage.depth)) {
    issues.push({
      code: EXPANSION_BUDGET_REFUSAL_CODE,
      message: `expansion budget maxDepth exhausted: usage ${String(usage.depth)} > ${String(budget['maxDepth'])}`,
    });
  }
  if (exceeds(budget['maxWork'], usage.work)) {
    issues.push({
      code: EXPANSION_BUDGET_REFUSAL_CODE,
      message: `expansion budget maxWork exhausted: usage ${String(usage.work)} > ${String(budget['maxWork'])}`,
    });
  }
  if (exceeds(budget['maxOutputSize'], usage.outputSize)) {
    issues.push({
      code: EXPANSION_BUDGET_REFUSAL_CODE,
      message: `expansion budget maxOutputSize exhausted: usage ${String(usage.outputSize)} > ${String(budget['maxOutputSize'])}`,
    });
  }
  if (issues.length > 0) {
    return refuse(issues);
  }
  return { outcome: 'Admit', ok: true };
}

export function evaluateOriginCoverage(
  authoredNodeIds: readonly string[],
  bloomedNodeIds: readonly string[],
): RefusalResult {
  const bloomed = new Set(bloomedNodeIds);
  const missing = authoredNodeIds.filter((id) => !bloomed.has(id));
  if (missing.length === 0) {
    return { outcome: 'Admit', ok: true };
  }
  const first = missing[0];
  if (first === undefined) {
    return { outcome: 'Admit', ok: true };
  }
  return refuse([
    {
      code: 'origin-coverage-failure',
      message: `Bloom dropped authored identities: ${missing.join(', ')}`,
      id: first,
    },
  ]);
}

export function evaluateOptionalTokenColor(
  token: string,
  tokenColors: Readonly<Record<string, string>>,
  required: boolean,
): RefusalResult {
  if (Object.hasOwn(tokenColors, token)) {
    return { outcome: 'Admit', ok: true };
  }
  if (required) {
    return refuse([
      {
        code: 'unsupported-requirement',
        message: `Required token color unsupported: ${token}`,
        id: token,
      },
    ]);
  }
  return {
    outcome: 'Admit with residual',
    ok: true,
    residual: 'Unresolved optional color',
    evidence: { token },
  };
}

function unsupportedRequirementIssues(
  scene: SceneIrProbe,
  supportedRequirements: readonly string[] | undefined,
): readonly RefusalIssue[] {
  const supported = new Set(supportedRequirements ?? DEFAULT_BIJOU_TERMINAL_REQUIREMENTS);
  const issues: RefusalIssue[] = [];
  for (const profile of scene.targetProfiles) {
    if (profile['kind'] !== 'bijou-terminal') {
      continue;
    }
    const requires = profile['requires'];
    if (!Array.isArray(requires)) {
      continue;
    }
    for (const requirement of requires) {
      if (typeof requirement !== 'string') {
        continue;
      }
      if (!supported.has(requirement)) {
        issues.push({
          code: 'unsupported-requirement',
          message: `Unsupported ui-scene-ir/1 requirement for bijou-terminal: ${requirement}`,
          id: requirement,
        });
      }
    }
  }
  return issues;
}

function unsupportedNodeKindIssues(scene: SceneIrProbe): readonly RefusalIssue[] {
  const issues: RefusalIssue[] = [];
  const targetsBijou = scene.targetProfiles.some((profile) => profile['kind'] === 'bijou-terminal');
  if (!targetsBijou) {
    return issues;
  }
  for (const node of scene.nodes) {
    if (!BIJOU_TERMINAL_DRAWABLE.has(node.kind)) {
      issues.push({
        code: 'unsupported-node-kind',
        message: `Cannot lower ui-scene-ir/1 node ${node.id} (${node.kind}) to bijou-terminal text Surface.`,
        id: node.id,
      });
    }
  }
  return issues;
}

function unsupportedSettingsIssues(settings: LoweringSettings): readonly RefusalIssue[] {
  const required = settings.policy['requiredOutputMode'];
  if (typeof required === 'string' && required !== settings.outputMode) {
    return [
      {
        code: 'unsupported-settings',
        message: `requiredOutputMode ${required} contradicts outputMode ${settings.outputMode}`,
      },
    ];
  }
  return [];
}

function exceeds(limit: unknown, usage: number): boolean {
  return typeof limit === 'number' && Number.isFinite(limit) && usage > limit;
}
