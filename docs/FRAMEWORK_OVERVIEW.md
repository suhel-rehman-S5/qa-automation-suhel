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
| HTTP client | axios | v1.9.0 |
| Secret management (local/CI) | OCI Vault | oci-* v2.109.0 |
| CI/CD | GitHub Actions | — |
| CI credential helper | Docker image (GCR) | assortment-e2e-cred-helper |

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
│   └── environments.js                 # Environment tag → base URL mapping
│
├── docs/
│   ├── FRAMEWORK_OVERVIEW.md           # This document
│   └── auth-setup.md                   # Deep-dive: authentication flow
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
│       └── calendarHelper.js           # Fiscal week calendar navigation helper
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

Cucumber's `World` object is extended to hold the browser, context, and page. Page object instances (`scopePage`, `styleReviewPage`) are lazy-initialised inside step definitions on first use and cached on the world object — they are not pre-created in `world.js`.

### 4.4 Authentication Strategy (Token Injection)

Rather than automating a UI login form, the framework injects a pre-obtained M2M (machine-to-machine) bearer token directly into the app via a URL parameter:

```
BASE_URL?injectAccessToken={token}&injectAccessTokenExpire={expiry}
```

The app reads these URL params and stores the token in `localStorage`. The resulting browser state (cookies + localStorage) is saved to `.auth/loggedIn.json` and reused across all scenarios in a test run.

This approach:
- Does not depend on login UI elements (never breaks due to login page changes)
- Is fast (single `page.goto()` vs. full login flow)
- Supports both local dev (via OCI Vault) and CI (via a Docker cred-helper)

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
| `npm test` | `cucumber-js && node generate-cucumber-report.js` | Full run + report |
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
              ├── If ACCESS_TOKEN in .env → use directly
              └── If not → getTokenFromOci()
                    ├── Reads ~/.oci/config for auth
                    ├── Lists OCI Vault secrets in OCI_COMPARTMENT_ID
                    ├── Fetches secret "{CLIENT_ENV}-fusionauth"
                    ├── Gets FusionAuth URL from BASE_URL/asst/api/config/frontend
                    └── POSTs client_credentials to FusionAuth /oauth2/token
                          └── Sets ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE in env
```

### CI (Docker Cred-Helper)

The CI workflow runs a Docker-based credential helper before the test step that sets `ACCESS_TOKEN` and `ACCESS_TOKEN_EXPIRE` in `$GITHUB_ENV`. By the time `globalSetup()` runs, the token is already present in the environment — OCI SDK is never called in CI.

```
Workflow steps:
  1. Write OCI config + private key to disk (from GitHub Secrets)
  2. Authenticate to GCR (to pull private Docker image)
  3. docker run assortment-e2e-cred-helper
        → outputs ACCESS_TOKEN=... ACCESS_TOKEN_EXPIRE=... >> $GITHUB_ENV
  4. npm run test-only
        → globalSetup sees ACCESS_TOKEN already set → skips OCI discovery
