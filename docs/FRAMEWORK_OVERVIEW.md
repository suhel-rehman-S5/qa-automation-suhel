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
| **Purpose** | E2E test automation for S5 Stratos environments across 13 client brands and 2 deployment tiers |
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
| Linting | ESLint | v10.5.0 |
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
│   ├── agents/
│   │   ├── playwright-test-generator.agent.md  # Claude agent for test generation
│   │   ├── playwright-test-healer.agent.md     # Claude agent for test repair
│   │   └── playwright-test-planner.agent.md    # Claude agent for test planning
│   └── workflows/
│       ├── playwright-cucumber-ci.yml  # Main CI workflow (workflow_dispatch)
│       └── pr-checks.yml               # PR gate: ESLint on every PR
│
├── config/
│   ├── default.json                    # Default config values (null placeholders)
│   ├── custom-environment-variables.json  # Maps process.env keys to config keys
│   └── environments.js                 # CLIENT_NAME_MAP, CLIENT_ENV_MAP, scenarioEnvs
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
│   ├── test1.spec.mjs                  # Legacy Playwright spec (reference only)
│   └── utils/
│       ├── globalSetup.js              # globalSetup() clears auth; fetchToken() acquires OCI token
│       ├── authHelper.js               # Token injection & session persistence
│       └── calendarHelper.js           # Fiscal week calendar navigation helper
│
├── .env                                # (GITIGNORED) Local environment variables
├── .env.example                        # Template for .env setup
├── eslint.config.mjs                   # ESLint flat config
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
- Supports both local dev (via OCI Vault auto-discovery) and CI (via a Docker cred-helper)

### 4.5 Multi-Client, Multi-Tier Environment Resolution

Environment selection is entirely tag-driven. Scenarios are tagged `@{code}-{tier}` (e.g. `@trd-qa`, `@bd-stage`). The `Before` hook:

1. Extracts the client code and tier from scenario tags
2. Looks up the URL in `CLIENT_ENV_MAP[clientCode][tier]`
3. Sets `process.env.BASE_URL`
4. Calls `fetchToken(clientCode)` lazily (once per run)

There is no need to touch `.env` when switching between clients or tiers.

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
const envTags = Object.keys(environments).map(k => `@${k}`).join(' or ');
// envTags dynamically enumerates all @{code}-{tier} combinations

