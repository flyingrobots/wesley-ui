/**
 * Node custom loader for the F1 oracle-adapter child.
 * - Redirects Bijou `ui-scene-ir` barrel to surface-free-ui-scene-ir.ts
 * - Refuses to resolve Surface / lowering / packed-surface / terminal-proof modules
 */
import { pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { existsSync } from 'node:fs';

const here = dirname(fileURLToPath(import.meta.url));
const shimJs = join(here, 'surface-free-ui-scene-ir.js');
const shimTs = join(here, 'surface-free-ui-scene-ir.ts');
const shimPath = existsSync(shimJs) ? shimJs : shimTs;
const shimUrl = pathToFileURL(shimPath).href;

const FORBIDDEN_PATH_PARTS = [
  '/ports/surface',
  '\\ports\\surface',
  '/ui-scene-lowering',
  '\\ui-scene-lowering',
  '/surface-text',
  '\\surface-text',
  '/packed-surface',
  '\\packed-surface',
  '/ui-scene-terminal-proof',
  '\\ui-scene-terminal-proof',
  '/ui-scene-browser',
  '\\ui-scene-browser',
];

function isUiSceneIrBarrel(url) {
  return /ui-scene-ir\.(js|ts|mjs|cjs)($|\?)/u.test(url);
}

function isForbidden(url) {
  const decoded = decodeURIComponent(url);
  return FORBIDDEN_PATH_PARTS.some((part) => decoded.includes(part));
}

export async function resolve(specifier, context, nextResolve) {
  const parent = context.parentURL ?? '';
  // Only intercept when resolving from inside BIJOU_ROOT (or when specifier names the barrel).
  const looksLikeBarrel =
    specifier === './ui-scene-ir.js'
    || specifier === './ui-scene-ir.ts'
    || specifier.endsWith('/ui-scene-ir.js')
    || specifier.endsWith('/ui-scene-ir.ts')
    || /ui-scene-ir\.(js|ts)$/u.test(specifier);

  if (looksLikeBarrel) {
    return { url: shimUrl, shortCircuit: true };
  }

  const resolved = await nextResolve(specifier, context);
  if (isUiSceneIrBarrel(resolved.url)) {
    return { url: shimUrl, shortCircuit: true };
  }
  if (isForbidden(resolved.url)) {
    throw new Error(
      `oracle-adapter refused to load Surface/lowering module: ${resolved.url} (parent ${parent})`,
    );
  }
  return resolved;
}
