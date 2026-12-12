import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['packages/wesley-ui/src/**/*.test.ts'],
    environment: 'node',
    typecheck: {
      enabled: true,
      include: ['packages/wesley-ui/src/**/*.test-d.ts'],
      tsconfig: 'packages/wesley-ui/tsconfig.typecheck.json',
    },
  },
});