{
  default: {
    require: ['features/support/world.js', 'features/support/hooks.js', 'features/step_definitions/**/*.js'],
    paths: ['features/**/*.feature'],
    format: ['progress', 'json:reports/cucumber-report.json'],
    formatOptions: { snippetInterface: 'async-await' }
  },
  local: { ...default, tags: envTags }  // filters to scenarios with recognised env tags
}
```

The `local` profile's tag filter is generated dynamically from `environments.js` — adding a new client/tier to `CLIENT_ENV_MAP` automatically includes it in `npm run test:local` without any manual change to `cucumber.js`.

### 5.3 `config/environments.js`

Three exports:

**`CLIENT_NAME_MAP`** — full display name (CI dropdown) → short client code:

```js
{
  'Torrid': 'trd', 'Boden': 'bd', 'Belk': 'belk',
  'Evereve': 'eve', 'Express': 'exp', 'Loft': 'loft',
  'AEO': 'aeo', 'Aerie': 'aer', // … 13 clients total
}
```

**`CLIENT_ENV_MAP`** — client code → tier → base URL:

```js
{
  trd:  { qa: 'https://qa.torrid.oci.s5stratos.com/',  stage: 'https://asst.upgrade.torrid.s5stratos.com/' },
  bd:   { qa: 'https://qa.boden.oci.s5stratos.com/#/', stage: 'https://upgrade.boden.s5stratos.com/' },
  // … one entry per client
}
```

**`scenarioEnvs`** — flat map auto-generated from `CLIENT_ENV_MAP`:
```js
{ 'trd-qa': { baseUrl: '...' }, 'trd-stage': { baseUrl: '...' }, 'bd-qa': { baseUrl: '...' }, … }
```

### 5.4 `package.json` Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `npm test` | `cucumber-js && node generate-cucumber-report.js` | Full run + report |
| `npm run test-only` | `cucumber-js` | Cucumber run only |
| `npm run test:local` | `cucumber-js --profile local` | Run with environment tag filter |
| `npm run report` | `node generate-cucumber-report.js` | Generate HTML from JSON |
| `npm run lint` | `eslint .` | Run ESLint |

---

## 6. Authentication Flow

### Token Acquisition (Local)

```
npm test
  └── BeforeAll hook
        └── globalSetup()
              ├── Records TEST_START_TIME
              └── Deletes .auth/loggedIn.json (fresh auth each run)

      Before hook (first tagged scenario)
        └── fetchToken(clientCode)
              ├── If ACCESS_TOKEN in env → return (skip OCI)
              └── Otherwise → getTokenFromOci(clientCode)
                    ├── Reads ~/.oci/config for auth
                    ├── Lists OCI Vault secrets in OCI_COMPARTMENT_ID
                    ├── Fetches secret "{clientCode}-fusionauth"
                    ├── Decodes Base64 → api_entity_id, client_entity_id, client_entity_secret
                    ├── Gets FusionAuth URL from BASE_URL/asst/api/config/frontend
                    └── POSTs client_credentials to FusionAuth /oauth2/token
                          └── Sets ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE in process.env

      world.init() (each scenario)
        └── performAuthentication()
              ├── If .auth/loggedIn.json exists → reuse (skip injection)
              └── Otherwise → goto(BASE_URL?injectAccessToken=...&injectAccessTokenExpire=...)
                    └── Saves context.storageState() to .auth/loggedIn.json
```

### Token Acquisition (CI — Docker Cred-Helper)

```
Workflow steps:
  1. Write OCI config + private key to disk (from GitHub Secrets)
  2. docker run assortment-e2e-cred-helper
        → outputs ACCESS_TOKEN=... ACCESS_TOKEN_EXPIRE=... >> $GITHUB_ENV
  3. npm run test-only
        → fetchToken() sees ACCESS_TOKEN already set → skips OCI entirely
        → world.init() → performAuthentication() injects token as above
