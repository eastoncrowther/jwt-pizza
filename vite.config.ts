import { defineConfig } from 'vite';
import istanbul from 'vite-plugin-istanbul';

export default defineConfig({
  build: {
    sourcemap: true,
  },
  // Skip istanbul instrumentation during mutation runs (Stryker) to keep them fast.
  plugins: process.env.STRYKER_MUTATOR_WORKER ? [] : [
    istanbul({
      include: 'src/*',
      exclude: ['node_modules', 'test/'],
      extension: ['.js', '.ts', '.tsx'],
      requireEnv: false,
    }),
  ],
});
