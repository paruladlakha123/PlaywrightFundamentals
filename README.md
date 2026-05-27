# Playwright Fundamentals

This repository contains Playwright test examples and exercises used for learning Playwright with TypeScript and JavaScript.

## Prerequisites
- Node.js (>= 14)
- npm or yarn

## Install

Install dependencies:

```bash
npm install
# or
yarn install
```

## Run tests

Run all Playwright tests:

```bash
npx playwright test
```

Run a single test file:

```bash
npx playwright test tests/01_Basics/01_First_test.spec.ts
```

Run tests with a grep (by title):

```bash
npx playwright test -g "your test name"
```

Generate and open report:

```bash
npx playwright show-report
```

## Project structure

- `tests/` — example test suites and specs
- `e2e/` — demo examples
- `playwright.config.ts` / `playwright.config.js` — Playwright configuration

## Notes

This README was added and committed by an automated assistant. Update as needed.