```

---

## 7. Feature Files (BDD Scenarios)

### 7.1 `features/hindsighting_access.feature`

Tests module navigation, scope form interaction (product, location, fiscal week picker), and form submission.

**Tags:** _(none — runs in all profiles)_

**Scenarios:**
- User opens Bottom Up module, selects product/location, selects fiscal week range, submits form, and verifies check icon + scope text in navbar.

### 7.2 `features/style_review.feature`

Tests Style Review module across multiple views and UI interaction types.

**Tags:** `@style-review`, `@data-refresh`, `@collection-view`, `@wip`

**Scenarios:**

| Test ID | Scenario | View | Tags |
|---------|----------|------|------|
| 1.3.1 | Threshold warning (visible/not visible) | Collection | `@style-review @collection-view` |
| 1.3.3 | Data refresh via Group By dropdown | Collection | `@style-review @data-refresh` |
| 1.3.5 | Data refresh via Group By dropdown | Canvas | `@style-review @data-refresh` |
| 1.3.8 | Data refresh via Group By dropdown | Summary | `@style-review @data-refresh` |
| 1.3.11 | Data refresh via Group By dropdown | Grid | `@style-review @data-refresh` |
| 1.3.14 | Flow Status toggle data refresh | Flow Type | `@style-review @data-refresh` |
| 1.3.17 | Flow Status toggle data refresh | Top TY vs LY | `@style-review @data-refresh` |

> Note: `@bdn-qa`, `@smoke`, and `@wip` tags have been removed from style_review scenarios. Environment selection is now handled by adding the appropriate `@{code}-{tier}` tag when running specific environments.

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
| `browser` | `Browser` | Chromium instance |
| `context` | `BrowserContext` | Context loaded with `.auth/loggedIn.json` storage state |
| `page` | `Page` | Active Playwright page |
| `scopePage` | `ScopePage` | Lazy-initialised by step definitions, cached here |
| `styleReviewPage` | `StyleReviewPage` | Lazy-initialised by step definitions, cached here |

**Lifecycle:**

- `init()` — Called from `Before` hook. Calls `performAuthentication()` (no-op if session file exists), then launches Chromium → creates context with stored auth → opens page. Runs headless with `1920×1080` viewport on CI; windowed (maximised) locally.
- `close()` — Called from `After` hook. Closes page, context, and browser; sets each to `null`.

### 10.2 `features/support/hooks.js` — Lifecycle Hooks

| Hook | Timing | Actions |
|------|--------|---------|
| `BeforeAll` | Once, before any scenario | Calls `globalSetup()` — clears `.auth/loggedIn.json`, records `TEST_START_TIME` |
| `Before` | Before each scenario | Extracts client code from tags → looks up URL in `CLIENT_ENV_MAP[code][tier]` → sets `BASE_URL` → calls `fetchToken(clientCode)` lazily → calls `world.init()` |
| `AfterStep` | After each step | Captures full-page screenshot on step failure (embedded in report) |
| `After` | After each scenario | Captures final full-page screenshot (always), calls `world.close()` |

**Guard behaviours in `Before`:**
- **No client tag found:** `BASE_URL` is left unchanged; logged to console.
- **Client mismatch:** Throws an error if the current scenario's client tag differs from the client that was used to acquire the token. Prevents cross-client contamination in a single run.
- **`ENV_TIER`:** Reads `process.env.ENV_TIER` (default: `'qa'`) to select the tier URL. Set automatically by the CI workflow from the `tier` input.

**Default Cucumber timeout:** 50,000 ms (50 seconds)

---

## 11. Utilities & Helpers

### 11.1 `tests/utils/authHelper.js`

**Exports:**
- `authFile` — Path to `.auth/loggedIn.json`
- `performAuthentication()` — Token injection function

**Flow:**
1. If `.auth/loggedIn.json` already exists → skip (reuse session across scenarios)
2. Launch headless Chromium
3. `page.goto(BASE_URL?injectAccessToken={TOKEN}&injectAccessTokenExpire={EXPIRY})`
4. App reads URL params, stores token in `localStorage`
5. `context.storageState()` saved to `.auth/loggedIn.json`

### 11.2 `tests/utils/calendarHelper.js`

**Export:** `selectFiscalWeek(scope, page, startFiscal, endFiscal)`

- Accepts fiscal strings in `"YYYY-WNN"` or `"YYYY_WNN"` format
- Navigates calendar prev/next buttons to reach the target year + week
- Supports single week selection or week range selection; clicks a confirm checkmark if visible after selection
- Waits 300 ms between navigation clicks (calendar animation)
- Safety cap: 48 navigation clicks maximum

### 11.3 `tests/utils/globalSetup.js`

**Exports:** `globalSetup()` and `fetchToken(clientCode)`

**`globalSetup()`** — called once via `BeforeAll`:
1. Sets `TEST_START_TIME` env var
2. Deletes `.auth/loggedIn.json` (force fresh auth each run)
3. Logs tier and environment context

**`fetchToken(clientCode)`** — called lazily from `Before` hook (first tagged scenario only):
1. If `ACCESS_TOKEN` is already set → return immediately (works for both CI and manual `.env` tokens)
2. Requires `OCI_COMPARTMENT_ID` and `BASE_URL` to be set
3. Uses `~/.oci/config` via `ConfigFileAuthenticationDetailsProvider`
4. Lists secrets, finds `{clientCode}-fusionauth`, decodes Base64 content
5. Fetches FusionAuth host from `BASE_URL/asst/api/config/frontend`
6. POSTs `client_credentials` grant → sets `process.env.ACCESS_TOKEN` and `ACCESS_TOKEN_EXPIRE`
7. On error, logs and calls `process.exit(1)`

---

## 12. Reporting

### 12.1 Report Generation (`generate-cucumber-report.js`)

Converts `reports/cucumber-report.json` into a human-readable HTML report using `cucumber-html-reporter`.

**Output:** `reports/cucumber-report-YYYY-MM-DD_HHMMSSMMM.html`

**Features:**
- Bootstrap theme
- Embedded screenshots
- Metadata: browser, platform, execution timestamp
- Auto-opens in browser on local runs; suppressed on CI

### 12.2 Screenshots

| When | Embedded via | Format |
|------|--------------|--------|
| Step fails (`AfterStep` hook) | `world.attach(screenshot, 'image/png')` | Full-page PNG |
| After each scenario (`After` hook) | `world.attach(screenshot, 'image/png')` | Full-page PNG |

Screenshots are attached directly to the Cucumber report (not written to disk separately).

---

## 13. CI/CD Pipeline

### 13.1 `.github/workflows/playwright-cucumber-ci.yml` — Main CI

**Trigger:** `workflow_dispatch` with three inputs:

| Input | Type | Values | Description |
|-------|------|--------|-------------|
| `client` | choice | Torrid, Boden, Belk, … (13 options) | Client brand to test |
| `tier` | choice | `qa`, `stage` | Deployment tier |
| `tags` | string | e.g. `smoke`, `regression` | Optional additional tag filter (no `@`) |

**Workflow Steps:**

```
1.  Checkout repository
2.  Set up Node.js v24.x
3.  npm install
4.  npx playwright install --with-deps chromium
5.  Resolve CLIENT_CODE + BASE_URL
      node -e "require('./config/environments')..." → appends to $GITHUB_ENV
