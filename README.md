# Playwright + Cucumber Automation Framework

## Executive Summary

This repository provides a robust, scalable, and maintainable end-to-end (E2E) automation framework for web applications, built on [Playwright](https://playwright.dev/), [Cucumber.js](https://github.com/cucumber/cucumber-js), and the Page Object Model (POM) design pattern. The framework targets S5 Stratos modules (Torrid, Boden) and supports BDD-style test authoring, multi-environment execution, persistent authentication sessions, and rich HTML reporting.

---

## Technology Stack

| Package | Version |
|---|---|
| `@playwright/test` | ^1.58.2 |
| `@cucumber/cucumber` | ^12.7.0 |
| `cucumber-html-reporter` | ^7.2.0 |
| `dotenv` | ^17.3.1 |

**Language:** JavaScript (Node.js, CommonJS)

---

## Features & Capabilities

- **BDD with Cucumber.js** — Gherkin feature files and parameterised, reusable step definitions
- **Page Object Model (POM)** — three-layer class hierarchy (`BasePage → ScopePage → ModulePage`) for maintainable selectors and actions
- **Multi-environment support** — switch between Torrid QA and Boden QA via scenario tags; no code changes needed
- **Persistent auth sessions** — 8-hour session caching with automatic re-authentication; password stored as Base64 in `.env`
- **Lifecycle hooks:**
  - `Before` — resolves environment tag, launches browser, authenticates
  - `AfterStep` — captures a full-page screenshot on step failure
  - `After` — captures a final screenshot of every scenario; closes browser
- **Timestamped HTML reports** — Bootstrap-themed Cucumber HTML reports with embedded screenshots, saved per run
- **CI/CD ready** — retries, `forbidOnly`, and single-worker mode are configured for `CI=true` environments

---

## Folder Structure

```
├── config/
│   └── environments.js          # Environment map (tag → baseUrl)
├── features/
│   ├── *.feature                # Gherkin feature files (BDD scenarios)
│   ├── step_definitions/        # Step definitions (glue code)
│   └── support/
│       ├── world.js             # CustomWorld — browser launch & auth per scenario
│       └── hooks.js             # Before / AfterStep / After lifecycle hooks
├── pages/
│   ├── BasePage.js              # Generic Playwright utilities
│   ├── ScopePage.js             # Shared scope form interactions
│   └── StyleReviewPage.js       # Style Review module locators & actions
├── tests/
│   ├── utils/
│   │   ├── authHelper.js        # Session management & login flow
│   │   └── calendarHelper.js    # Fiscal week date-picker helper
│   └── test1.spec.js            # (Legacy Playwright spec — reference only)
├── reports/                     # Timestamped HTML & JSON reports (gitignored)
├── playwright.config.js         # Playwright project configuration
├── cucumber.js                  # Cucumber profiles (default / local)
├── generate-cucumber-report.js  # HTML report generator
├── package.json
└── .env                         # (Not committed) Runtime environment variables
```

---

## Getting Started

### 1. Clone & Install

```sh
git clone <repo-url>
cd Playwright_Automation
npm install
npx playwright install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and fill in the values:

```
BASE_URL=https://qa.torrid.oci.s5stratos.com/
EMAIL=your.email@s5stratos.com
PASSWORD=<base64-encoded password>
```

> **Password encoding:** The framework decodes `PASSWORD` from Base64 at runtime.
> Encode your password before storing it:
> ```sh
> node -e "console.log(Buffer.from('yourpassword').toString('base64'))"
> ```

### 3. Run Tests

```sh
# Run all tests and generate an HTML report
npm test

# Run tests without generating a report
npm run test-only

# Run with the local profile (filters scenarios by @trd-qa or @bdn-qa environment tag)
npm run test:local

# Run a specific feature file
npx cucumber-js features/style_review.feature

# Run by tag
npx cucumber-js --tags "@smoke" features/style_review.feature
npx cucumber-js --tags "@data-refresh" features/style_review.feature

# Generate an HTML report from the last JSON output
npm run report
```

---

## Multi-Environment Support

Supported environments are declared in `config/environments.js`:

| Tag | Base URL |
|---|---|
| `@trd-qa` | `https://qa.torrid.oci.s5stratos.com/` |
| `@bdn-qa` | `https://qa.boden.oci.s5stratos.com/` |

Tag a scenario with `@trd-qa` or `@bdn-qa` and the `Before` hook will set `BASE_URL` automatically before the browser launches. Running `npm run test:local` (the `local` Cucumber profile) restricts execution to scenarios that carry one of these environment tags.

---

## Cucumber Profiles

`cucumber.js` defines two profiles:

| Profile | Command | Behaviour |
|---|---|---|
| `default` | `npm test` / `npm run test-only` | Runs all feature files |
| `local` | `npm run test:local` | Runs only scenarios tagged `@trd-qa` or `@bdn-qa` |

---

## Test Coverage

### Feature: Hindsighting Access (`hindsighting_access.feature`)

| Scenario | Tags |
|---|---|
| User accesses Hindsighting and selects fiscal week | _(none)_ |

### Feature: Style Review (`style_review.feature`)

| Scenario | Tags |
|---|---|
| Collection View threshold warning (Outline × 2 products) | `@smoke @style-review @collection-view` |
| Data Refresh per view — Group By (Outline × 4 views) | `@style-review @data-refresh` |
| Flow Status Data Refresh (Outline × 2 views) | `@style-review @data-refresh` |

**Style Review views covered:** Collection View, Canvas View, Summary View, Grid View, Flow Type, Top TY vs LY

### Available Tags

| Tag | Purpose |
|---|---|
| `@smoke` | Critical happy-path scenarios |
| `@style-review` | All Style Review scenarios |
| `@collection-view` | Collection View scenarios |
| `@data-refresh` | Data refresh / Group By / Flow Status scenarios |
| `@trd-qa` | Torrid QA environment |
| `@bdn-qa` | Boden QA environment |

---

## Architecture & Best Practices

### Page Object Model (POM)

```
BasePage.js       — navigate(), waitForVisible(), waitForHidden(), getText(), isVisible(), selectDropdown()
    ↑
ScopePage.js      — openModule(), selectProduct(), selectLocation(),
                    openDatePicker(), selectFiscalWeek(), submitForm(),
                    waitForCheckIcon(), getScopeText()
    ↑
StyleReviewPage.js — navigateToStyleReview(), navigateToView(),
                     selectGroupByValue(), clickFlowStatusToggle(),
                     verifyDataRefresh(), verifyThresholdWarningVisible/NotVisible()
```

New modules (e.g. Assortment Build) should extend `ScopePage` — all scope form interactions are inherited automatically. Step definitions call page methods only — no raw selectors in steps.

### Authentication (`authHelper.js`)

- Launches a short-lived browser context purely to perform login
- Saves storage state (cookies + localStorage) to `playwright/.auth/user.json`
- Skips login if the saved session is less than 8 hours old (mtime check)
- Automatically re-authenticates when the session expires
- Password is read from `process.env.PASSWORD` and decoded from Base64

### Calendar Helper (`calendarHelper.js`)

- Accepts fiscal week strings in `YYYY-WNN` or `YYYY_WNN` format
- Navigates a two-pane DayPicker calendar by comparing visible week numbers against the target
- Handles year-boundary wrapping (e.g. W52 → W01)
- Confirms the selection with the calendar's checkmark button

### Reporting

- `npm test` runs Cucumber and then calls `generate-cucumber-report.js`
- Reports are saved to `reports/cucumber-report-<timestamp>.html` (Bootstrap theme)
- Screenshots captured by `AfterStep` and `After` hooks are embedded in the HTML
- On CI (`CI=true`), `launchReport` is disabled so the browser does not open

---

## Playwright Configuration

| Setting | Value |
|---|---|
| Test directory | `./tests` |
| Default timeout | 50 seconds |
| Browser | Chromium |
| Headless (Playwright specs) | `true` |
| Headless (Cucumber via world.js) | `false` (maximised window) |
| Screenshot | On (all runs) |
| Video | Retain on failure |
| Trace | On (all runs) |
| Retries | 2 on CI, 0 locally |
| Workers | 1 on CI, auto locally |

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `Missing required env vars` error | Ensure `.env` exists and all three variables are set |
| Auth fails / login loop | Check that `PASSWORD` is Base64-encoded; delete `playwright/.auth/user.json` to force a fresh login |
| Screenshots not embedded in report | Verify `AfterStep`/`After` hooks are running; check `reports/screenshots/` |
| Step timeouts | Increase `setDefaultTimeout` in `hooks.js` or the per-step `{ timeout }` option |
| Undefined step error | Run `npx cucumber-js --dry-run` to catch missing step definitions |

---

## CI/CD Integration

The framework is designed for GitHub Actions:

- Set `BASE_URL`, `EMAIL`, and `PASSWORD` (Base64-encoded) as GitHub Secrets
- `CI=true` is set automatically by GitHub Actions runners, enabling retries and disabling report auto-open
- HTML reports can be uploaded as workflow artifacts or emailed to stakeholders post-run

---

## Future Enhancements

- Complete CI/CD pipeline with GitHub Actions workflow file
- Automated stakeholder report delivery
- Expand coverage to additional S5 Stratos modules (Assortment Build, Top Down)
- Multi-browser testing (Firefox, WebKit/Safari, Edge)
- Visual regression testing
- Parallel scenario execution
