# Playwright + Cucumber Automation Framework

This repository provides a robust, scalable end-to-end (E2E) automation framework using [Playwright](https://playwright.dev/), [Cucumber.js](https://github.com/cucumber/cucumber-js), and the Page Object Model (POM) design pattern. It is designed for modern web application testing, with advanced reporting and CI/CD integration.

---

## Features

- **Playwright** for fast, reliable browser automation
- **Cucumber.js** for BDD-style feature files and step definitions
- **Page Object Model (POM)** for maintainable, reusable test code
- **Automated authentication** with session management
- **Rich HTML and JSON reporting** with screenshots on failure
- **CI/CD ready**: GitHub Actions workflow and email integration

---

## Folder Structure

```
├── features/
│   ├── *.feature                # Gherkin feature files (BDD scenarios)
│   ├── step_definitions/        # Step definitions (glue code)
│   └── support/                 # Hooks, world, and Cucumber setup
├── pages/                       # Page Object Model classes
├── tests/
│   ├── utils/                   # Test utilities (auth, calendar, etc.)
│   └── ...                      # (Legacy Playwright specs for reference)
├── reports/                     # Cucumber HTML/JSON reports & screenshots
├── playwright.config.js         # Playwright configuration
├── cucumber.js                  # Cucumber configuration
├── generate-cucumber-report.js  # Report generation script
├── package.json                 # Project dependencies & scripts
└── .env                         # (Not committed) Environment variables
```

---

## Getting Started

### 1. Clone & Install

```sh
git clone <repo-url>
cd Playwright_Automation
npm install
```

### 2. Configure Environment

- Copy `.env.example` to `.env` and set required secrets (e.g., `PASSWORD` for authentication).
- Ensure Playwright browsers are installed:
	```sh
	npx playwright install
	```

### 3. Run Tests

**BDD (Cucumber) Tests:**

```sh
npm test
# or
npm run test-only
```

**Generate HTML Report:**

```sh
npm run report
# Output: reports/cucumber-report-<timestamp>.html
```

---

## Architecture & Best Practices

### Page Object Model (POM)
- All UI interactions are encapsulated in `pages/` classes (e.g., `HindsightingPage.js` extends `BasePage.js`).
- Step definitions call page methods—no raw selectors in steps.

### Step Definitions & Hooks
- Step definitions in `features/step_definitions/steps.js` map Gherkin steps to Playwright actions.
- Hooks in `features/support/hooks.js` handle browser/session setup, authentication, and screenshots on failure.

### Utilities
- `tests/utils/authHelper.js`: Handles authentication and session state.
- `tests/utils/calendarHelper.js`: Selects fiscal week ranges in custom calendars.

### Reporting
- Cucumber JSON and HTML reports with embedded screenshots are generated in `reports/`.
- See `generate-cucumber-report.js` for customization.

---

## Continuous Integration (CI) & Email Reporting

- GitHub Actions workflow (see `.github/workflows/test.yml`) runs tests on push/PR.
- Reports are generated and can be emailed to recipients (see `playwright_CI_Email_Integration.md`).
- Email credentials are managed via GitHub Secrets.

---

## Adding/Converting Tests

- Write new scenarios in Gherkin (`.feature` files in `features/`).
- Implement step definitions in `features/step_definitions/`.
- Add or extend page objects in `pages/`.
- Utilities and helpers go in `tests/utils/`.
- Legacy Playwright specs (e.g., `test1.spec.js`) can be referenced for migration.

---

## Troubleshooting & FAQ

- **Authentication issues?** Ensure `.env` is set and session file is valid.
- **Screenshots not appearing in reports?** Check `reports/screenshots/` and Cucumber hooks.
- **Timeouts?** Adjust timeouts in `playwright.config.js` or hooks.
- **Environment variables?** Use `.env` for secrets, never commit sensitive data.

---

## Credits

- Built with [Playwright](https://playwright.dev/), [Cucumber.js](https://github.com/cucumber/cucumber-js), and [cucumber-html-reporter](https://github.com/gkushang/cucumber-html-reporter).

---

## License

ISC