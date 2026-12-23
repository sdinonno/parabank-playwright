# parabank-playwright

[![Playwright Tests](https://github.com/sdinonno/parabank-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/sdinonno/parabank-playwright/actions/workflows/playwright.yml)

UI test automation with **Playwright** and **TypeScript** for [ParaBank](https://parabank.parasoft.com/parabank/index.htm), a demo online banking site.

## What it covers

| Feature | Scenarios |
|---|---|
| Registration | New customer, required fields, password confirmation mismatch |
| Login | Valid credentials, unknown user, empty credentials |
| Forgot login info | Navigation, recovering credentials, unknown customer |

Tests run on Chromium, Firefox and WebKit. Each test creates its own customer with a unique username, so they are independent and can run in parallel.

## Project structure

```
pages/            Page Object Model
tests/*.spec.ts   Test cases written as steps
tests/support/    Test data builders
```

## Getting started

Requires Node.js 20 or higher.

```bash
git clone https://github.com/sdinonno/parabank-playwright.git
cd parabank-playwright
npm ci
npx playwright install --with-deps
```

## Running the tests

```bash
npm test                  # all browsers
npm run test:chromium     # a single browser
npm run test:headed       # watch the browser
npm run typecheck         # TypeScript check
npm run report            # open the HTML report
```

## Configuration

`BASE_URL` defaults to `https://parabank.parasoft.com/parabank/`. Set the variable to target another ParaBank instance.

> ParaBank is a shared public demo, so it can be slow or reset its data. CI retries failed tests twice.
