import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const srcRoot = dirname(fileURLToPath(import.meta.url));
const packageJsonPath = join(srcRoot, '../package.json');
const workspaceJsonPath = join(srcRoot, '../../../package.json');

const FORBIDDEN = [
  '@flyingrobots/bijou',
  '@flyingrobots/bijou-tui',
  '@flyingrobots/bijou-tui-app',
  '@flyingrobots/bijou-web',
  '@flyingrobots/bijou-node',
  '@flyingrobots/bijou-terminal-host',
  '@flyingrobots/bijou-bun',
  '@flyingrobots/bijou-mcp',
];

function walkTsFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkTsFiles(path, acc);
      continue;
    }
    if (entry.name.endsWith('.ts') && !entry.name.endsWith('.test.ts')) {
      acc.push(path);
    }
  }
  return acc;
}

describe('compiler does not import product runtime', () => {
  it('package manifests do not depend on Bijou app or runtime packages', () => {
    for (const manifestPath of [packageJsonPath, workspaceJsonPath]) {
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as {
        dependencies?: Record<string, string>;
        devDependencies?: Record<string, string>;
        peerDependencies?: Record<string, string>;
      };
      const names = [
        ...Object.keys(manifest.dependencies ?? {}),
        ...Object.keys(manifest.devDependencies ?? {}),
        ...Object.keys(manifest.peerDependencies ?? {}),
      ];
      for (const forbidden of FORBIDDEN) {
        expect(names, manifestPath).not.toContain(forbidden);
      }
    }
  });

  it('non-adapter sources do not import Bijou packages or Surface hosts', () => {
    const files = walkTsFiles(srcRoot).filter((path) => !path.includes(`${join('oracle-adapter')}`));
    expect(files.length).toBeGreaterThan(0);
    const pattern = new RegExp(
      `${FORBIDDEN.map((name) => name.replace(/[./]/g, '\\$&')).join('|')}|bijou-terminal-host|from ['"]@flyingrobots/`,
    );
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      expect(text, file).not.toMatch(pattern);
    }
  });

  it('oracle-adapter is named as a temporary F2 replacement and does not import the Bijou npm package', () => {
    const adapter = readFileSync(join(srcRoot, 'oracle-adapter/index.ts'), 'utf8');
    const child = readFileSync(join(srcRoot, 'oracle-adapter/compile-child.ts'), 'utf8');
    const readme = readFileSync(join(srcRoot, 'oracle-adapter/README.md'), 'utf8');
    expect(readme).toMatch(/flyingrobots\/wesley-ui#11/);
    expect(readme).toMatch(/F2/);
    expect(adapter).not.toMatch(/from ['"]@flyingrobots\/bijou['"]/);
    expect(child).not.toMatch(/from ['"]@flyingrobots\/bijou['"]/);
  });
});