```

---

## 7. Feature Files (BDD Scenarios)

### 7.1 `features/hindsighting_access.feature`

Tests module navigation, scope form interaction (product, location, fiscal week picker), and form submission.

**Tags:** _(none — runs in all profiles)_

**Scenarios:**
- User opens Bottom Up module, selects product/location, selects fiscal week range (2024-W26 to 2024-W30), submits form, and verifies check icon + scope text in navbar.

### 7.2 `features/style_review.feature`

Tests Style Review module across multiple views and UI interaction types.

**Tags:** `@smoke`, `@style-review`, `@data-refresh`, `@collection-view`, `@bdn-qa`, `@wip`

**Scenarios:**

| Test ID | Scenario | View | Tags |
|---------|----------|------|------|
| 1.3.1 | Threshold warning (visible/not visible) | Collection | `@smoke @collection-view @bdn-qa` |
| 1.3.3 | Data refresh via Group By dropdown | Collection | `@style-review @data-refresh` |
| 1.3.5 | Data refresh via Group By dropdown | Canvas | `@style-review @data-refresh` |
| 1.3.8 | Data refresh via Group By dropdown | Summary | `@style-review @data-refresh` |
| 1.3.11 | Data refresh via Group By dropdown | Grid | `@style-review @data-refresh` |
| 1.3.14 | Flow Status toggle data refresh | Flow Type | `@style-review @data-refresh @wip` |
| 1.3.17 | Flow Status toggle data refresh | Top TY vs LY | `@style-review @data-refresh @wip` |

---

## 8. Step Definitions

### 8.1 `features/step_definitions/steps.js` — Scope Form

Page objects are lazy-instantiated per scenario via a `getScopePage(world)` helper that caches on the world object.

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

Lazy-instantiated via `getStyleReviewPage(world)`.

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
| `selectDropdown(inputLocator, optionName, timeout=60000)` | Waits for element enabled, fills input, clicks matching option by role |

### 9.2 `pages/ScopePage.js` — extends BasePage

Handles all scope form interactions shared across modules.

**Key Locators:**

| Property | Selector Strategy | Purpose |
|----------|----------|---------|
| `productInput` | `.s5-MuiFormControl-root:has-text("Product") input` | Product dropdown text input |
| `locationInput` | `.s5-MuiFormControl-root:has-text("Location") input` | Location dropdown text input |
| `datePicker` | `[data-qa="datepicker-hindsightingperiod"]` | Fiscal week calendar container |
| `datePickerInput` | `datePicker » [data-qa="DatePickerInput"]` | Date picker trigger input |
| `confirmButton` | `button` nth(4) | Submit form button |
| `moduleNavLink(id)` | `a[data-id='${id}'] label` | Module sidebar nav item |
| `checkIcon` | `span.fas.fa-check` (first) | Post-submission success indicator |
| `navbarScopeText` | `span.nav.navbar-nav.navbar-left` | Scope summary in top navbar |

**Methods:**

| Method | Behaviour |
|--------|-----------|
| `openModule(moduleName)` | Resolves module name → data-id, navigates to BASE_URL, clicks nav link |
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

| Property | Selector Strategy | Purpose |
|----------|----------|---------|
| `styleReviewLink` | `getByText('STYLE REVIEW')` | Top nav link |
| `collectionViewLink` | `getByRole('link', { name: ' Collection View' })` | Tab |
| `canvasViewLink` | `getByRole('link', { name: ' Canvas View' })` | Tab |
| `summaryViewLink` | `getByRole('link', { name: ' Summary View' })` | Tab |
| `gridViewLink` | `getByRole('link', { name: ' Grid View' })` | Tab |
| `flowTypeViewLink` | `getByRole('link', { name: ' Flow Type' })` | Tab |
| `topTYvsLYViewLink` | `getByRole('link', { name: ' Top TY vs LY' })` | Tab |
| `groupByDropdown` | `.s5-MuiFormControl-root.form-control-dropdown` (first) | Group By selector |
| `flowStatusToggle(name)` | `getByRole('checkbox', { name })` | Flow Status checkbox |
| `spinner` | `.fas.fa-spinner` | Loading indicator |
| `thresholdWarning` | `getByText('Data set is too large to display visually')` | Threshold warning |

**Methods:**

| Method | Behaviour |
|--------|-----------|
| `navigateToStyleReview()` | Clicks Style Review top-nav link |
| `navigateToCollectionView()` | Clicks Collection View tab |
| `navigateToView(viewName)` | Waits for check icon, clicks named tab, waits for check icon again |
| `selectGroupByValue(value)` | Clicks Group By dropdown, selects option by text |
| `clickFlowStatusToggle(name)` | Clicks Flow Status checkbox by label name |
| `verifyDataRefresh()` | Asserts spinner visible, then asserts check icon |
| `verifyThresholdWarningVisible()` | Asserts threshold warning text is visible |
| `verifyThresholdWarningNotVisible()` | Asserts threshold warning text is hidden |

---

## 10. Hooks & World

### 10.1 `features/support/world.js` — CustomWorld

Extends Cucumber's `World` to provide a scoped browser session per scenario.

**Properties attached to `this` (world) at runtime:**

| Property | Type | Description |
|----------|------|-------------|
| `browser` | `Browser` | Chromium instance (non-headless by default) |
| `context` | `BrowserContext` | Context loaded with `.auth/loggedIn.json` storage state |
| `page` | `Page` | Active Playwright page |
| `scopePage` | `ScopePage` | Lazy-initialised by step definitions, cached here |
| `styleReviewPage` | `StyleReviewPage` | Lazy-initialised by step definitions, cached here |

**Lifecycle:**
- `init()` — Called from `Before` hook. Calls `performAuthentication()` (no-op if session exists), then launches browser → creates context with stored auth → opens page.
- `close()` — Called from `After` hook. Closes page, context, and browser.

### 10.2 `features/support/hooks.js` — Lifecycle Hooks

| Hook | Timing | Actions |
|------|--------|---------|
| `BeforeAll` | Once, before any scenario | Calls `globalSetup()` — acquires token (from env or OCI Vault), wipes old session file |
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
- Supports single week selection or week range selection; clicks a confirm checkmark if visible after selection
- Waits 300ms between navigation clicks (calendar animation)
- Safety cap: 48 navigation clicks maximum

### 11.3 `tests/utils/globalSetup.js`

**Export:** `globalSetup()`

Runs once via `BeforeAll` hook:
1. Sets `TEST_START_TIME` env var
2. Deletes `.auth/loggedIn.json` to force fresh auth each run
3. Checks `process.env.ACCESS_TOKEN`:
   - **Present** → logs and returns (token came from `.env` or CI cred-helper)
   - **Absent** → calls `getTokenFromOci()` to auto-discover from OCI Vault

**`getTokenFromOci()` flow (local dev without ACCESS_TOKEN):**
1. Reads `OCI_COMPARTMENT_ID` and `CLIENT_ENV` from env
2. Uses `~/.oci/config` via `ConfigFileAuthenticationDetailsProvider`
3. Lists secrets in compartment, finds `{CLIENT_ENV}-fusionauth` (e.g. `trd-fusionauth`)
4. Decodes Base64 secret → extracts `api_entity_id`, `client_entity_id`, `client_entity_secret`
5. Fetches FusionAuth host from `BASE_URL/asst/api/config/frontend`
6. POSTs `client_credentials` grant to FusionAuth `/oauth2/token`
7. Sets `process.env.ACCESS_TOKEN` and `process.env.ACCESS_TOKEN_EXPIRE`

---

## 12. Reporting

### 12.1 Report Generation (`generate-cucumber-report.js`)

Converts the raw `reports/cucumber-report.json` into a human-readable HTML report using `cucumber-html-reporter`.

**Output:** `reports/cucumber-report-YYYY-MM-DD_HHMMSSMMM.html`

**Features:**
- Bootstrap theme
- Embedded screenshots from `reports/screenshots/`
- Metadata: browser, platform, execution timestamp
- Auto-opens in browser on local runs

### 12.2 Screenshots

| When | File location | Format |
|------|--------------|--------|
| Step fails (AfterStep hook) | `reports/screenshots/step-failure-{timestamp}.png` | Full-page PNG |
| After each scenario (After hook) | `reports/screenshots/final-{scenario}-{timestamp}.png` | Full-page PNG |

Screenshots are embedded in the HTML report automatically.

---

## 13. CI/CD Pipeline

### 13.1 `.github/workflows/playwright-cucumber-ci.yml`

**Trigger:** Manual (`workflow_dispatch`) with a `client` input:
- `torrid` → `BASE_URL=https://qa.torrid.oci.s5stratos.com/`, `CLIENT_ENV=trd`
- `boden` → `BASE_URL=https://qa.boden.oci.s5stratos.com/`, `CLIENT_ENV=bdn`