6.  Write OCI config file (hardcoded user/fingerprint/tenancy/region)
7.  Write OCI private key (from secrets.OCI_AUTOMATION_USER_KEY)
8.  docker run assortment-e2e-cred-helper
      → outputs ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE >> $GITHUB_ENV
9.  npm run test-only [--tags "@{tags}"]
      with ENV_TIER=${{ inputs.tier }}
10. npm run report                           (always, even on failure)
11. Write GitHub Step Summary                (passed/failed counts)
12. Upload artifact: reports/cucumber-report-*.html
      named: cucumber-report-{client}-{tier}-{run_number}
```

**GitHub Secrets Required:**

| Secret | Purpose |
|--------|---------|
| `OCI_AUTOMATION_USER_KEY` | OCI API signing private key (PEM) |
| `GCR_SA_KEY` | GCP service account JSON key for authenticating to GCR |
| `OCI_COMPARTMENT_ID` | OCI compartment where Vault secrets live |

**Runner:** `arc-runner-set` (self-hosted, with Docker available)

### 13.2 `.github/workflows/pr-checks.yml` — PR Gate

**Trigger:** Every pull request (opened, synchronised, or reopened) against any branch.

**Steps:** checkout → Node 20 → `npm install` → `npm run lint`

Ensures all code meets ESLint standards before merge.

---

## 14. Environment Variables

### Local Development (`.env` file — gitignored)

| Variable | Required | Description |
|----------|----------|-------------|
| `OCI_COMPARTMENT_ID` | Yes (if no `ACCESS_TOKEN`) | OCI compartment OCID containing Vault secrets |
| `ACCESS_TOKEN` | Optional | Skip OCI discovery entirely — use this token directly |
| `ACCESS_TOKEN_EXPIRE` | Optional | Token expiry as Unix timestamp in seconds |

> `BASE_URL` and `CLIENT_ENV` are **not** required in `.env`. They are resolved from the scenario's environment tag at runtime (`@{code}-{tier}`).

Copy `.env.example` to `.env` and fill in values before running locally.

### CI Environment

| Variable | Source |
|----------|--------|
| `BASE_URL` | Resolved from `client` + `tier` inputs via `environments.js` |
| `CLIENT_CODE` | Resolved from `client` input via `CLIENT_NAME_MAP` |
| `ENV_TIER` | Set from `tier` input in the test step |
| `ACCESS_TOKEN` | Written to `$GITHUB_ENV` by Docker cred-helper step |
| `ACCESS_TOKEN_EXPIRE` | Written to `$GITHUB_ENV` by Docker cred-helper step |

---

## 15. Running Tests

### Prerequisites

```bash
node -v       # v24.x required
npm -v        # v10+
```

```bash
npm install
npx playwright install chromium
```

### Local Setup

```bash
cp .env.example .env
# Edit .env: set OCI_COMPARTMENT_ID
# Optionally set ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE to bypass OCI discovery
```

### Running

```bash
# Full run: tests + HTML report
npm test

