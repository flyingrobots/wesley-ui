import type { LoweringSettings } from '../types.js';
import {
  EXPANSION_BUDGET_REFUSAL_CODE,
  type RefusalResult,
} from './codes.js';
import type { SceneIrProbe } from './validate-scene.js';

export const DEFAULT_BIJOU_TERMINAL_REQUIREMENTS = [
  'ui-scene/core/1',
  'ui-scene/text/1',
  'ui-scene/tokens/1',
  'ui-scene/i18n/1',
  'ui-scene/actions/1',
  'ui-scene/bindings/1',
] as const;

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
 * RED stub: always admits. Refusal fixtures fail until preflight is implemented.
 */
export function evaluateBloomPreflight(_input: BloomPreflightInput): RefusalResult {
  return { outcome: 'Admit', ok: true };
}

/**
 * RED stub for static-action residual evidence.
 */
export function evaluateStaticActionPreservation(
  _scene: SceneIrProbe,
  _settings: LoweringSettings,
): RefusalResult {
  return { outcome: 'Admit', ok: true };
}

/**
 * Documented refusal code for expansion budget. Present so F3 does not invent a silent default.
 */
export function expansionBudgetRefusalCode(): typeof EXPANSION_BUDGET_REFUSAL_CODE {
  return EXPANSION_BUDGET_REFUSAL_CODE;
}

export function evaluateExpansionBudget(
  _policy: Readonly<Record<string, unknown>>,
  _usage: ExpansionBudgetUsage,
): RefusalResult {
  return { outcome: 'Admit', ok: true };
}

export function evaluateOriginCoverage(
  _authoredNodeIds: readonly string[],
  _bloomedNodeIds: readonly string[],
): RefusalResult {
  return { outcome: 'Admit', ok: true };
}

export function evaluateOptionalTokenColor(
  _token: string,
  _tokenColors: Readonly<Record<string, string>>,
  _required: boolean,
): RefusalResult {
  return { outcome: 'Admit', ok: true };
}
