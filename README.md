# playwright_agents

## Overview

This project is an end-to-end testing framework for the Zepto web application using Playwright, Cucumber (BDD), and TypeScript. It supports both classic Playwright test syntax and BDD-style feature files with step definitions and page objects.

## Prerequisites

- Node.js v18 or higher (recommended v20+)
- npm v9 or higher
- Chromium browser (Playwright will auto-install if missing)

## Setup

1. Clone the repository:
	```sh
	git clone <repo-url>
	cd playwright_agents
	```
2. Install dependencies:
	```sh
	npm install
	```
3. (Optional) Install Playwright browsers:
	```sh
	npx playwright install
	```

## Project Structure

- `pages/` - Page Object Model classes (e.g., ZeptoHomePage)
- `tests/` - Classic Playwright test files
- `features/` - Cucumber BDD feature files and step definitions
- `features/support/` - Cucumber hooks, world, and timeout config
- `specs/` - Test plans and documentation

## How to Run Tests

### Playwright (Classic)

Run all Playwright tests:
```sh
npx playwright test
```

Run a specific test file:
```sh
npx playwright test tests/cart-operations.spec.ts --headed --project=chromium
```

### Cucumber (BDD)

Run all BDD feature tests:
```sh
npx cucumber-js
```

## Notes

- The framework uses a Page Object Model for maintainability.
- BDD tests are in `features/cart-operations.feature` and step definitions in `features/step_definitions/`.
- Timeout and browser launch settings are configured for reliability with Playwright and Cucumber.

## Troubleshooting

- If you see browser or timeout errors, ensure all dependencies are installed and your Node/npm versions are up to date.
- For Playwright browser issues, run `npx playwright install`.

## License

MIT