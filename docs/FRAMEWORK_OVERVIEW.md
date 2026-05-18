# Playwright Automation Framework — Complete Overview

## Table of Contents

1. [Project Summary](#1-project-summary)
2. [Technology Stack](#2-technology-stack)
3. [Directory Structure](#3-directory-structure)
4. [Architecture & Design Patterns](#4-architecture--design-patterns)
5. [Configuration](#5-configuration)
6. [Authentication Flow](#6-authentication-flow)
7. [Feature Files (BDD Scenarios)](#7-feature-files-bdd-scenarios)
8. [Step Definitions](#8-step-definitions)
9. [Page Object Model](#9-page-object-model)
10. [Hooks & World](#10-hooks--world)
11. [Utilities & Helpers](#11-utilities--helpers)
12. [Reporting](#12-reporting)
13. [CI/CD Pipeline](#13-cicd-pipeline)
14. [Environment Variables](#14-environment-variables)
15. [Running Tests](#15-running-tests)
16. [Known Limitations & Roadmap](#16-known-limitations--roadmap)

---

## 1. Project Summary

| Field | Value |
|-------|-------|
| **Project** | Playwright_Automation |
| **Version** | 1.0.0 |
| **Purpose** | E2E test automation for S5 Stratos QA environments (Torrid & Boden) |
| **Architecture** | BDD (Behavior-Driven Development) + Page Object Model (POM) |
| **App Under Test** | Retail planning & merchandising application (Hindsighting, Style Review modules) |

---

## 2. Technology Stack

| Layer | Tool | Version |
|-------|------|---------|
| Browser automation | Playwright | v1.58.2 |
| BDD framework | Cucumber.js | v12.7.0 |
| Language | JavaScript (Node.js) | Node 24.x |
| Reporting | cucumber-html-reporter | v7.2.0 |
| Env management | dotenv | v17.3.1 |
| CI/CD | GitHub Actions | — |
| Secret management (CI) | GCP Secret Manager | — |

---

## 3. Directory Structure

```
Playwright_Automation/
│
├── .auth/
│   ├── .gitkeep                        # Keeps directory in git; loggedIn.json is gitignored
│   └── loggedIn.json                   # (GENERATED) Saved browser session after auth injection
│
├── .github/
│   └── workflows/
│       └── playwright-cucumber-ci.yml  # GitHub Actions CI workflow
│
├── config/
│   ├── default.json                    # Default config values (null placeholders)
│   ├── custom-environment-variables.json  # Maps process.env keys to config keys
│   └── environments.js                 # Environment → base URL mapping
│
├── docs/
│   ├── FRAMEWORK_OVERVIEW.md           # This document
│   ├── auth-setup.md                   # Deep-dive: authentication flow
│   ├── E2E_AUTH_BLUEPRINT.md           # Reference blueprint for other projects
│   ├── test-coverage.md                # Test case coverage matrix
│   └── enhancement_codex.md            # Improvement recommendations & roadmap
│
├── features/
│   ├── hindsighting_access.feature     # Hindsighting module scenarios
│   ├── style_review.feature            # Style Review module scenarios
│   │
│   ├── step_definitions/
│   │   ├── steps.js                    # Scope form / Hindsighting steps
│   │   └── style_review.steps.js       # Style Review steps
│   │
│   └── support/
│       ├── world.js                    # CustomWorld — per-scenario browser setup
│       └── hooks.js                    # BeforeAll / Before / AfterStep / After hooks
│
├── pages/
│   ├── BasePage.js                     # Base class with shared browser utilities
│   ├── ScopePage.js                    # Shared scope form (product, location, date picker)
│   └── StyleReviewPage.js              # Style Review module page object
│
├── reports/
│   ├── cucumber-report.json            # (GENERATED) Raw Cucumber JSON report
│   ├── cucumber-report-*.html          # (GENERATED) Timestamped HTML reports
│   └── screenshots/                    # (GENERATED) Per-step failure screenshots
│
├── tests/
│   ├── test1.spec.js                   # Legacy Playwright spec (reference only)
│   └── utils/
│       ├── globalSetup.js              # Runs once before all tests — acquires token
│       ├── authHelper.js               # Token injection & session persistence
│       ├── calendarHelper.js           # Fiscal week calendar navigation helper
│       └── getSecretsFromUrl.js        # CI-only: fetches credentials from GCP
│
├── .env                                # (GITIGNORED) Local environment variables
├── .env.example                        # Template for .env setup
├── cucumber.js                         # Cucumber runtime configuration
├── playwright.config.js                # Playwright runner configuration
├── package.json                        # Dependencies and npm scripts
└── generate-cucumber-report.js         # Script: JSON → HTML report
```

---

## 4. Architecture & Design Patterns

### 4.1 BDD with Cucumber.js

Tests are written in Gherkin syntax (`.feature` files) and executed by Cucumber.js. This keeps business-readable test scenarios decoupled from implementation details.

```
Feature File (Gherkin)
        ↓
Step Definitions (JS)
        ↓
Page Object Classes
        ↓
Playwright Browser API
```

### 4.2 Page Object Model (POM)

All UI interactions are encapsulated in classes under `pages/`. No raw Playwright selectors appear in step definitions — only method calls on page objects. This means a selector change requires editing one file, not every test.

```
BasePage (shared utilities)
    └── ScopePage (scope form interactions)
            └── StyleReviewPage (Style Review-specific interactions)
```

### 4.3 CustomWorld (Cucumber World)

Cucumber's `World` object is extended to hold the browser, context, page, and instantiated page objects. This allows all step definitions to share a single browser session per scenario without global variables.

### 4.4 Authentication Strategy (Token Injection)

Rather than automating a UI login form, the framework injects a pre-obtained M2M (machine-to-machine) bearer token directly into the app via a URL parameter:

```
BASE_URL?injectAccessToken={token}&injectAccessTokenExpire={expiry}
```

The app reads these URL params and stores the token in `localStorage`. The resulting browser state (cookies + localStorage) is saved to `.auth/loggedIn.json` and reused across all scenarios in a test run.

This approach:
- Does not depend on login UI elements (never breaks due to login page changes)
- Is fast (single `page.goto()` vs. full login flow)
- Supports CI environments where credentials come from GCP Secret Manager

---

## 5. Configuration

### 5.1 `playwright.config.js`

```js
{
  testDir: './tests',
  timeout: 50000,
  use: {
    baseURL: process.env.BASE_URL,
    storageState: '.auth/loggedIn.json',
    headless: true (CI) / false (local),
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'on'
  },
  projects: [{ name: 'chromium' }]
}
```

### 5.2 `cucumber.js`

```js
{
  default: {
    require: ['features/support/world.js', 'features/support/hooks.js', 'features/step_definitions/**/*.js'],
    paths: ['features/**/*.feature'],
    format: ['progress', 'json:reports/cucumber-report.json'],
    timeout: 50000
  },
  local: {
    tags: '@trd-qa or @bdn-qa'
  }
}
```

### 5.3 `config/environments.js`

```js
{
  'trd-qa': { baseUrl: 'https://qa.torrid.oci.s5stratos.com/' },
  'bdn-qa': { baseUrl: 'https://qa.boden.oci.s5stratos.com/' }
}
```

### 5.4 `package.json` Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `npm test` | `npm run test-only && npm run report` | Full run + report |
| `npm run test-only` | `cucumber-js` | Cucumber run only |
| `npm run test:local` | `cucumber-js --profile local` | Run with environment tags |
| `npm run report` | `node generate-cucumber-report.js` | Generate HTML from JSON |

---

## 6. Authentication Flow

### Local Development

```
npm test
  └── BeforeAll hook
        └── globalSetup()
              ├── Wipes .auth/loggedIn.json
              └── Reads ACCESS_TOKEN from .env
                    └── performAuthentication()
                          ├── Launches headless browser
                          ├── goto BASE_URL?injectAccessToken=...&injectAccessTokenExpire=...
                          └── Saves browser state → .auth/loggedIn.json
```

### CI (GCP Auto-Discovery)

When `ACCESS_TOKEN` is absent in the environment:

```
globalSetup()
  └── getSecretsFromUrl()
        ├── Lists GCP Load Balancers (UrlMapsClient)
        ├── Walks LB → Backend → Instance Group → VM
        ├── Reads VM metadata: domain_asst, data_layer, client
        ├── Constructs secret name: {data_layer}-{client}-fa
        ├── Fetches JSON secret from GCP Secret Manager:
        │     { client_entity_id, client_entity_secret, api_entity_id, host }
        └── POSTs to FusionAuth /oauth2/token (client_credentials grant)
              └── Returns access_token → used in performAuthentication()
```

**CI Prerequisites:**
- `GCP_PROJECT` env var
- GCP service account with `roles/secretmanager.secretAccessor` + `roles/compute.viewer`
- VM instances with metadata keys: `domain_asst`, `data_layer`, `client`

---

## 7. Feature Files (BDD Scenarios)

### 7.1 `features/hindsighting_access.feature`

Tests module navigation, scope form interaction (product, location, fiscal week picker), and form submission.

**Tags:** `@trd-qa`

**Scenarios:**
- User opens Bottom Up module, selects product/location, selects fiscal week range (2024-W26 to 2024-W30), submits form, and verifies check icon + scope text in navbar.

### 7.2 `features/style_review.feature`

Tests Style Review module across multiple views and UI interaction types.

**Tags:** `@trd-qa`, `@smoke`, `@style-review`, `@data-refresh`, `@collection-view`, `@wip`

**Scenarios:**

| Test ID | Scenario | View | Type |
|---------|----------|------|------|
| 1.3.1 | Threshold warning (visible/not visible) | Collection | Scenario Outline |
| 1.3.3 | Data refresh via Group By dropdown | Collection | Scenario |
| 1.3.5 | Data refresh via Group By dropdown | Canvas | Scenario |
| 1.3.8 | Data refresh via Group By dropdown | Summary | Scenario |
| 1.3.11 | Data refresh via Group By dropdown | Grid | Scenario |
| 1.3.14 | Flow Status toggle data refresh | Flow Type | Scenario (WIP) |
| 1.3.17 | Flow Status toggle data refresh | Top TY vs LY | Scenario (WIP) |

---

## 8. Step Definitions

### 8.1 `features/step_definitions/steps.js` — Scope Form

| Gherkin Step | Page Object Method |
|---|---|
| `When I open the {string} module` | `scopePage.openModule(name)` |
| `When I select {string} as Product` | `scopePage.selectProduct(product)` |
| `When I select {string} as Location` | `scopePage.selectLocation(location)` |
| `When I open the Hindsighting period date picker` | `scopePage.openDatePicker()` |
| `When I select fiscal week {string} to {string}` | `scopePage.selectFiscalWeek(start, end)` |
| `When I submit the form` | `scopePage.submitForm()` |
| `Then I should see the check icon` | `scopePage.waitForCheckIcon()` |
| `Then I should see the scope text in the navbar` | `scopePage.getScopeText()` + assertion |

### 8.2 `features/step_definitions/style_review.steps.js` — Style Review

| Gherkin Step | Page Object Method |
|---|---|
| `When I navigate to Style Review` | `styleReviewPage.navigateToStyleReview()` |
| `When I navigate to Collection View` | `styleReviewPage.navigateToCollectionView()` |
| `When I navigate to {string} in Style Review` | `styleReviewPage.navigateToView(viewName)` |
| `When I select {string} from the Group By dropdown` | `styleReviewPage.selectGroupByValue(value)` |
| `When I click the {string} Flow Status Toggle` | `styleReviewPage.clickFlowStatusToggle(name)` |
| `Then the data should refresh with a spinner and check icon` | `styleReviewPage.verifyDataRefresh()` |
| `Then the data threshold warning should be {string}` | `styleReviewPage.verifyThresholdWarning*(state)` |

---

## 9. Page Object Model

### 9.1 `pages/BasePage.js`

Base class all page objects extend. Wraps Playwright APIs with consistent timeouts and patterns.

**Constructor:** `new BasePage(page)` — takes a Playwright `Page` object.

| Method | Description |
|--------|-------------|
| `navigate(url)` | `page.goto(url)` |
| `waitForVisible(locator, timeout=30000)` | Waits until element is visible |
| `waitForHidden(locator, timeout=30000)` | Waits until element is hidden/removed |
| `getText(locator)` | Returns trimmed `textContent` |
| `isVisible(locator)` | Returns boolean visibility |
| `selectDropdown(inputLocator, optionName)` | Fills input, clicks matching option by text |

### 9.2 `pages/ScopePage.js` — extends BasePage

Handles all scope form interactions shared across modules.

**Key Locators:**

| Property | Selector | Purpose |
|----------|----------|---------|
| `productInput` | `.productInput` | Product dropdown text input |
| `locationInput` | `.locationInput` | Location dropdown text input |
| `datePicker` | `.datePicker` | Fiscal week calendar container |
| `datePickerInput` | `.datePickerInput` | Date picker trigger input |
| `confirmButton` | `button:nth-of-type(4)` | Submit form button |
| `moduleNavLink(id)` | `[data-id="${id}"]` | Module sidebar nav item |
| `checkIcon` | `.checkIcon` | Post-submission success indicator |
| `navbarScopeText` | `.navbarScopeText` | Scope summary in top navbar |

**Methods:**

| Method | Behaviour |
|--------|-----------|
| `openModule(moduleName)` | Resolves module name → data-id, clicks nav link |
| `selectProduct(product)` | `selectDropdown(productInput, product)` |
| `selectLocation(location)` | `selectDropdown(locationInput, location)` |
| `openDatePicker()` | Clicks date picker input to open calendar |
| `selectFiscalWeek(start, end)` | Delegates to `calendarHelper.selectFiscalWeek()` |
| `submitForm()` | Clicks confirm button |
| `waitForCheckIcon()` | Asserts check icon is visible |
| `getScopeText()` | Returns navbar scope text string |

### 9.3 `pages/StyleReviewPage.js` — extends ScopePage

Style Review module-specific interactions.

**Key Locators:**

| Property | Selector | Purpose |
|----------|----------|---------|
| `styleReviewLink` | `text=STYLE REVIEW` | Top nav link |
| `collectionViewLink` | `text=Collection View` | Tab |
| `canvasViewLink` | `text=Canvas View` | Tab |
| `summaryViewLink` | `text=Summary View` | Tab |
| `gridViewLink` | `text=Grid View` | Tab |
| `flowTypeViewLink` | `text=Flow Type` | Tab |
| `topTYvsLYViewLink` | `text=Top TY vs LY` | Tab |
| `groupByDropdown` | `.groupByDropdown` | Group By selector |
| `flowStatusToggle(name)` | `label:has-text("${name}") input` | Flow Status checkbox |
| `spinner` | `.spinner` | Loading indicator |
| `thresholdWarning` | `text=Data set is too large` | Threshold warning |

**Methods:**

| Method | Behaviour |
|--------|-----------|
| `navigateToStyleReview()` | Clicks Style Review top-nav link |
| `navigateToCollectionView()` | Clicks Collection View tab |
| `navigateToView(viewName)` | Parameterised tab navigation |
| `selectGroupByValue(value)` | Clicks Group By dropdown, selects option by text |
| `clickFlowStatusToggle(name)` | Clicks Flow Status toggle checkbox by label |
| `verifyDataRefresh()` | Asserts spinner visible, waits for it to disappear, asserts check icon |
| `verifyThresholdWarningVisible()` | Asserts threshold warning text is visible |
| `verifyThresholdWarningNotVisible()` | Asserts threshold warning text is hidden |

---

## 10. Hooks & World

### 10.1 `features/support/world.js` — CustomWorld

Extends Cucumber's `World` to provide a scoped browser session per scenario.

**Properties attached to `this` (world):**

| Property | Type | Description |
|----------|------|-------------|
| `browser` | `Browser` | Chromium instance (non-headless by default) |
| `context` | `BrowserContext` | Context loaded with `.auth/loggedIn.json` storage state |
| `page` | `Page` | Active Playwright page |
| `scopePage` | `ScopePage` | Cached page object instance |
| `styleReviewPage` | `StyleReviewPage` | Cached page object instance |

**Lifecycle:**
- `init()` — Called from `Before` hook. Launches browser → creates context with stored auth → opens page.
- `close()` — Called from `After` hook. Closes page, context, and browser.

### 10.2 `features/support/hooks.js` — Lifecycle Hooks

| Hook | Timing | Actions |
|------|--------|---------|
| `BeforeAll` | Once, before any scenario | Calls `globalSetup()` — acquires token, wipes old session file |
| `Before` | Before each scenario | Reads environment tag (`@trd-qa`, `@bdn-qa`) → sets `BASE_URL`, calls `world.init()` |
| `AfterStep` | After each step | Captures full-page screenshot on step failure |
| `After` | After each scenario | Captures final full-page screenshot (always), calls `world.close()` |

**Default Cucumber timeout:** 50,000ms (50 seconds)

---

## 11. Utilities & Helpers

### 11.1 `tests/utils/authHelper.js`

**Exports:**
- `authFile` — Path to `.auth/loggedIn.json`
- `performAuthentication()` — Token injection function

**Flow:**
1. If `.auth/loggedIn.json` already exists → skip (reuse session)
2. Launch headless Chromium
3. `page.goto(BASE_URL?injectAccessToken={TOKEN}&injectAccessTokenExpire={EXPIRY})`
4. App reads URL params, stores token in `localStorage`
5. `context.storageState()` saved to `.auth/loggedIn.json`

### 11.2 `tests/utils/calendarHelper.js`

**Export:** `selectFiscalWeek(scope, page, startFiscal, endFiscal)`

- Accepts fiscal strings in `"YYYY-WNN"` or `"YYYY_WNN"` format
- Navigates calendar prev/next buttons to reach the target year + week
- Supports single week selection or week range selection
- Waits 300ms between navigation clicks (calendar animation)
- Safety cap: 48 navigation clicks maximum per direction

### 11.3 `tests/utils/globalSetup.js`

**Export:** `globalSetup()`

Runs once via `BeforeAll` hook:
1. Sets `TEST_START_TIME` env var
2. Deletes `.auth/loggedIn.json` to force fresh auth each run
3. Checks `process.env.ACCESS_TOKEN`:
   - Present → uses it directly
   - Absent → calls `getSecretsFromUrl()` to auto-discover from GCP

### 11.4 `tests/utils/getSecretsFromUrl.js`

**Export:** `getSecretsFromUrl()`

CI-only GCP credential discovery:

```
Lists GCP Load Balancers
  → For each LB, walks: URL Map → Backend → Instance Group → VM
    → Reads VM metadata: domain_asst, data_layer, client
      → Matches domain_asst against BASE_URL
        → Builds secret name: {data_layer}-{client}-fa
          → Fetches JSON from GCP Secret Manager
            → POSTs client_credentials to FusionAuth /oauth2/token
              → Returns access_token
```

---

## 12. Reporting

### 12.1 Report Generation (`generate-cucumber-report.js`)

Converts the raw `reports/cucumber-report.json` into a human-readable HTML report using `cucumber-html-reporter`.

**Output:** `reports/cucumber-report-YYYY-MM-DD_HHMMSSMMM.html`

**Features:**
- Bootstrap theme
- Embedded screenshots from `reports/screenshots/`
- Metadata: browser, platform, execution timestamp
- Auto-opens in browser on local runs (disabled in CI via `launch: false` in CI env)

### 12.2 Screenshots

Screenshots are captured at two points:

| When | File location | Format |
|------|--------------|--------|
| Step fails (AfterStep hook) | `reports/screenshots/step-failure-{timestamp}.png` | Full-page PNG |
| After each scenario (After hook) | `reports/screenshots/final-{scenario}-{timestamp}.png` | Full-page PNG |

Screenshots are embedded in the HTML report automatically.

---

## 13. CI/CD Pipeline

### 13.1 `.github/workflows/playwright-cucumber-ci.yml`

**Trigger:** Manual (`workflow_dispatch`) with a `client` input:
- `torrid` → sets `BASE_URL` to `https://qa.torrid.oci.s5stratos.com/`
- `boden` → sets `BASE_URL` to `https://qa.boden.oci.s5stratos.com/`

**Workflow Steps:**

```
1. Checkout repository
2. Set up Node.js v24.x
3. npm ci                                     # Install dependencies
4. npx playwright install --with-deps         # Install Chromium + system deps
5. npm run test-only                          # Run Cucumber tests
6. npm run report                             # Generate HTML report
7. Upload artifacts: reports/                 # Always, even on failure
```

**Environment Variables in CI:**

| Variable | Set by |
|----------|--------|
| `BASE_URL` | Derived from `client` workflow input |
| `CLIENT` | Workflow input |
| `GCP_PROJECT` | Hardcoded (should be GitHub Secret) |

> **Note:** `EMAIL` and `PASSWORD` are currently hardcoded in the workflow. These should be moved to GitHub Secrets.

---

## 14. Environment Variables

### Local Development (`.env` file — gitignored)

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_URL` | Yes | App URL, e.g. `https://qa.torrid.oci.s5stratos.com/` |
| `ACCESS_TOKEN` | Yes | FusionAuth M2M bearer token |
| `ACCESS_TOKEN_EXPIRE` | Yes | Token expiry as Unix timestamp (ms) |

Copy `.env.example` to `.env` and fill in values before running locally.

### CI Environment

| Variable | Required | Source |
|----------|----------|--------|
| `BASE_URL` | Yes | Set by workflow from `client` input |
| `CLIENT` | Yes | Workflow `workflow_dispatch` input |
| `GCP_PROJECT` | Yes | Hardcoded / should be GitHub Secret |

When `ACCESS_TOKEN` is not present in CI, `getSecretsFromUrl.js` auto-discovers it from GCP infrastructure.

---

## 15. Running Tests

### Prerequisites

```bash
node -v       # v24.x required
npm -v        # v10+
```

```bash
# Install dependencies
npm ci

# Install Playwright browsers
npx playwright install chromium
```

### Local Setup

```bash
# Copy and fill environment template
cp .env.example .env
# Edit .env with BASE_URL, ACCESS_TOKEN, ACCESS_TOKEN_EXPIRE
```

### Running

```bash
# Full run: tests + HTML report
npm test

# Tests only (no report)
npm run test-only

# Run with environment tag filter
npm run test:local

# Generate report from existing JSON
npm run report
```

### Running Specific Tags

```bash
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@style-review and not @wip"
npx cucumber-js --tags "@trd-qa"
```

---

## 16. Known Limitations & Roadmap

### Current Limitations

| Priority | Issue |
|----------|-------|
| High | Positional selectors (e.g. `button:nth-of-type(4)`) are fragile — should use `data-qa` attributes |
| High | `waitForTimeout()` used in calendar helper — brittle, should use element-state waits |
| High | Auth session not validated before reuse — expired session could cause silent failures |
| High | CI workflow uses hardcoded credentials; should use GitHub Secrets |
| High | `continue-on-error: true` in CI masks test failures from build status |
| Medium | Cucumber runtime and Playwright config are not in sync (separate browser configs) |
| Medium | Assertions verify icons/spinners, not actual data values |
| Medium | No ESLint or Prettier configured |

### Tag Strategy

| Tag | Meaning |
|-----|---------|
| `@trd-qa` | Runs against Torrid QA environment |
| `@bdn-qa` | Runs against Boden QA environment |
| `@smoke` | Critical path scenarios |
| `@style-review` | Style Review module tests |
| `@data-refresh` | Tests that verify UI data refresh behaviour |
| `@collection-view` | Collection View-specific tests |
| `@wip` | Work in progress — excluded from main CI runs |

### Test Coverage Status

| Module / View | Automated | Total Cases | Coverage |
|---------------|-----------|-------------|---------|
| Hindsighting (access + scope form) | 1 | 1 | 100% |
| Style Review — Collection View | 2 | ~5 | 40% |
| Style Review — Canvas View | 1 | ~5 | 20% |
| Style Review — Summary View | 1 | ~5 | 20% |
| Style Review — Grid View | 1 | ~5 | 20% |
| Style Review — Flow Type | 1 (WIP) | ~5 | WIP |
| Style Review — Top TY vs LY | 1 (WIP) | ~5 | WIP |

### Improvement Roadmap

**Phase 1 — Stabilize**
- Replace positional and text-match selectors with `data-qa` attributes (requires app-side change)
- Remove all `waitForTimeout()` calls; replace with proper `waitForVisible`/`waitForHidden`
- Move CI secrets to GitHub Secrets
- Fix CI `continue-on-error` to let failures propagate

**Phase 2 — Maintain**
- Add ESLint + Prettier
- Implement email report delivery post-CI run
- Add tag-based scenario splitting for smoke vs. regression

**Phase 3 — Expand Coverage**
- Collection, Canvas, Summary, Grid View full-functionality scenarios
- Negative test cases (invalid inputs, boundary conditions)
- Multi-browser testing (Firefox, WebKit)

**Phase 4 — Advanced**
- Visual regression testing
- Performance budgets on page load after scope submission
- Parallel scenario execution across environments
