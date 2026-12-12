import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(pkgRoot, 'src/oracle-adapter');
const distDir = join(pkgRoot, 'dist/oracle-adapter');
mkdirSync(distDir, { recursive: true });
for (const name of ['no-surface-loader.mjs', 'register-no-surface.mjs']) {
  const from = join(srcDir, name);
  if (!existsSync(from)) {
    throw new Error(`missing oracle loader asset: ${from}`);
  }
  copyFileSync(from, join(distDir, name));
}
