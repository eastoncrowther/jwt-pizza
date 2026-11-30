# Curiosity Report: Mutation Testing with Stryker

When we were exploring coverage, I wondered what could make me even more confident in my code. My JWT Pizza coverage was already about 98%, which felt like I was done testing. I wanted to find out if that number meant my tests were actually good, or just that they ran a lot of code. That led me to mutation testing.

# Overview of Mutation Testing

Mutation testing is a way of testing your tests. Instead of asking "does my code work?", it asks "would my tests notice if the code were wrong?"

For example, maybe I have code that identifies Deacons:

```js
function isDeacon(age) {
  return age > 11 && age < 14;
}
```

And a test that looks like this:

```js
test("isDeacon", () => {
  expect(isDeacon(12)).toBe(true);
  expect(isDeacon(30)).toBe(false);
});
```

That's 100% coverage. But a mutation tool makes small changes to the code (mutants) and reruns the tests:

| Mutant | isDeacon(12) | isDeacon(30) | Result |
|---|---|---|---|
| `age >= 11 && age < 14` | true | false | Survives |
| `age > 11 && age <= 14` | true | false | Survives |
| `age > 10 && age < 14` | true | false | Survives |
| `age > 11 && age < 13` | true | false | Survives |
| `age > 12 && age < 14` | false | false | Killed |
| `age > 11 \|\| age < 14` | true | true | Killed |
| `return true` | true | true | Killed |
| `return false` | false | false | Killed |

Four mutants survive because no test checks the ages at the edges of the range (11, 13, and 14). If any of those bugs were real, my tests wouldn't catch them.

# Stryker