# Tests only (no report)
npm run test-only

# Run with environment tag filter (only scenarios with @{code}-{tier} tags)
npm run test:local

# Generate report from existing JSON
npm run report

# Lint
npm run lint
```

### Running Specific Tags

```bash
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@style-review and not @wip"
npx cucumber-js --tags "@trd-qa"
npx cucumber-js --tags "@bd-stage"
```

---

## 16. Known Limitations & Roadmap

### Current Limitations

| Priority | Issue |
|----------|-------|
| High | Positional selector (`button.nth(4)`) for confirm button is fragile — should use `data-qa` attribute |
| High | `waitForTimeout(300)` in calendar helper — brittle, should use element-state waits |
| High | OCI config in CI workflow contains hardcoded user/fingerprint/tenancy — should come from Secrets |
| Medium | Assertions verify icons/spinners, not actual data values |
| Medium | Auth session not validated before reuse — expired session could cause silent failures |

### Tag Strategy

| Tag | Meaning |
|-----|---------|
| `@{code}-qa` | Run against the QA tier of the named client (e.g. `@trd-qa`, `@bd-qa`) |
| `@{code}-stage` | Run against the Stage tier of the named client (e.g. `@trd-stage`, `@bd-stage`) |
| `@smoke` | Critical path scenarios |
| `@style-review` | Style Review module tests |
| `@data-refresh` | Tests that verify UI data refresh behaviour |
| `@collection-view` | Collection View-specific tests |
| `@wip` | Work in progress — excluded from main CI runs |

<!-- ### Test Coverage Status

| Module / View | Automated | Coverage |
|---------------|-----------|---------|
| Hindsighting (access + scope form) | 1 scenario | Baseline |
| Style Review — Collection View (threshold) | 1 scenario (2 examples) | Partial |
| Style Review — Collection View (data refresh) | 1 scenario | Partial |
| Style Review — Canvas View | 1 scenario | Partial |
| Style Review — Summary View | 1 scenario | Partial |
| Style Review — Grid View | 1 scenario | Partial |
| Style Review — Flow Type | 1 scenario | Partial |
| Style Review — Top TY vs LY | 1 scenario | Partial | -->

### Improvement Roadmap

**Phase 1 — Stabilize**
- Replace positional `button.nth(4)` with a `data-qa` attribute (requires app-side change)
- Remove `waitForTimeout()` in calendar helper; replace with element-state waits
- Move hardcoded OCI user/fingerprint/tenancy in CI workflow to GitHub Secrets

**Phase 2 — Maintain**
- Implement email report delivery post-CI run
- Add assertions on actual data values, not just spinner/icon presence
- Add tag-based scenario splitting for smoke vs. regression runs per client

**Phase 3 — Expand Coverage**
- Full-functionality scenarios per Style Review view
- Negative test cases (invalid inputs, boundary conditions)
- Multi-browser testing (Firefox, WebKit)
- Coverage for additional modules (Assortment Build, Top Down)

**Phase 4 — Advanced**
- Visual regression testing
- Performance budgets on page load after scope submission
- Parallel scenario execution across environments
