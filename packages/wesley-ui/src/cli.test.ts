import { describe, expect, it } from 'vitest';
import { runCli } from './cli.js';

describe('wui-compile CLI', () => {
  it('prints JSON-lines help and exits 0', () => {
    const lines: string[] = [];
    const code = runCli(['--help'], {
      writeOut: (line) => lines.push(line),
      writeErr: (line) => lines.push(line),
    });
    expect(code).toBe(0);
    expect(lines[0]).toMatch(/wui-compile/);
  });
});
