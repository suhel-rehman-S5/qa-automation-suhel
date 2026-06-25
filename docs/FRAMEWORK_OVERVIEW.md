# Playwright Automation Framework — Complete Overview

## Table of Contents

1. [Project Summary](#1-project-summary)
2. [Technology Stack](#2-technology-stack)
3. [Directory Structure](#3-directory-structure)
4. [Architecture & Design Patterns](#4-architecture--design-patterns)
5. [Configuration](#5-configuration)
6. [Per-Client Test Data](#6-per-client-test-data)
7. [Authentication Flow](#7-authentication-flow)
8. [Feature Files (BDD Scenarios)](#8-feature-files-bdd-scenarios)
9. [Step Definitions](#9-step-definitions)
10. [Page Object Model](#10-page-object-model)
11. [Hooks & World](#11-hooks--world)
12. [Utilities & Helpers](#12-utilities--helpers)
13. [Reporting](#13-reporting)
14. [CI/CD Pipeline](#14-cicd-pipeline)
15. [Environment Variables](#15-environment-variables)
16. [Running Tests](#16-running-tests)
17. [Known Limitations & Roadmap](#17-known-limitations--roadmap)

---

## 1. Project Summary

| Field | Value |
|-------|-------|
| **Project** | Playwright_Automation |
| **Version** | 1.0.0 |
| **Purpose** | E2E test automation for S5 Stratos retail planning modules across 13 client brands and 2 deployment tiers |
| **Architecture** | BDD (Behavior-Driven Development) + Page Object Model (POM) + per-client data injection |
| **Planning Variants** | Bottom Up (BU) and Top Down (TD) module types |
| **Modules Covered** | Hindsighting Access, Style Review, Style Color Review, Category Recap, Performance, Aggregate Views, History Grid, Style Pane |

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
| Secret management (local) | OCI Vault | oci-* v2.109.0 |
| CI/CD | GitHub Actions | — |
| CI credential helper | Docker image (GCR) | assortment-e2e-cred-helper |

---

## 3. Directory Structure

```
Playwright_Automation/
│
├── .auth/
│   ├── .gitkeep
│   └── loggedIn.json                      # (GENERATED) Saved browser auth session
│
├── .github/
│   ├── agents/
│   │   ├── playwright-test-generator.agent.md
│   │   ├── playwright-test-healer.agent.md
│   │   └── playwright-test-planner.agent.md
│   └── workflows/
│       ├── playwright-cucumber-ci.yml     # Main CI workflow (workflow_dispatch)
│       └── pr-checks.yml                  # PR gate: ESLint on every PR
│
├── config/
│   ├── data/
│   │   ├── clients.js                     # Per-client test data dictionary
│   │   └── index.js                       # loadEnvData() — resolves client → test data
│   ├── custom-environment-variables.json
│   ├── default.json
│   └── environments.js                    # CLIENT_NAME_MAP, CLIENT_ENV_MAP, scenarioEnvs
│
├── docs/
│   ├── FRAMEWORK_OVERVIEW.md              # This document
│   └── auth-setup.md
│
├── features/
│   ├── hindsighting_access_BU.feature     # Hindsighting Access (Bottom Up)
│   ├── style_review_BU.feature            # Style Review — all views (Bottom Up)
│   ├── style_color_review_BU.feature      # Style Color Review — all views (Bottom Up)
│   ├── category_recap_BU.feature          # Category Recap module (Bottom Up)
│   ├── performance_BU.feature             # Performance module (Bottom Up)
│   ├── performance_TD.feature             # Performance module (Top Down)
│   ├── aggregate_views_BU.feature         # Aggregate Views module (Bottom Up)
│   ├── aggregate_views_TD.feature         # Aggregate Views module (Top Down)
│   ├── history_grid_BU.feature            # History Grid module (Bottom Up)
│   ├── history_grid_TD.feature            # History Grid module (Top Down)
│   ├── style_pane_BU.feature              # Style Pane panel (Bottom Up)
│   │
│   ├── step_definitions/
│   │   ├── steps.js                       # Scope form & Hindsighting steps
│   │   ├── style_review.steps.js          # Style Review steps
│   │   ├── style_color_review.steps.js    # Style Color Review steps
│   │   ├── category_recap.steps.js        # Category Recap steps
│   │   ├── performance.steps.js           # Performance steps
│   │   ├── aggregate_views.steps.js       # Aggregate Views steps
│   │   ├── history_grid.steps.js          # History Grid steps
│   │   └── style_pane.steps.js            # Style Pane steps
│   │
│   └── support/
│       ├── world.js                       # CustomWorld — browser + testData per scenario
│       └── hooks.js                       # BeforeAll / Before / AfterStep / After hooks
│
├── pages/
│   ├── BasePage.js                        # Shared Playwright utilities
│   ├── ScopePage.js                       # Scope form (product, location, date picker)
│   ├── StyleReviewPage.js                 # Style Review module
│   ├── StyleColorReviewPage.js            # Style Color Review module
│   ├── CategoryRecapPage.js               # Category Recap module
│   ├── PerformancePage.js                 # Performance module
│   ├── AggregateViewsPage.js              # Aggregate Views module
│   ├── HistoryGridPage.js                 # History Grid module
│   └── StylePanePage.js                   # Style Pane panel
│
├── tests/
│   ├── test1.spec.mjs                     # Legacy Playwright spec (reference only)
│   └── utils/
│       ├── globalSetup.js                 # globalSetup() + fetchToken()
│       ├── authHelper.js                  # Token injection & session persistence
│       └── calendarHelper.js              # Fiscal week calendar navigation
│
├── reports/                               # Timestamped HTML & JSON (gitignored)
├── .env                                   # (GITIGNORED) Local env vars
├── .env.example
├── eslint.config.mjs
├── cucumber.js
├── playwright.config.js
├── package.json
└── generate-cucumber-report.js
```

---

## 4. Architecture & Design Patterns

### 4.1 BDD with Cucumber.js

Tests are authored in Gherkin (`.feature` files) and executed by Cucumber.js. Business-readable scenarios stay decoupled from implementation.

```
Feature File (Gherkin)
        ↓
Step Definitions (JS) — reads from world.testData
        ↓
Page Object Classes
        ↓
Playwright Browser API
```

### 4.2 Page Object Model (POM)

All UI interactions are in classes under `pages/`. Step definitions call page methods only — no raw selectors in steps.

```
BasePage (shared utilities)
    └── ScopePage (scope form)
            ├── StyleReviewPage
            ├── StyleColorReviewPage
            ├── CategoryRecapPage
            ├── PerformancePage
            ├── AggregateViewsPage
            ├── HistoryGridPage
            └── StylePanePage
```

### 4.3 Feature File Naming Convention

Feature files use a suffix to indicate the planning module variant:

| Suffix | Meaning | Module Entry Point |
|--------|---------|--------------------|
| `_BU` | Bottom Up | "Bottom Up" app module |
| `_TD` | Top Down | "Top Down" app module |

### 4.4 Per-Client Test Data (Data-Per-Environment)

Feature files use parameterless steps for all client-variable inputs:

```gherkin
And I select as Location        # → world.testData.location
And I select as Product         # → world.testData.product
And I select fiscal week        # → world.testData.fiscalWeekStart / fiscalWeekEnd
```

Steps read from `this.testData`, which the `Before` hook populates from `config/data/clients.js` using the scenario's client tag. This makes feature files fully client-agnostic — the same Gherkin file runs correctly against any configured client without modification.

### 4.5 CustomWorld

Cucumber's `World` is extended with:
- `browser`, `context`, `page` — Playwright instances per scenario
- `testData` — client-specific data object, injected by `Before` hook
- Page object instances cached on demand by step definitions

### 4.6 Authentication Strategy (Token Injection)

M2M bearer token injected via URL parameter instead of UI login:

```
BASE_URL?injectAccessToken={token}&injectAccessTokenExpire={expiry}
```

The app stores the token in `localStorage`. The resulting browser state is saved to `.auth/loggedIn.json` and reused across scenarios in the same run.

### 4.7 Multi-Client, Multi-Tier Environment Resolution

Tag a scenario `@{code}-{tier}` (e.g. `@trd-qa`, `@bd-stage`). The `Before` hook:

1. Finds the tag that matches a key in `CLIENT_ENV_MAP`
2. Sets `process.env.BASE_URL = CLIENT_ENV_MAP[code][tier]`
3. Calls `fetchToken(clientCode)` — lazy, once per run
4. Calls `loadEnvData(clientCode)` → sets `this.testData`

No `.env` changes needed when switching clients or tiers.

---

## 5. Configuration

### 5.1 `config/environments.js`

Three exports:

**`CLIENT_NAME_MAP`** — CI dropdown display name → short code (13 clients):
```js
{ 'Torrid': 'trd', 'Boden': 'bd', 'Belk': 'belk', 'Evereve': 'eve',
  'Express': 'exp', 'Loft': 'loft', 'AEO': 'aeo', 'Aerie': 'aer', … }
```

**`CLIENT_ENV_MAP`** — client code → tier → base URL:
```js
{
  trd:  { qa: 'https://qa.torrid.oci.s5stratos.com/',  stage: 'https://asst.upgrade.torrid.s5stratos.com/' },
  bd:   { qa: 'https://qa.boden.oci.s5stratos.com/#/', stage: 'https://upgrade.boden.s5stratos.com/' },
  // … one entry per client
}
```

**`scenarioEnvs`** — auto-generated flat map from `CLIENT_ENV_MAP`:
```js
{ 'trd-qa': { baseUrl: '…' }, 'trd-stage': { baseUrl: '…' }, 'bd-qa': { baseUrl: '…' }, … }
```

### 5.2 `cucumber.js`

```js
const envTags = Object.keys(environments).map(k => `@${k}`).join(' or ');

module.exports = {
  default: { require: […], paths: ['features/**/*.feature'], format: ['progress', 'json:reports/cucumber-report.json'] },
  local:   { ...default, tags: envTags }   // dynamically includes all @{code}-{tier} tags
};
```

### 5.3 `package.json` Scripts

| Script | Description |
|--------|-------------|
| `npm test` | Cucumber run + HTML report |
| `npm run test-only` | Cucumber run only |
| `npm run test:local` | Run scenarios with environment tags |
| `npm run report` | Generate HTML from last JSON |
| `npm run lint` | Run ESLint |

### 5.4 `playwright.config.js`

| Setting | Value |
|---------|-------|
| `testDir` | `./tests` |
| `timeout` | 50,000 ms |
| Browser | Chromium |
| Headless | `true` on CI, `false` locally (maximised) |
| Viewport (CI) | 1920 × 1080 |
| `screenshot` | `on` |
| `video` | `retain-on-failure` |
| `trace` | `on` |

---

## 6. Per-Client Test Data

### 6.1 `config/data/clients.js`

Each client entry holds all test values that vary between clients:

| Field | Description |
|-------|-------------|
| `module` | App module to open (e.g. `Bottom Up`) |
| `location` | Location scope value |
| `product` | Product scope value |
| `fiscalWeekStart` | Scope date range start |
| `fiscalWeekEnd` | Scope date range end |
| `flow_toggle` | Flow Status toggle label (`New`, `Flow`, etc.) |
| `historyGridMainView` | Primary History Grid view name |
| `historyGridAltView` | Secondary History Grid view name |
| `styleReviewView` | Default Style Review view |
| `aggregateView` | Default Aggregate Views view |
| `performanceView` | Default Performance view |
| `categoryRecapView` | Default Category Recap view |
| `searchTerm` | Local search keyword |
| `groupBy` | Group By dropdown value |
| `metric` | Metric name for configure tests |
| `configSearch` | Configure search box term |
| `legendItem` | Legend item to toggle |
| `exportFormat` | Export format (`CSV`, `Excel`) |
| `favoriteName` | Configure favorite name |
| `configMetric` | Metric for configure operations |

**Currently configured clients:** `trd` (Torrid), `bd` (Boden)

### 6.2 `config/data/index.js` — `loadEnvData(clientCode)`

Resolves the client code (from tag, or by reverse-looking up `BASE_URL` in `CLIENT_ENV_MAP`) and returns the matching `clients[code]` object. Returns `{}` with a warning if the client is not found.

---

## 7. Authentication Flow

### Local Development

```
npm test
  └── BeforeAll → globalSetup()
        ├── Sets TEST_START_TIME
        └── Deletes .auth/loggedIn.json (fresh auth each run)

  Before hook (first tagged scenario)
    ├── Resolves client code from scenario tag
    ├── Sets process.env.BASE_URL
    ├── fetchToken(clientCode)
    │     ├── ACCESS_TOKEN in env → return immediately (skip OCI)
    │     └── Otherwise → OCI Vault
    │           1. ConfigFileAuthenticationDetailsProvider (~/.oci/config)
    │           2. Find secret "{clientCode}-fusionauth" in compartment
    │           3. Decode Base64 → api_entity_id, client_entity_id, client_entity_secret
    │           4. GET BASE_URL/asst/api/config/frontend → fusionauthUrl
    │           5. POST client_credentials → sets ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE
    └── this.testData = loadEnvData(clientCode)

  world.init() (each scenario)
    └── performAuthentication()
          ├── .auth/loggedIn.json exists → reuse (skip injection)
          └── Otherwise → goto(BASE_URL?injectAccessToken=…&injectAccessTokenExpire=…)
                └── Saves context.storageState() to .auth/loggedIn.json
```

### CI (Docker Cred-Helper)

```
1. Write OCI config + PEM key to disk (from Secrets)
2. docker run assortment-e2e-cred-helper
      → writes ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE to $GITHUB_ENV
3. npm run test-only
      → fetchToken() sees ACCESS_TOKEN set → no-op
      → world.init() → performAuthentication() injects token as above
```

---

## 8. Feature Files (BDD Scenarios)

### 8.1 Feature File Naming

Files follow the pattern `{module}_{variant}.feature` where the variant is `BU` (Bottom Up) or `TD` (Top Down).

Parameterless step forms (using `testData`) versus hardcoded step forms:

```gherkin
# Parameterless (client-agnostic — reads from testData)
And I select as Location
And I select as Product
And I select fiscal week

# Hardcoded (used when data must be fixed regardless of client)
And I select "048. Wovens" as Product
And I select fiscal week "2024-W26" to "2024-W30"
```

### 8.2 Module Coverage

| Module | Feature File | Test IDs | Views / Areas |
|--------|-------------|----------|---------------|
| **Hindsighting Access** | `hindsighting_access_BU.feature` | — | Module navigation, scope form, fiscal week picker |
| **Style Review** | `style_review_BU.feature` | 1.3.1 – 1.3.17 | Collection, Canvas, Summary, Grid, Flow Type, Top TY vs LY |
| **Style Color Review** | `style_color_review_BU.feature` | 1.2.1 – 1.2.17 | Collection, Canvas, Summary, Grid, Flow Type, Top TY vs LY |
| **Category Recap** | `category_recap_BU.feature` | 1.4.1 – 1.4.8 | Category Summary, Product Mix, Productivity |
| **Performance** | `performance_BU.feature`, `performance_TD.feature` | 1.5.1 – 1.5.5 / 1.15.x | Pareto Summary, Pareto Details |
| **Aggregate Views** | `aggregate_views_BU.feature`, `aggregate_views_TD.feature` | 1.6.1 – 1.6.6 / 1.16.x | Nested Attribute, Product Details |
| **History Grid** | `history_grid_BU.feature`, `history_grid_TD.feature` | 1.7.1 – 1.7.6 / 1.17.x | Grid View, SKU View |
| **Style Pane** | `style_pane_BU.feature` | 1.8.1 – 1.8.11 | All Style Pane sections |

### 8.3 Style Review Scenario Types

| Test ID | Type | Description |
|---------|------|-------------|
| 1.3.1 | Threshold | Collection View — item count threshold warning visibility |
| 1.3.2 | Basic Functionality | Collection View — full interaction suite |
| 1.3.3 / 5 / 8 / 11 | Data Refresh | Group By dropdown across 4 views |
| 1.3.4 | Basic Functionality | Canvas View |
| 1.3.6 | Basic Functionality | Summary View (includes Star Metrics) |
| 1.3.7 / 13 / 16 | Configure | Summary, Flow Type, Top TY vs LY |
| 1.3.9 | Basic Functionality | Grid View (Companion View sync, export) |
| 1.3.10 | Configure + Favorites | Grid View Configure with favorite save/restore |
| 1.3.12 / 15 | Basic Functionality | Flow Type, Top TY vs LY |
| 1.3.14 / 17 | Data Refresh | Flow Status toggle across Flow Type and Top TY vs LY |

### 8.4 Tag Index

| Tag | Scope |
|-----|-------|
| `@style-review` | Style Review feature |
| `@style-color-review` | Style Color Review feature |
| `@category-recap` | Category Recap feature |
| `@performance` | Performance feature |
| `@aggregate-views` | Aggregate Views feature |
| `@history-grid` | History Grid feature |
| `@style-pane` | Style Pane feature |
| `@data-refresh` | Spinner/check-icon data refresh verification |
| `@configure` | Configure panel scenarios |
| `@collection-view` | Collection View sub-scenarios |
| `@canvas-view` | Canvas View sub-scenarios |
| `@summary-view` | Summary View sub-scenarios |
| `@grid-view` | Grid View sub-scenarios |
| `@sku-view` | SKU View sub-scenarios |
| `@basic-functionality` | Full happy-path scenarios |
| `@nested-attribute` | Nested Attribute view in Aggregate Views |
| `@product-details` | Product Details view in Aggregate Views |
| `@pareto-summary` | Pareto Summary view in Performance |
| `@pareto-details` | Pareto Details view in Performance |
| `@{code}-qa` | Run against QA tier of named client |
| `@{code}-stage` | Run against Stage tier of named client |
| `@wip` | Work in progress — excluded from CI runs |
| `@threshold` | Threshold warning scenarios |

---

## 9. Step Definitions

### 9.1 `steps.js` — Scope Form & Hindsighting

Shared steps used across all feature files. Lazy-instantiates `ScopePage` via `getScopePage(world)`.

| Gherkin Step | Method |
|---|---|
| `I open the {string} module` | `scopePage.openModule(name)` |
| `I select as Location` | `scopePage.selectLocation(testData.location)` |
| `I select as Product` | `scopePage.selectProduct(testData.product)` |
| `I select {string} as Location` | `scopePage.selectLocation(value)` |
| `I select {string} as Product` | `scopePage.selectProduct(value)` |
| `I open the Hindsighting period date picker` | `scopePage.openDatePicker()` |
| `I select fiscal week` | `scopePage.selectFiscalWeek(testData.fiscalWeekStart, testData.fiscalWeekEnd)` |
| `I select fiscal week {string} to {string}` | `scopePage.selectFiscalWeek(start, end)` |
| `I submit the form` | `scopePage.submitForm()` |
| `I should see the check icon` | `scopePage.waitForCheckIcon()` |
| `I should see the scope text in the navbar` | `scopePage.getScopeText()` + assertion |

### 9.2 `style_review.steps.js` — Style Review

| Gherkin Step | Method |
|---|---|
| `I navigate to Style Review` | `styleReviewPage.navigateToStyleReview()` |
| `I navigate to Collection View` | `styleReviewPage.navigateToCollectionView()` |
| `I navigate to {string} in Style Review` | `styleReviewPage.navigateToView(name)` |
| `I navigate to {string} via Fast Nav in Style Review` | `styleReviewPage.navigateViaFastNav(name)` |
| `I select {string} from the Group By dropdown` | `styleReviewPage.selectGroupByValue(value)` |
| `I click the Flow Status Toggle` | `styleReviewPage.clickFlowStatusToggle(testData.flow_toggle)` |
| `I use the Sort dropdown to sort by a metric in Style Review` | `styleReviewPage.sortByMetric()` |
| `I click the Sort Direction arrow in Style Review` | `styleReviewPage.clickSortDirection()` |
| `I open Style Review Session Filters` | `styleReviewPage.openSessionFilters()` |
| `I submit the Style Review Session Filters` | `styleReviewPage.submitSessionFilters()` |
| `I remove all Style Review Session Filters` | `styleReviewPage.removeAllSessionFilters()` |
| `I search {string} in Style Review Local Search` | `styleReviewPage.searchLocalSearch(term)` |
| `I clear the Style Review Local Search` | `styleReviewPage.clearLocalSearch()` |
| `I open Style Review Configure` | `styleReviewPage.openConfigure()` |
| `I apply Style Review Configure changes` | `styleReviewPage.applyConfigure()` |
| `I reset Style Review Configure to default` | `styleReviewPage.resetConfigure()` |
| `I save a Style Review Configure Favorite named {string}` | `styleReviewPage.saveFavorite(name)` |
| `the data should refresh with a spinner and check icon` | `styleReviewPage.verifyDataRefresh()` |
| `the data threshold warning should be {string}` | `styleReviewPage.verifyThresholdWarning*(state)` |
| `the Style Review view should display data accurately` | `styleReviewPage.verifyViewDisplaysData()` |

### 9.3 Other Step Definition Files

Each module has a dedicated step file following the same pattern:

| File | Module | Key Verifications |
|------|--------|-------------------|
| `style_color_review.steps.js` | Style Color Review | View data, threshold, data refresh, configure, favorites, export |
| `category_recap.steps.js` | Category Recap | View data, Group By refresh, configure, session filters, export |
| `performance.steps.js` | Performance | View data, Flow Status refresh, configure, session filters, legend toggle, store group |
| `aggregate_views.steps.js` | Aggregate Views | Details Grid data, configure, favorites, export (CSV/Excel), local search, session filters |
| `history_grid.steps.js` | History Grid | Grid/SKU views, Companion View sync, configure, favorites, export, session filters |
| `style_pane.steps.js` | Style Pane | All 10 sections (Master Data, Style, Style Color, Price/Cost, Lifecycle, Store Ranging, Planning, Color Summary, Style Summary, Other Attributes) |

---

## 10. Page Object Model

### 10.1 `pages/BasePage.js`

Base class. Constructor: `new BasePage(page)`.

| Method | Description |
|--------|-------------|
| `navigate(url)` | `page.goto(url)` |
| `waitForVisible(locator, timeout)` | Waits until element is visible |
| `waitForHidden(locator, timeout)` | Waits until element is hidden |
| `getText(locator)` | Returns trimmed `textContent` |
| `isVisible(locator)` | Returns boolean |
| `selectDropdown(input, optionName, timeout)` | Fills input, selects matching option |

### 10.2 `pages/ScopePage.js` — extends BasePage

Shared scope form interactions used by all modules.

| Method | Behaviour |
|--------|-----------|
| `openModule(name)` | Resolves name → `data-id`, navigates to `BASE_URL`, clicks nav link |
| `selectProduct(product)` | `selectDropdown(productInput, product)` |
| `selectLocation(location)` | `selectDropdown(locationInput, location)` |
| `openDatePicker()` | Clicks date picker input |
| `selectFiscalWeek(start, end)` | Delegates to `calendarHelper` |
| `submitForm()` | Clicks confirm button |
| `waitForCheckIcon()` | Asserts check icon visible |
| `getScopeText()` | Returns navbar scope text |

### 10.3 Module Page Objects — extend ScopePage

| Class | Module | Key Capabilities |
|-------|--------|------------------|
| `StyleReviewPage` | Style Review | Navigate views, Group By, Flow Status, Sort, Session Filters, Local Search, Configure, Favorites, Print, Threshold warning |
| `StyleColorReviewPage` | Style Color Review | Same as Style Review + Fast Nav, Print dialog, Configure Favorites |
| `CategoryRecapPage` | Category Recap | Navigate views, Group By, Session Filters, Configure, Local Search, Export, Print, Legend toggle |
| `PerformancePage` | Performance | Pareto Summary/Details, Flow Status, Configure, Session Filters, Local Search, Store Group, Sort, Print |
| `AggregateViewsPage` | Aggregate Views | Nested Attribute, Product Details, Configure, Favorites, Export, Local Search, Session Filters, Column collapse/expand, Sort |
| `HistoryGridPage` | History Grid | Grid/SKU views, Companion View sync (click sync, highlight), Order By, Configure, Favorites, Export, Local Search, Session Filters |
| `StylePanePage` | Style Pane | Open/close pane, navigate sections (10 sections), read-only field assertions, swatches, images |

---

## 11. Hooks & World

### 11.1 `features/support/world.js` — CustomWorld

```js
class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.testData = {};            // populated by Before hook
  }
  async init() { … }              // launches browser with auth
  async close() { … }             // tears down browser
}
```

**Properties at runtime:**

| Property | Type | Description |
|----------|------|-------------|
| `testData` | `Object` | Client-specific data from `config/data/clients.js` |
| `browser` | `Browser` | Chromium instance |
| `context` | `BrowserContext` | Loaded with `.auth/loggedIn.json` |
| `page` | `Page` | Active Playwright page |
| _(page objects)_ | Various | Lazy-cached by step definitions |

**`init()`** — calls `performAuthentication()`, then launches Chromium (headless + 1920×1080 on CI; maximised locally), creates context with stored auth, opens page.

**`close()`** — closes page, context, browser in order; sets each to `null`.

### 11.2 `features/support/hooks.js` — Lifecycle Hooks

| Hook | Timing | Actions |
|------|--------|---------|
| `BeforeAll` | Once before any scenario | `globalSetup()` — clears `.auth/loggedIn.json`, logs start |
| `Before` | Before each scenario | Extract client code from tags → look up URL in `CLIENT_ENV_MAP[code][tier]` → set `BASE_URL` → `initToken(clientCode)` (lazy, once per run) → `this.testData = loadEnvData(clientCode)` → `world.init()` |
| `AfterStep` | After each step | Full-page screenshot on failure, attached to Cucumber report |
| `After` | After each scenario | Final full-page screenshot (always), `world.close()` |

**`Before` hook guard behaviours:**
- **No client tag:** If `BASE_URL` already set, logs it; otherwise logs that it's unchanged.
- **Client mismatch:** Throws if a scenario uses a different client than the one used to acquire the token. Prevents cross-client contamination.
- **`ENV_TIER`:** Read from `process.env.ENV_TIER` (default `'qa'`). Set by CI workflow from the `tier` input.

**Default timeout:** 50,000 ms

### 11.3 Lazy Token Initialization

```js
let tokenInitialized = false;
let activeClientCode = null;

async function initToken(clientCode) {
  if (tokenInitialized) return;           // token already acquired this run
  await fetchToken(clientCode);
  activeClientCode = clientCode;
  tokenInitialized = true;
}
```

Token is fetched once per process lifetime (the first scenario that has a client tag). All subsequent scenarios reuse it.

---

## 12. Utilities & Helpers

### 12.1 `tests/utils/authHelper.js`

**Exports:** `authFile` (path to `.auth/loggedIn.json`), `performAuthentication()`

**`performAuthentication()`:**
1. If `.auth/loggedIn.json` exists → return (session reuse)
2. Launch headless Chromium
3. `page.goto(BASE_URL?injectAccessToken={TOKEN}&injectAccessTokenExpire={EXPIRY})`
4. App stores token in `localStorage`
5. Save `context.storageState()` to `.auth/loggedIn.json`

### 12.2 `tests/utils/calendarHelper.js`

**Export:** `selectFiscalWeek(scope, page, startFiscal, endFiscal)`

- Accepts `"YYYY-WNN"` or `"YYYY_WNN"` format
- Navigates two-pane DayPicker calendar by comparing visible week numbers
- Handles year-boundary wrapping (W52 → W01)
- 300 ms wait between navigation clicks; 48-click safety cap

### 12.3 `tests/utils/globalSetup.js`

**Exports:** `globalSetup()`, `fetchToken(clientCode)`

**`globalSetup()`** — called once in `BeforeAll`:
- Sets `TEST_START_TIME`
- Deletes `.auth/loggedIn.json`
- Logs tier and environment context

**`fetchToken(clientCode)`** — called lazily from `Before` (first tagged scenario):
- If `ACCESS_TOKEN` in env → return immediately
- Requires `OCI_COMPARTMENT_ID` and `BASE_URL`
- OCI flow: ConfigFileAuthProvider → list secrets → find `{clientCode}-fusionauth` → decode → FusionAuth token exchange
- Sets `process.env.ACCESS_TOKEN` and `process.env.ACCESS_TOKEN_EXPIRE`
- On error: logs and calls `process.exit(1)`

---

## 13. Reporting

### 13.1 HTML Report (`generate-cucumber-report.js`)

**Input:** `reports/cucumber-report.json`
**Output:** `reports/cucumber-report-YYYY-MM-DD_HHMMSSMMM.html`

Features: Bootstrap theme, embedded screenshots, metadata (browser, platform, timestamp), auto-opens on local runs.

### 13.2 Screenshots

Screenshots are attached directly to the Cucumber world via `world.attach(screenshot, 'image/png')`, which embeds them in the HTML report:

| Hook | Trigger | Coverage |
|------|---------|----------|
| `AfterStep` | Step status = `FAILED` | Failure state at the point of failure |
| `After` | Always | Final state of every scenario |

---

## 14. CI/CD Pipeline

### 14.1 `.github/workflows/playwright-cucumber-ci.yml` — Main CI

**Trigger:** `workflow_dispatch`

**Inputs:**

| Input | Type | Options | Default |
|-------|------|---------|---------|
| `client` | choice | Torrid, Boden, Belk, Evereve, Express, Loft, Los, Ann, Atfs, Lilly Pulitzer, Tory Burch, AEO, Aerie | — |
| `tier` | choice | `qa`, `stage` | `qa` |
| `tags` | string | e.g. `smoke`, `style-review` | _(none)_ |

**Workflow Steps:**

```
1.  Checkout repository
2.  Setup Node.js v24.x
3.  npm install
4.  npx playwright install --with-deps chromium
5.  Resolve CLIENT_CODE + BASE_URL
      → node -e using CLIENT_NAME_MAP + CLIENT_ENV_MAP → $GITHUB_ENV
6.  Write OCI config file (user/fingerprint/tenancy/region hardcoded)
7.  Write OCI private key (from secrets.OCI_AUTOMATION_USER_KEY)
8.  docker run assortment-e2e-cred-helper
      → ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE → $GITHUB_ENV
9.  Run Cucumber tests
      if tags input → --tags "@{tags}"
      ENV_TIER set from inputs.tier
10. npm run report                       (always)
11. Write GitHub Step Summary           (scenario pass/fail counts)
12. Upload artifact                     (cucumber-report-{client}-{tier}-{run_number})
```

**GitHub Secrets:**

| Secret | Purpose |
|--------|---------|
| `OCI_AUTOMATION_USER_KEY` | OCI API signing private key (PEM) |
| `GCR_SA_KEY` | GCP service account JSON (GCR auth) |
| `OCI_COMPARTMENT_ID` | OCI compartment containing Vault secrets |

**Runner:** `arc-runner-set` (self-hosted, Docker available)

### 14.2 `.github/workflows/pr-checks.yml` — PR Gate

**Trigger:** Every PR (opened, synchronised, reopened) on any branch

**Steps:** checkout → Node 20 → `npm install` → `npm run lint`

---

## 15. Environment Variables

### Local (`.env` — gitignored)

| Variable | Required | Description |
|----------|----------|-------------|
| `OCI_COMPARTMENT_ID` | Yes (if no token) | OCI compartment OCID |
| `ACCESS_TOKEN` | Optional | Skip OCI — use this token directly |
| `ACCESS_TOKEN_EXPIRE` | Optional | Expiry as Unix timestamp (seconds) |

> `BASE_URL`, `CLIENT_ENV`, and test data values are **not** set in `.env`. They are resolved at runtime from scenario tags and `config/data/clients.js`.

### CI Environment

| Variable | Source |
|----------|--------|
| `BASE_URL` | Resolved from `client` + `tier` inputs |
| `CLIENT_CODE` | Resolved from `client` input |
| `ENV_TIER` | From `tier` input, passed to test step |
| `ACCESS_TOKEN` | Written by Docker cred-helper |
| `ACCESS_TOKEN_EXPIRE` | Written by Docker cred-helper |

---

## 16. Running Tests

### Prerequisites

```bash
node -v    # v24.x
npm install
npx playwright install chromium
cp .env.example .env
# Edit .env: set OCI_COMPARTMENT_ID (or ACCESS_TOKEN + ACCESS_TOKEN_EXPIRE)
```

### Commands

```bash
npm test                                            # All tests + report
npm run test-only                                   # All tests, no report
npm run test:local                                  # Only env-tagged scenarios
npm run report                                      # Generate HTML from last JSON
npm run lint                                        # ESLint
```

### Tag Filtering

```bash
npx cucumber-js --tags "@trd-qa"
npx cucumber-js --tags "@style-review"
npx cucumber-js --tags "@style-review and not @wip"
npx cucumber-js --tags "@data-refresh"
npx cucumber-js --tags "@configure"
npx cucumber-js --tags "@history-grid and @grid-view"
npx cucumber-js --tags "@bd-stage"
```

---

## 17. Known Limitations & Roadmap

### Current Limitations

| Priority | Issue |
|----------|-------|
| High | Positional selector (`button.nth(4)`) for scope confirm button — should use `data-qa` |
| High | `waitForTimeout(300)` in `calendarHelper` — replace with element-state waits |
| High | OCI user/fingerprint/tenancy hardcoded in CI workflow — should be Secrets |
| Medium | Assertions verify icons/spinners, not actual data values or record counts |
| Medium | Auth session not validated before reuse — expired session causes silent failures |
| Medium | History Grid TD and Performance TD scenarios use hardcoded `<startWeek>`/`<endWeek>` parameters not yet connected to `testData` |
| Low | `config/data/clients.js` only has entries for `trd` and `bd` — other clients will get empty `testData` |

### Improvement Roadmap

**Phase 1 — Stabilize**
- Replace `button.nth(4)` with `data-qa` selector (app-side change)
- Remove `waitForTimeout()` in calendar helper
- Move hardcoded OCI identifiers in CI workflow to Secrets
- Add `testData` entries for remaining 11 clients in `clients.js`

**Phase 2 — Maintain**
- Connect TD feature file Examples to `testData` (fiscal weeks, views, flow toggles)
- Add assertions on data values (row counts, metric values) beyond spinner/icon
- Email report delivery post-CI run
- Tag-based run splitting (smoke vs. regression)

**Phase 3 — Expand Coverage**
- Complete step definitions for all Style Pane sections (some still pending)
- Style Color Review — Grid View basic functionality (currently disabled due to overlay intercept bug)
- Negative test cases (invalid inputs, boundary conditions)
- Multi-browser testing (Firefox, WebKit)

**Phase 4 — Advanced**
- Visual regression testing
- Parallel scenario execution across client environments
- Performance budgets on page load after scope submission