**Workflow Steps:**

```
1. Checkout repository
2. Set up Node.js v24.x
3. npm ci                                        # Install dependencies
4. npx playwright install --with-deps chromium   # Install Chromium + system deps
5. Write OCI config file to disk                 # From hardcoded values in workflow
6. Write OCI private key to disk                 # From secrets.OCI_AUTOMATION_USER_KEY
7. Authenticate to Google Cloud (GCR)            # From secrets.GCR_SA_KEY
8. Configure Docker for GCR
9. docker run assortment-e2e-cred-helper         # Outputs ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE to $GITHUB_ENV
10. npm run test-only                            # Run Cucumber tests
11. npm run report                               # Generate HTML report (always)
12. Upload artifacts: reports/                  # Always, even on failure
```

**GitHub Secrets Required:**

| Secret | Purpose |
|--------|---------|
| `OCI_AUTOMATION_USER_KEY` | OCI API signing private key (PEM) |
| `GCR_SA_KEY` | GCP service account JSON key for authenticating to GCR |
| `OCI_COMPARTMENT_ID` | OCI compartment where Vault secrets live |

---

## 14. Environment Variables

### Local Development (`.env` file — gitignored)

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_URL` | Yes | App URL, e.g. `https://qa.torrid.oci.s5stratos.com/` |
| `OCI_COMPARTMENT_ID` | Yes (if no token) | OCI compartment OCID containing the Vault secrets |
| `CLIENT_ENV` | Yes (if no token) | Client short code e.g. `trd`, `bdn`, `aeo` |
| `ACCESS_TOKEN` | Optional | Skip OCI discovery and use this token directly |
| `ACCESS_TOKEN_EXPIRE` | Optional | Token expiry as Unix timestamp in **seconds** |

