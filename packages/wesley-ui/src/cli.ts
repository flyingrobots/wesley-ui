import { notImplemented } from './not-implemented.js';

export function runCli(_argv: readonly string[]): number {
  notImplemented('runCli');
}

const isMain = process.argv[1] !== undefined && import.meta.url === new URL(process.argv[1], 'file:').href;
if (isMain) {
  notImplemented('cli');
}
