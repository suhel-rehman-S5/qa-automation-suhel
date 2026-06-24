# Playwright + Cucumber Automation Framework

## Executive Summary

This repository provides a robust, scalable, and maintainable end-to-end (E2E) automation framework for web applications, built on [Playwright](https://playwright.dev/), [Cucumber.js](https://github.com/cucumber/cucumber-js), and the Page Object Model (POM) design pattern. The framework targets S5 Stratos modules across 13 client brands (Torrid, Boden, Belk, Evereve, Express, Loft, and more) with two deployment tiers (`qa` and `stage`). It supports BDD-style test authoring, multi-environment/multi-tier execution, token-injected authentication sessions, and rich HTML reporting.

---

## Technology Stack

| Package | Version |
|---|---|
| `@playwright/test` | ^1.58.2 |
| `@cucumber/cucumber` | ^12.7.0 |
| `cucumber-html-reporter` | ^7.2.0 |
| `dotenv` | ^17.3.1 |
| `axios` | ^1.9.0 |
| `eslint` | ^10.5.0 |

**Language:** JavaScript (Node.js, CommonJS)

---

## Features & Capabilities

- **BDD with Cucumber.js** — Gherkin feature files and parameterised, reusable step definitions
- **Page Object Model (POM)** — three-layer class hierarchy (`BasePage → ScopePage → ModulePage`) for maintainable selectors and actions
- **Multi-client, multi-tier support** — 13 clients × 2 tiers (`qa` / `stage`) resolved automatically from scenario tags; no `.env` changes needed between runs
- **Tag-driven environment selection** — tag a scenario `@trd-qa` or `@bd-stage` and the `Before` hook sets `BASE_URL` automatically
- **Token-injection authentication** — M2M bearer token injected via URL parameters; session saved to `.auth/loggedIn.json` and reused across the run
- **Lazy OCI token fetch** — token is fetched from OCI Vault only once per run (on the first tagged scenario), skipped entirely when `ACCESS_TOKEN` is already in the environment
- **Client mismatch guard** — the `Before` hook throws if a run tries to mix scenarios from different clients
- **Lifecycle hooks:**
  - `BeforeAll` — clears the auth session file, logs run start
  - `Before` — resolves client/tier tag, sets `BASE_URL`, lazy-fetches token, launches browser and injects auth
  - `AfterStep` — captures a full-page screenshot on step failure
  - `After` — captures a final screenshot of every scenario; closes browser
- **Timestamped HTML reports** — Bootstrap-themed Cucumber HTML reports with embedded screenshots, saved per run
- **ESLint** — configured via `eslint.config.mjs`; enforced on every PR via `pr-checks.yml`
- **CI/CD ready** — `workflow_dispatch` with `client`, `tier`, and `tags` inputs; job summary written to GitHub Step Summary; retries and headless mode enabled when `CI=true`

---

## Folder Structure

```
├── .auth/
│   ├── .gitkeep                        # Keeps directory in git
│   └── loggedIn.json                   # (GENERATED) Saved browser session after auth injection
├── .github/
│   ├── agents/
│   │   ├── playwright-test-generator.agent.md
│   │   ├── playwright-test-healer.agent.md
│   │   └── playwright-test-planner.agent.md
│   └── workflows/
│       ├── playwright-cucumber-ci.yml  # Main CI workflow (workflow_dispatch)
│       └── pr-checks.yml               # PR gate: runs ESLint on every PR
├── config/
│   ├── default.json                    # Default config values
│   ├── custom-environment-variables.json
│   └── environments.js                 # CLIENT_NAME_MAP, CLIENT_ENV_MAP, scenarioEnvs
├── docs/
│   ├── FRAMEWORK_OVERVIEW.md
│   └── auth-setup.md
├── features/
│   ├── *.feature                       # Gherkin feature files
│   ├── step_definitions/               # Step definitions (glue code)
│   └── support/
│       ├── world.js                    # CustomWorld — browser launch & auth per scenario
│       └── hooks.js                    # BeforeAll / Before / AfterStep / After hooks
├── pages/
│   ├── BasePage.js                     # Generic Playwright utilities
│   ├── ScopePage.js                    # Shared scope form interactions
│   └── StyleReviewPage.js              # Style Review module locators & actions
├── tests/
│   └── utils/
│       ├── globalSetup.js              # globalSetup() + fetchToken() — OCI Vault token acquisition
│       ├── authHelper.js               # Token injection & session persistence
│       └── calendarHelper.js           # Fiscal week date-picker helper
├── reports/                            # Timestamped HTML & JSON reports (gitignored)
├── eslint.config.mjs                   # ESLint configuration
├── playwright.config.js                # Playwright project configuration
├── cucumber.js                         # Cucumber profiles (default / local)
├── generate-cucumber-report.js         # HTML report generator
├── package.json
└── .env                                # (Not committed) Local environment variables
```

---

## Getting Started

### 1. Clone & Install

```sh
git clone <repo-url>
cd Playwright_Automation
npm install
npx playwright install chromium
```

### 2. Configure Environment

Copy `.env.example` to `.env` and fill in the values:

```
OCI_COMPARTMENT_ID=<ocid of the vault compartment>
# Optional — skip OCI discovery by supplying a token directly:
ACCESS_TOKEN=<bearer token>
ACCESS_TOKEN_EXPIRE=<unix timestamp in seconds>
```

> `BASE_URL` and `CLIENT_ENV` are **not** required in `.env`. They are resolved automatically from the scenario's environment tag (e.g. `@trd-qa`).

### 3. Run Tests

```sh
# Run all tests and generate an HTML report
npm test

# Run tests without generating a report
npm run test-only

# Run local profile — restricts to scenarios that carry an environment tag
npm run test:local

# Run by tag
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@style-review and not @wip"
npx cucumber-js --tags "@trd-qa"

# Generate an HTML report from the last JSON output
npm run report

# Lint
npm run lint
```

---

## Multi-Client, Multi-Tier Support

Environment resolution is defined in `config/environments.js` using two maps:

**`CLIENT_NAME_MAP`** — display name → short client code (used by CI `client` input):

| Display Name | Code |
|---|---|
| Torrid | `trd` |
| Boden | `bd` |
| Belk | `belk` |
| Evereve | `eve` |
| Express | `exp` |
| Loft | `loft` |
| AEO | `aeo` |
| Aerie | `aer` |
| _(and more…)_ | |

**`CLIENT_ENV_MAP`** — client code → tier → base URL. Each scenario is tagged `@{code}-{tier}` (e.g. `@trd-qa`, `@bd-stage`). The `Before` hook reads this tag, looks up the URL, and sets `BASE_URL` before the browser launches.

| Tag | Base URL |
|---|---|
| `@trd-qa` | `https://qa.torrid.oci.s5stratos.com/` |
| `@trd-stage` | `https://asst.upgrade.torrid.s5stratos.com/` |
| `@bd-qa` | `https://qa.boden.oci.s5stratos.com/#/` |
| `@bd-stage` | `https://upgrade.boden.s5stratos.com/` |
| _(one tag per client × tier)_ | |

---

## Cucumber Profiles

`cucumber.js` defines two profiles:

| Profile | Command | Behaviour |
|---|---|---|
| `default` | `npm test` / `npm run test-only` | Runs all feature files |
| `local` | `npm run test:local` | Runs only scenarios tagged with any recognised environment tag |

The `local` profile's tag filter is generated dynamically from `environments.js` so it automatically includes every client/tier combination without manual updates.

---

## Test Coverage

### Feature: Hindsighting Access (`hindsighting_access.feature`)

| Scenario | Tags |
|---|---|
| User accesses Hindsighting and selects fiscal week | _(none)_ |

### Feature: Style Review (`style_review.feature`)

| Scenario | Tags |
|---|---|
| Collection View threshold warning (Outline × 2 products) | `@style-review @collection-view` |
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
| `@wip` | Work in progress — excluded from main CI runs |
| `@{code}-qa` | Run against the QA tier of `{code}` client |
| `@{code}-stage` | Run against the Stage tier of `{code}` client |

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

### Authentication (`authHelper.js` + `globalSetup.js`)

Token injection flow:

1. `BeforeAll` calls `globalSetup()` — clears `.auth/loggedIn.json` and records run start time
2. `Before` (first tagged scenario) calls `fetchToken(clientCode)`:
   - If `ACCESS_TOKEN` is already in env (CI cred-helper or `.env`) → no-op
   - Otherwise → auto-fetches from OCI Vault (`~/.oci/config`) for the given client
3. `performAuthentication()` in `world.init()`:
   - Skips if `.auth/loggedIn.json` already exists (reuse across scenarios)
   - Otherwise injects `ACCESS_TOKEN` via URL params, saves storage state

### Calendar Helper (`calendarHelper.js`)

- Accepts fiscal week strings in `YYYY-WNN` or `YYYY_WNN` format
- Navigates a two-pane DayPicker calendar by comparing visible week numbers against the target
- Handles year-boundary wrapping (e.g. W52 → W01)
- Safety cap: 48 navigation clicks maximum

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
| Headless | `true` on CI, `false` locally (maximised window) |
| Viewport (CI) | 1920 × 1080 |
| Screenshot | On (all runs) |
| Video | Retain on failure |
| Trace | On (all runs) |
| Retries | 2 on CI, 0 locally |
| Workers | 1 on CI, auto locally |

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `OCI_COMPARTMENT_ID is not set` error | Add `OCI_COMPARTMENT_ID` to `.env` or set `ACCESS_TOKEN` directly |
| `Client mismatch` error | A run can only cover one client. Run separate executions per client. |
| Auth fails / login loop | Delete `.auth/loggedIn.json` to force a fresh token injection |
| Screenshots not embedded in report | Verify `AfterStep`/`After` hooks are running; check `reports/screenshots/` |
| Step timeouts | Increase `setDefaultTimeout` in `hooks.js` or the per-step `{ timeout }` option |
| Undefined step error | Run `npx cucumber-js --dry-run` to catch missing step definitions |
| ESLint failures on PR | Run `npm run lint` locally and fix reported issues before pushing |

---

## CI/CD Integration

### Main Workflow (`playwright-cucumber-ci.yml`) — `workflow_dispatch`

Inputs:

| Input | Values | Description |
|---|---|---|
| `client` | Torrid, Boden, Belk, … | Client brand to test |
| `tier` | `qa` (default), `stage` | Deployment tier |
| `tags` | e.g. `smoke`, `regression` | Optional additional tag filter |

Steps: checkout → Node 24 → `npm install` → `playwright install` → resolve `CLIENT_CODE` + `BASE_URL` → write OCI config + key → run cred-helper Docker image → run Cucumber → generate HTML report → write GitHub Step Summary → upload report artifact.

**GitHub Secrets Required:**

| Secret | Purpose |
|---|---|
| `OCI_AUTOMATION_USER_KEY` | OCI API signing private key (PEM) |
| `GCR_SA_KEY` | GCP service account JSON for GCR authentication |
| `OCI_COMPARTMENT_ID` | OCI compartment containing Vault secrets |

### PR Gate (`pr-checks.yml`)

Runs ESLint on every PR (opened, synchronised, or reopened) against all branches.

---

## Future Enhancements

- Expand coverage to additional S5 Stratos modules (Assortment Build, Top Down)
- Multi-browser testing (Firefox, WebKit/Safari, Edge)
- Visual regression testing
- Parallel scenario execution
- Move hardcoded OCI user/fingerprint/tenancy in CI workflow to GitHub Secrets
- Replace positional `button.nth(4)` with `data-qa` attribute selectors
- Add assertions on actual data values, not just spinner/icon presence