Copy `.env.example` to `.env` and fill in values before running locally.

### CI Environment

| Variable | Source |
|----------|--------|
| `BASE_URL` | Derived from `client` workflow input |
| `CLIENT_ENV` | Derived from `client` workflow input |
| `ACCESS_TOKEN` | Set by Docker cred-helper step |
| `ACCESS_TOKEN_EXPIRE` | Set by Docker cred-helper step |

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
# Edit .env: set BASE_URL, OCI_COMPARTMENT_ID, CLIENT_ENV
# ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE are optional — omit to use OCI auto-discovery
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
npx cucumber-js --tags "@bdn-qa"
```

---

## 16. Known Limitations & Roadmap

### Current Limitations

| Priority | Issue |
|----------|-------|
| High | Positional selector (`button.nth(4)`) for confirm button is fragile — should use `data-qa` attribute |
| High | `waitForTimeout(300)` in calendar helper — brittle, should use element-state waits |
| High | Auth session not validated before reuse — expired session could cause silent failures |
| High | OCI config in CI workflow contains hardcoded user/fingerprint/tenancy — should all come from Secrets |
| Medium | Assertions verify icons/spinners, not actual data values |
| Medium | No ESLint or Prettier configured |
| Low | `continue-on-error` not set; test failures will fail the build (intentional now) |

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
| Style Review — Collection View (threshold) | 1 | ~5 | 20% |
| Style Review — Collection View (data refresh) | 1 | ~5 | 20% |
| Style Review — Canvas View | 1 | ~5 | 20% |
| Style Review — Summary View | 1 | ~5 | 20% |
| Style Review — Grid View | 1 | ~5 | 20% |
| Style Review — Flow Type | 1 (WIP) | ~5 | WIP |
| Style Review — Top TY vs LY | 1 (WIP) | ~5 | WIP |

### Improvement Roadmap

**Phase 1 — Stabilize**
- Replace positional `button.nth(4)` with a `data-qa` attribute (requires app-side change)
- Remove `waitForTimeout()` in calendar helper; replace with element-state waits
- Move hardcoded OCI user/fingerprint/tenancy in CI workflow to GitHub Secrets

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
