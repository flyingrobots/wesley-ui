/**
 * Typed refusal codes for D7 / F3 parity with the Bijou oracle column.
 * Scene IR codes match Bijou `UiSceneIssueCode`. Expansion budget is documented
 * here so F3 does not invent a silent default when `policy.expansionBudget` is absent.
 */

export const EXPANSION_BUDGET_REFUSAL_CODE = 'expansion-budget-exhausted' as const;

export type UiSceneIssueCode =
  | 'unsupported-ir-version'
  | 'root-node-missing'
  | 'duplicate-node-id'
  | 'duplicate-action-id'
  | 'duplicate-binding-id'
  | 'child-node-missing'
  | 'parent-node-missing'
  | 'node-action-missing'
  | 'action-target-missing'
  | 'binding-target-missing'
  | 'token-node-missing'
  | 'i18n-node-missing'
  | 'i18n-action-missing'
  | 'source-map-node-missing'
  | 'invalid-target-profile'
  | 'invalid-node-state';

export type RefusalCode =
  | UiSceneIssueCode
  | 'invalid-sdl'
  | 'unsupported-requirement'
  | 'unsupported-settings'
  | typeof EXPANSION_BUDGET_REFUSAL_CODE
  | 'origin-coverage-failure'
  | 'unsupported-node-kind';

export type MatrixOutcome = 'Refuse' | 'Admit with residual' | 'Admit' | 'Deferred';

export interface RefusalIssue {
  readonly code: RefusalCode;
  readonly message: string;
  readonly id?: string;
}

export type RefusalResult =
  | {
      readonly outcome: 'Refuse';
      readonly ok: false;
      readonly issues: readonly RefusalIssue[];
    }
  | {
      readonly outcome: 'Admit';
      readonly ok: true;
      readonly residual?: undefined;
    }
  | {
      readonly outcome: 'Admit with residual';
      readonly ok: true;
      readonly residual: string;
      readonly evidence?: Readonly<Record<string, unknown>>;
    };
