import { test as base, expect } from 'playwright-test-coverage';

interface Violation {
  method: string;
  url: string;
  body: string | null;
}

// Wraps the Playwright test so any request that reaches the real JWT Pizza
// Service (localhost:3000) is blocked and fails the test. Mocks registered in a
// test are added after this catch-all, so they take precedence.
const test = base.extend({
  page: async ({ page }, use) => {
    const violations: Violation[] = [];

    // Mutation testing (Stryker): the instrumented app code runs in the browser, where it
    // cannot read process.env, so hand it the mutant this run should activate.
    const activeMutant = process.env.__STRYKER_ACTIVE_MUTANT__;
    if (activeMutant) {
      await page.addInitScript((id) => {
        (globalThis as any).__stryker__ = { ...((globalThis as any).__stryker__ ?? {}), activeMutant: id };
      }, activeMutant);
    }

    await page.route('**/*', async (route) => {
      const request = route.request();
      const url = request.url();

      if (url.startsWith('http://localhost:3000')) {
        const violation = { method: request.method(), url, body: request.postData() };
        violations.push(violation);
        console.log(`Blocked request to http://localhost:3000 -> ${violation.method} ${violation.url} ${violation.body}`);
        await route.abort();
        return;
      }

      await route.continue();
    });

    await use(page);

    expect(violations, 'Unexpected request(s) made to http://localhost:3000').toEqual([]);
  },
});

export { test, expect };
