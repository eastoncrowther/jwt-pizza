import { defineConfig, devices } from '@playwright/test';

// When Stryker runs the suite, each Stryker worker gets its own Vite server/port
// so concurrent mutant runs do not share (or reuse) a server.
const strykerWorker = process.env.STRYKER_MUTATOR_WORKER;
const port = strykerWorker ? 5180 + Number(strykerWorker) : 5173;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: strykerWorker ? `npx vite --port ${port} --strictPort` : 'npm run dev',
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI && !strykerWorker,
  },
});
