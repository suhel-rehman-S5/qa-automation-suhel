# Playwright + Cucumber Automation Framework

## Executive Summary

End-to-end automation framework for S5 Stratos retail planning modules, built on [Playwright](https://playwright.dev/), [Cucumber.js](https://github.com/cucumber/cucumber-js), and the Page Object Model. Supports 13 client brands across `qa` and `stage` tiers with tag-driven environment selection, per-client test data injection, and token-based authentication.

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

## Key Capabilities

- **BDD with Cucumber.js** — Gherkin feature files with reusable, parameterised step definitions
- **Page Object Model** — `BasePage → ScopePage → ModulePage` hierarchy; no raw selectors in steps
- **Multi-client, multi-tier** — 13 clients × 2 tiers (`qa` / `stage`); tag a scenario `@trd-qa` or `@bd-stage` and `BASE_URL` is set automatically
- **Per-client test data** — `config/data/clients.js` stores client-specific values; injected into `world.testData` before each scenario so feature files are client-agnostic
- **Token-injection auth** — M2M bearer token injected via URL params; session reused across the run via `.auth/loggedIn.json`
- **Lazy OCI token fetch** — fetched once per run on the first tagged scenario; skipped when `ACCESS_TOKEN` is already set
- **HTML reports** — Bootstrap-themed, timestamped, with embedded screenshots
- **ESLint + PR gate** — lint enforced on every PR via `pr-checks.yml`
- **CI/CD** — `workflow_dispatch` with `client`, `tier`, and `tags` inputs; GitHub Step Summary; Docker cred-helper for CI token acquisition

---

## Folder Structure

```
├── .auth/
│   └── loggedIn.json                  # (GENERATED) Saved browser auth session
├── .github/
│   ├── agents/                        # Claude AI agent definitions
│   └── workflows/
│       ├── playwright-cucumber-ci.yml # Main CI workflow
│       └── pr-checks.yml              # PR gate: ESLint
├── config/
│   ├── data/
│   │   ├── clients.js                 # Per-client test data
│   │   └── index.js                   # loadEnvData() helper
│   └── environments.js                # CLIENT_NAME_MAP, CLIENT_ENV_MAP
├── docs/
│   └── FRAMEWORK_OVERVIEW.md          # Full technical reference
├── features/
│   ├── *.feature                      # Gherkin scenarios (_BU / _TD suffix per module variant)
│   ├── step_definitions/              # One step file per module
│   └── support/
│       ├── world.js                   # CustomWorld — browser + testData per scenario
│       └── hooks.js                   # BeforeAll / Before / AfterStep / After
├── pages/
│   ├── BasePage.js                    # Shared Playwright utilities
│   ├── ScopePage.js                   # Scope form (product, location, date picker)
│   └── *.js                           # One page class per module
├── tests/utils/
│   ├── globalSetup.js                 # Token acquisition (OCI Vault)
│   ├── authHelper.js                  # Token injection & session persistence
│   └── calendarHelper.js              # Fiscal week calendar navigation
├── reports/                           # Generated HTML & JSON (gitignored)
├── cucumber.js
├── playwright.config.js
└── package.json
```

> See [docs/FRAMEWORK_OVERVIEW.md](docs/FRAMEWORK_OVERVIEW.md) for the full directory listing, all page objects, step definitions, and module detail.

---

## Getting Started

```sh
git clone <repo-url>
cd Playwright_Automation
npm install
npx playwright install chromium
cp .env.example .env
```

Set in `.env`:

```
OCI_COMPARTMENT_ID=<compartment ocid>
# Optional — skip OCI by supplying a token directly:
# ACCESS_TOKEN=<bearer token>
# ACCESS_TOKEN_EXPIRE=<unix timestamp>
```

> `BASE_URL` is **not** needed in `.env` — it is resolved from the scenario's environment tag at runtime.

---

## Running Tests

```sh
npm test                    # All tests + HTML report
npm run test-only           # Tests only, no report
npm run test:local          # Only env-tagged scenarios
npm run report              # Regenerate HTML from last JSON
npm run lint                # ESLint
```

**Tag filtering:**

```sh
npx cucumber-js --tags "@trd-qa"
npx cucumber-js --tags "@style-review"
npx cucumber-js --tags "@data-refresh and not @wip"
```

---

## Multi-Client, Multi-Tier Support

Tag your scenario with `@{code}-{tier}` — the `Before` hook resolves `BASE_URL` and loads `testData` automatically.

| Tag | Environment |
|---|---|
| `@trd-qa` | Torrid QA |
| `@trd-stage` | Torrid Stage |
| `@bd-qa` | Boden QA |
| `@bd-stage` | Boden Stage |
| _(one per client × tier)_ | |

Full client list (`trd`, `bd`, `belk`, `eve`, `exp`, `loft`, `los`, `ann`, `atfs`, `lp`, `tb`, `aeo`, `aer`) and URLs are defined in `config/environments.js`.

---

## Per-Client Test Data

`config/data/clients.js` holds client-specific values — product, location, fiscal weeks, view names, group-by values, etc. Steps read from `world.testData`, so the same feature file runs correctly for any client:

```gherkin
And I select as Location        # → world.testData.location
And I select as Product         # → world.testData.product
And I select fiscal week        # → world.testData.fiscalWeekStart / End
```

---

## Example Feature: Hindsighting Access

```gherkin
Feature: Hindsighting Access

  Scenario: User accesses Hindsighting and selects fiscal week
    When I open the "Bottom Up" module
    And I select as Product
    And I select as Location
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    Then I should see the check icon
    And I should see the scope text in the navbar
```

## Example Feature: Style Review — Data Refresh

```gherkin
Feature: Style Review

  @style-review @data-refresh
  Scenario: <id> - <view> - Data Refresh
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to Style Review
    And I navigate to "<view>" in Style Review
    And I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

    Examples:
      | id     | view            |
      | 1.3.3  | Collection View |
      | 1.3.5  | Canvas View     |
      | 1.3.8  | Summary View    |
      | 1.3.11 | Grid View       |
```

---

## Architecture

### Page Object Hierarchy

```
BasePage           — navigate, waitForVisible/Hidden, getText, selectDropdown
  └── ScopePage    — openModule, selectProduct/Location, openDatePicker,
                     selectFiscalWeek, submitForm, waitForCheckIcon
        └── [Module]Page  — module-specific navigation, interactions, assertions
```

All module pages extend `ScopePage` and inherit scope form interactions. Step definitions lazy-instantiate page objects and cache them on the world object.

### Core Step Pattern

Steps pass `testData` values to page methods — no hardcoded client data in step files:

```js
When('I select as Product', async function () {
  await getScopePage(this).selectProduct(this.testData.product);
});
```

### Hooks Lifecycle

| Hook | Action |
|---|---|
| `BeforeAll` | Clear `.auth/loggedIn.json`; log run start |
| `Before` | Resolve client tag → set `BASE_URL` → lazy-fetch token → load `testData` → `world.init()` |
| `AfterStep` | Screenshot on step failure |
| `After` | Final screenshot; `world.close()` |

---

## Modules Covered

| Module | Variants |
|---|---|
| Hindsighting Access | BU |
| Style Review | BU |
| Style Color Review | BU |
| Category Recap | BU |
| Performance | BU + TD |
| Aggregate Views | BU + TD |
| History Grid | BU + TD |
| Style Pane | BU |

`_BU` = Bottom Up module, `_TD` = Top Down module.

---

## CI/CD

### Main Workflow (`playwright-cucumber-ci.yml`) — `workflow_dispatch`

| Input | Options | Default |
|---|---|---|
| `client` | Torrid, Boden, Belk, … (13 options) | — |
| `tier` | `qa`, `stage` | `qa` |
| `tags` | e.g. `style-review`, `smoke` | _(none)_ |

Steps: checkout → Node 24 → install → Playwright install → resolve client/URL → write OCI config + key → Docker cred-helper (sets `ACCESS_TOKEN`) → run Cucumber → generate report → GitHub Step Summary → upload artifact.

**Secrets required:** `OCI_AUTOMATION_USER_KEY`, `GCR_SA_KEY`, `OCI_COMPARTMENT_ID`

### PR Gate (`pr-checks.yml`)

Runs ESLint on every PR against all branches.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `OCI_COMPARTMENT_ID is not set` | Add to `.env` or set `ACCESS_TOKEN` directly |
| `Client mismatch` error | One client per run — separate executions per client |
| Auth fails / blank page | Delete `.auth/loggedIn.json` to force fresh token injection |
| `testData` fields undefined | Add a `clients.js` entry for the client code |
| Step timeouts | Increase `setDefaultTimeout` in `hooks.js` |
| Undefined step | Run `npx cucumber-js --dry-run` |
| ESLint failures on PR | Run `npm run lint` locally before pushing |
