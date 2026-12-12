import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['packages/wesley-ui/src/**/*.test.ts'],
    environment: 'node',
  },
});
