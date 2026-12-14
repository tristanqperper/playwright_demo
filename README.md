# Playwright TypeScript tests

This is an independent TypeScript/Playwright project alongside the existing
Karate/Maven tests. It ports all four Karate feature files:

- `comments.spec.ts` — 9 tests
- `posts.spec.ts` — 12 tests
- `todos.spec.ts` — 7 tests
- `users.spec.ts` — 3 tests, including the sensitive-value masking scenario
- `tests/ui/navigation.spec.ts` — a headless browser navigation flow using local HTML fixtures

The four API specs contain 31 tests, including each Karate scenario-outline
example as an individual Playwright test. The additional UI test demonstrates
navigation between two local pages. Java-only `TestUtilitiesTest` JUnit unit
tests are not part of the Karate feature suite.

## Prerequisites

- Node.js 22.18 or newer
- npm
- Internet access to `https://jsonplaceholder.typicode.com`

## Install and run

From this directory:

```powershell
npm install
npx playwright install chromium
npm test
```

Run the smoke scenario, the complete regression suite, a feature, or GET/POST
tests across all features:

```powershell
npm run test:smoke
npm run test:regression
npm run test:ui
npm run test:comments
npm run test:posts
npm run test:todos
npm run test:users
npm run test:get
npm run test:post
npm run typecheck
```

The Playwright HTML and Allure reports are generated in `playwright-report/`
and `allure-report/`, respectively. Generate the Allure report after running
tests with:

```powershell
npm run report:allure
```

The UI example uses Playwright's asynchronous TypeScript API. Its self-contained
pages live in `tests/ui/fixtures/`; no application server or external UI is
required.

The API base URL defaults to JSONPlaceholder. Override it with `API_BASE_URL`
when running against another compatible endpoint:

```powershell
$env:API_BASE_URL = "https://jsonplaceholder.typicode.com"
npm test
```

The POST checks preserve the Karate feature's exact `201` status assertions;
JSONPlaceholder simulates these writes rather than persisting them.
