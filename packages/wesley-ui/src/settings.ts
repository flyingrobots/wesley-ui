import { hashStableJson } from './hash.js';
import type { LoweringSettings } from './types.js';

export function hashLoweringSettings(settings: LoweringSettings): string {
  return hashStableJson({
    outputMode: settings.outputMode,
    policy: settings.policy,
    target: settings.target,
    theme: settings.theme,
  }, 'lowering-settings/1');
}
