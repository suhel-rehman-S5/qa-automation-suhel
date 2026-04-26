# Playwright + Cucumber Automation Framework

## Executive Summary

This repository provides a robust, scalable, and maintainable end-to-end (E2E) automation framework for web applications, built on [Playwright](https://playwright.dev/), [Cucumber.js](https://github.com/cucumber/cucumber-js), and the Page Object Model (POM) design pattern. The framework is designed to support rapid expansion across all S5 Stratos modules and can be adapted for any modern web application. It enables clear communication between technical and non-technical stakeholders through BDD, and supports advanced reporting and CI/CD integration.

---


---

## Technology Stack

- **Framework:** Playwright v1.58.2
- **BDD:** Cucumber.js v12.7.0
- **Language:** JavaScript (Node.js)
- **Reporting:** cucumber-html-reporter v7.2.0
- **Environment Management:** dotenv v17.3.1

---

## Features & Capabilities

- **Playwright** for fast, reliable browser automation
- **Cucumber.js** for BDD-style feature files and step definitions
- **Page Object Model (POM)** for maintainable, reusable test code
- **Automated authentication** with persistent session state
- **Comprehensive logging:**
	- Step-level screenshots on failure (AfterStep hook)
	- Final screenshot at the end of every scenario (After hook) for last UI state visibility
	- Video recording on failure
	- Playwright trace files for step-by-step debugging
- **Rich HTML and JSON reporting** with embedded screenshots
- **Environment variable management** via `.env` (never commit secrets)
- **CI/CD ready:** Designed for seamless integration with GitHub Actions and other CI tools
- **Extensible:** Easily add new modules, browsers, and features

---


---

## Folder Structure

```
├── features/
│   ├── *.feature                # Gherkin feature files (BDD scenarios)
│   ├── step_definitions/        # Step definitions (glue code)
│   └── support/
│       ├── world.js             # CustomWorld class — browser/session setup
│       └── hooks.js             # Before/AfterStep/After lifecycle hooks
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

Copy `.env.example` to `.env` and fill in the required variables:

```
BASE_URL=https://qa.torrid.oci.s5stratos.com/
EMAIL=your.email@s5stratos.com
PASSWORD=your_password_here
```

Install Playwright browsers:

```sh
npx playwright install
```

### 3. Run Tests

```sh
# Run all tests
npm test

# Run a specific feature
npx cucumber-js features/style_review.feature

# Run by tag
npx cucumber-js --tags "@data-refresh" features/style_review.feature

# Generate HTML report only
npm run report
```

---

## Playwright Configuration (Default)

| Setting            | Value/Configuration                |
|--------------------|------------------------------------|
| Test Directory     | `./tests`                          |
| Test Timeout       | 50 seconds                         |
| Parallel Execution | Controlled by Cucumber runner      |
| Browser            | Chromium (headless: true)          |
| Screenshot         | On failure                         |
| Video Recording    | Retain on failure                  |
| Trace              | On all runs                        |

All configuration can be customized per project/module as needed.

---

---


## Architecture & Best Practices

### Page Object Model (POM)

All page objects follow a three-layer inheritance chain:

```
BasePage.js       — generic Playwright utilities (waitForVisible, getText, etc.)
    ↑
ScopePage.js      — shared scope interactions used across all modules:
                    openModule(), selectProduct(), selectLocation(),
                    openDatePicker(), selectFiscalWeek(), submitForm(),
                    waitForCheckIcon(), getScopeText()
    ↑
<ModulePage>.js   — module-specific locators and interactions
                    e.g. StyleReviewPage.js
```

When adding a new module (e.g. Assortment Build), extend `ScopePage` — all scope form interactions are inherited automatically.

Step definitions call page methods only — no raw selectors in steps.

### BDD Step Design

Steps are written to be dynamic and reusable:

```gherkin
When I open the "Bottom Up" module          # parameterized — also accepts "Top Down"
And I select "Back Type" from the Group By dropdown
And I click the "New" Flow Status Toggle
```

### Behavior-Driven Development (BDD)
- Feature files in `features/` use Gherkin syntax for readable scenarios.
- Step definitions in `features/step_definitions/` map Gherkin steps to Playwright actions.
- `features/support/world.js` defines `CustomWorld` — handles browser launch, authentication, and context setup per scenario.
- `features/support/hooks.js` handles lifecycle events: `Before` (init), `AfterStep` (screenshot on failed step), `After` (final screenshot always + browser close).

### Utilities & Helpers
- `tests/utils/authHelper.js`: Handles authentication, session persistence, and 8-hour session expiry — re-authenticates automatically when session is stale
- `tests/utils/calendarHelper.js`: Advanced date picker and fiscal week selection
- Add new helpers as needed for additional modules/features

### Reporting
- Cucumber JSON and HTML reports with embedded screenshots are generated in `reports/`.
- See `generate-cucumber-report.js` for customization.

---

## Continuous Integration (CI)

CI/CD integration is in progress. The framework is designed for GitHub Actions. Reports can be generated and emailed to stakeholders. Secrets are managed via GitHub Secrets — never commit `.env`.

---

## Troubleshooting

- **Auth issues** — ensure `.env` is set and session file is valid
- **Screenshots missing** — check `reports/screenshots/` and Cucumber hooks
- **Timeouts** — adjust in `playwright.config.js` or step-level `{ timeout }` options
- **Undefined steps** — run `npx cucumber-js --dry-run` to catch missing step definitions early

---

## Project Dependencies

- @cucumber/cucumber v12.7.0
- @playwright/test v1.58.2
- cucumber-html-reporter v7.2.0
- dotenv v17.3.1

---

## Future Enhancements

- Complete CI/CD pipeline integration (GitHub Actions)
- Automate stakeholder reporting
- Expand test coverage to additional S5 Stratos modules
- Implement multi-browser testing (Firefox, Safari, Edge)
- Add visual regression testing

---

## Conclusion

This Playwright-based automation framework is designed for rapid expansion, maintainability, and high-quality testing across all S5 Stratos modules and beyond. By following the patterns and structure outlined here, teams can quickly add new features, ensure robust test coverage, and maintain clear communication between technical and non-technical stakeholders.