Each major language has its own mutation testing tool, and for JavaScript/TypeScript the most popular one is Stryker. I followed the [getting started tutorial](https://stryker-mutator.io/docs/stryker-js/getting-started/) and read through the rest of their docs to learn the vocabulary:

| Term | Meaning |
|---|---|
| Mutant | One small change to the code, like `+` → `-`, `>` → `>=`, `&&` → `\|\|`, or emptying a function |
| Killed | At least one test failed, so the tests caught the change |
| Survived | Every test still passed, so a bug like this would go unnoticed |
| Mutation score | The percentage of mutants that were killed |

Stryker doesn't rebuild the app for every mutant. It puts all of the mutants into the code at once and uses an environment variable to switch which one is active for each test run. It has plugins for runners like Jest and Vitest, but not Playwright, so I used its generic `command` runner, which just runs a command and checks whether it passed.

# State of the Art

Mutation testing has been around since the 1970s, but it was mostly a research topic because it's so slow. You have to run the whole test suite once for every mutant.

Most of the recent progress is about making it cheaper. Google [only mutates the lines changed in a code review](https://research.google/pubs/state-of-mutation-testing-at-google/), skips mutants unlikely to matter (like logging), and posts survivors as code review comments. Stryker's incremental mode works in a similar way, reusing the last run's results and only retesting what changed.

The main unsolved problem is equivalent mutants. These are changes that don't actually change how the program behaves, so no test can kill them, and a person has to decide whether they matter.

# Experiments

I ran Stryker against my JWT Pizza frontend's Playwright tests to see how many bugs those well-covered tests would actually catch.

## How to reproduce

Playwright tests run the app in a browser, so the setup needs a few extra steps:

1. Install Stryker:

   ```sh
   npm install --save-dev @stryker-mutator/core
   ```

2. Add `stryker.config.json`. The `-x` flag stops Playwright at the first failure, so killed mutants finish quickly:

   ```json
   {
     "testRunner": "command",
     "commandRunner": { "command": "npx playwright test -x --reporter=dot --workers=2" },
     "coverageAnalysis": "off",
     "mutate": ["src/**/*.ts", "src/**/*.tsx", "!src/icons.tsx"],
     "concurrency": 2,
     "timeoutMS": 60000,
     "reporters": ["clear-text", "progress", "html", "json"]
   }
   ```

3. Pass the active mutant into the browser. Browser code can't read Stryker's `__STRYKER_ACTIVE_MUTANT__` environment variable, so without this every mutant survives. I added this to the `page` fixture in `tests/testSetup.ts`:

   ```ts
   const activeMutant = process.env.__STRYKER_ACTIVE_MUTANT__;
   if (activeMutant) {
     await page.addInitScript((id) => {
       (globalThis as any).__stryker__ = { ...((globalThis as any).__stryker__ ?? {}), activeMutant: id };
     }, activeMutant);
   }
   ```

4. Give each Stryker worker its own dev server. In `playwright.config.ts`, when `STRYKER_MUTATOR_WORKER` is set, use port `5180 + worker` with `npx vite --port <port> --strictPort`, and turn off `reuseExistingServer`, so mutant runs never hit my normal dev server.

5. Skip the istanbul coverage plugin in `vite.config.ts` when `STRYKER_MUTATOR_WORKER` is set. It isn't needed and slows things down.

6. Run it:

   ```sh
   npx stryker run                                 # everything
   npx stryker run --mutate src/views/login.tsx    # one file
   ```

   Stryker prints a score table and writes an interactive report to `reports/mutation/mutation.html`. My results are saved in [`mutationResults/`](mutationResults/README.md).

## Results

Stryker created 763 mutants across 31 files. With 3 test runs going at once, the full run took 65 minutes and used almost all of my laptop's CPU.

| Metric | Score |
| --- | --- |
| Line coverage | 98.6% |
| Branch coverage | 86.4% |
| **Mutation score** | **79.0%** (603 killed, 160 survived) |

All 160 surviving mutants were in code my tests ran. Coverage says almost every line is tested, but about 1 in 5 small bugs in those lines would go unnoticed.

| Weakest files | Mutants | Survived | Score |
| --- | --- | --- | --- |
| `views/delivery.tsx` | 44 | 21 | 52% |
| `app/footer.tsx` | 12 | 5 | 58% |
| `views/docs.tsx` | 17 | 6 | 65% |
| `views/franchiseDashboard.tsx` | 40 | 12 | 70% |
| `views/login.tsx` | 21 | 6 | 71% |
| `views/dinerDashboard.tsx` | 61 | 17 | 72% |

## What the surviving mutants revealed

The most surprising one was in the order total. Stryker changed `a + c.price` to `a - c.price` on the payment, delivery, and diner dashboard pages, and every test still passed. My test does check the total:

```ts
await expect(page.locator('tfoot')).toContainText('0.008 ₿');
```

But the mutant shows `-0.008 ₿`, which still contains `0.008 ₿`. The most important number on the page could be negative and my test wouldn't notice. Coverage can't catch this, because the line runs either way.

Other survivors that would be real bugs:

| File | Mutant that survived | What my tests miss |
|---|---|---|
| `payment.tsx` | Removed `setErrorMessage(err.message)` | Nobody checks that the user sees the error |
| `logout.tsx` | Removed `pizzaService.logout()` | Nobody checks that the server is told to log out |
| `httpPizzaService.ts` | `if (authToken)` → `if (true)` | Nobody checks the auth header is left off when logged out |
| `app.tsx` | `!isAdmin()` → `isAdmin()` | Which nav items an admin sees |
| `header.tsx` | `.every(...)` → `.some(...)` | Whether a nav link should be shown |
| `payment.tsx` | `length > 1` → `length >= 1` | Same edge problem as the Deacon example |

Not every survivor matters, though. Many just change a starting value that gets replaced right away, like `useState('')` → `useState("Stryker was here!")`, or change a CSS class. A 100% score isn't a realistic goal for UI code. The value is in picking out the survivors that are real bugs.

## Acting on the results

I made two changes to `tests/pizza.spec.ts`:

1. Order totals are now checked with an exact match (`getByRole('cell', { name: '0.008 ₿', exact: true })`) instead of `toContainText`.
2. A new test makes the order request fail and checks that the error message is shown.

All 53 tests pass, and line coverage barely changed (98.6% → 98.5%). The stricter assertions don't change coverage at all, because coverage can't tell a strong assertion from a weak one.

# Final Takeaways

Coverage tells me a line was run. Mutation testing tells me whether my tests checked what that line did. My 98.6% coverage looked almost perfect, but the 79% mutation score showed that about 1 in 5 small bugs would still get through.

The most useful fixes came from making my existing assertions stricter, not from writing more tests. Changing one `toContainText` to an exact match closed a gap that no amount of extra coverage would have found.

The downside is speed. My test suite takes about 9 seconds, but running it 763 times took over an hour. I'd like to keep using Stryker, but I would run it only on the files I change (`--mutate`) or with `--incremental`, and save full runs for once in a while.

# References

1. Stryker Mutator documentation: https://stryker-mutator.io/docs/
2. Goran Petrović and Marko Ivanković, *State of Mutation Testing at Google* (ICSE-SEIP 2018): https://research.google/pubs/state-of-mutation-testing-at-google/
3. Playwright, *Assertions*: https://playwright.dev/docs/test-assertions
4. Playwright, *page.addInitScript*: https://playwright.dev/docs/api/class-page#page-add-init-script
