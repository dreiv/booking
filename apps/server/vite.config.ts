import { defineConfig } from 'vite-plus';

export default defineConfig({
  test: {
    clearMocks: false,
  },
  pack: {
    deps: {
      resolveDepSubpath: true,
    },
    entry: ['src/main.ts'],
    format: ['esm'],
    target: 'node22',
  },
});
