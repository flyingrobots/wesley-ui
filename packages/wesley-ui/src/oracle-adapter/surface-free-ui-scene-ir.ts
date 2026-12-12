/**
 * Surface-free stand-in for Bijou's `ui-scene-ir` barrel.
 * The oracle-adapter resolve hook redirects `ui-scene-ir` here so
 * `compileGraphqlBijouBlock` never evaluates lowering / Surface / packed-surface.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const bijouRootEnv = process.env['WUI_ORACLE_BIJOU_ROOT'];
if (bijouRootEnv === undefined || bijouRootEnv.length === 0) {
  throw new Error('WUI_ORACLE_BIJOU_ROOT must be set before loading surface-free-ui-scene-ir');
}
const bijouRoot: string = bijouRootEnv;

function coreUrl(fileBase: string): string {
  const src = join(bijouRoot, 'packages/bijou/src/core', `${fileBase}.ts`);
  if (existsSync(src)) {
    return pathToFileURL(src).href;
  }
  const dist = join(bijouRoot, 'packages/bijou/dist/core', `${fileBase}.js`);
  if (existsSync(dist)) {
    return pathToFileURL(dist).href;
  }
  throw new Error(`Bijou core module not found: ${fileBase} under ${bijouRoot}`);
}

const canonical = await import(coreUrl('ui-scene-canonical')) as {
  readonly hashUiSceneValue: (value: unknown) => string;
  readonly stableUiSceneStringify: (value: unknown) => string;
  readonly sortedUnique: (values: readonly string[]) => readonly string[];
};
const contract = await import(coreUrl('ui-scene-contract')) as {
  readonly UI_SCENE_IR_VERSION: string;
  readonly UI_SCENE_RECEIPT_VERSION: string;
};

export const hashUiSceneValue = canonical.hashUiSceneValue;
export const stableUiSceneStringify = canonical.stableUiSceneStringify;
export const sortedUnique = canonical.sortedUnique;
export const UI_SCENE_IR_VERSION = contract.UI_SCENE_IR_VERSION;
export const UI_SCENE_RECEIPT_VERSION = contract.UI_SCENE_RECEIPT_VERSION;
