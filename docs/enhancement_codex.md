# Playwright Cucumber Framework Enhancements

Last updated: 2026-04-30

This document captures framework enhancement opportunities identified during the Codex review of the current Playwright + Cucumber automation setup.

## Current Strengths

- Playwright + Cucumber BDD structure is already in place.
- Page Object Model is used through `BasePage`, `ScopePage`, and module-specific page classes.
- Authentication and fiscal calendar selection are centralized in utility helpers.
- Cucumber JSON/HTML reporting exists.
- CI workflow draft exists under `.github/workflows/`.
- Coverage tracking exists in `docs/test-coverage.md`.
- `npx cucumber-js --dry-run` passed structurally with 9 scenarios and 84 steps.

## High Priority Enhancements

### 1. Align Cucumber Runtime With Playwright Config

Current Cucumber execution launches Chromium directly in `features/support/world.js`, so many settings from `playwright.config.js` are not actually governing Cucumber runs.

Recommended improvements:

- Create a shared browser/context factory for Cucumber.
- Reuse settings for headless mode, tracing, video, screenshots, storage state, and browser options.
- Avoid maintaining separate runtime behavior for Playwright specs and Cucumber scenarios.
- Make browser/headless behavior environment-driven, especially for CI.

### 2. Fix CI Failure Handling and Secret Usage

The workflow currently uses `continue-on-error: true`, which can allow failed test runs to appear successful.

Recommended improvements:

- Remove `continue-on-error: true` from the test execution step.
- Use GitHub secrets for `EMAIL` and `PASSWORD`.
- Upload reports, traces, screenshots, and videos with `if: always()`.
- Add push and pull request triggers when the suite is stable.
- Consider separate smoke and regression jobs.

### 3. Improve Authentication Design

Authentication is currently called from every scenario setup, even when a valid storage state already exists.

Recommended improvements:

- Authenticate once per test run where possible.
- Store separate auth state files per environment/client/user.
- Add stronger validation for expired or invalid sessions.
- Detect wrong password, MFA prompts, locked accounts, and unexpected login screens.
- Make password handling consistent with `.env.example`; currently `authHelper.js` decodes `PASSWORD` as base64, while docs imply a plain password.

### 4. Replace Fragile Selectors

Some selectors are likely to become flaky as coverage grows.

Examples:

- `page.getByRole('button').nth(4)` in `pages/ScopePage.js`
- Navigation links with exact text and leading spaces in `pages/StyleReviewPage.js`
- CSS class selectors tied to UI library internals

Recommended improvements:

- Prefer `data-qa` or `data-testid` attributes for stable automation hooks.
- Replace positional selectors with named role selectors or test IDs.
- Add stable selectors for submit buttons, view tabs, spinners, warning messages, configure dialogs, grid controls, filters, and export actions.

### 5. Reduce Flaky Waits

The calendar helper uses a fixed timeout while navigating months. Data refresh validation also assumes the spinner will always become visible.

Recommended improvements:

- Replace `page.waitForTimeout(300)` in `tests/utils/calendarHelper.js` with state-based waits.
- Wait for calendar header/month content to change after clicking next/previous.
- Make data refresh validation resilient when refresh completes too quickly to observe a spinner.
- Prefer assertions on final UI state, data state, or network completion where possible.

### 6. Clean Up Environment and Tag Strategy

The `local` Cucumber profile runs scenarios tagged with environment tags like `@trd-qa` or `@bdn-qa`, but current feature files do not consistently use those tags.

Recommended improvements:

- Decide between tag-based environment selection and `CLIENT`/`BASE_URL` environment variables.
- Keep one clear approach across local and CI execution.
- Add scripts for common test subsets.

Example scripts:

```json
{
  "test:smoke": "cucumber-js --tags \"@smoke\"",
  "test:regression": "cucumber-js --tags \"@regression\"",
  "test:wip": "cucumber-js --tags \"@wip\"",
  "test:style-review": "cucumber-js features/style_review.feature"
}
```

## Medium Priority Enhancements

### Code Quality

- Add ESLint and Prettier.
- Add `npm run lint` and `npm run format`.
- Enforce `const`/`let` usage instead of `var`.
- Standardize indentation and quote style.
- Consider adding JSDoc consistently for page objects and helpers.

### Reporting

- Include client, base URL, browser, branch, commit SHA, and execution timestamp in report metadata.
- Keep only the latest few HTML reports locally to avoid report buildup.
- Attach screenshots only on failure, unless final-state screenshots are intentionally required.
- Upload Playwright traces and videos as CI artifacts.
- Optionally add email or Slack notification after CI runs.

### Test Data Management

- Move repeated values such as product, location, fiscal weeks, and group-by values into fixtures or config.
- Keep client-specific data separate where Torrid and Boden differ.
- Add named test data profiles for smoke, regression, and edge cases.

### Assertion Quality

Current checks often verify that a check icon or some text is visible. Stronger assertions will catch more real regressions.

Recommended improvements:

- Validate selected product/location/week in the scope summary.
- Validate warning text and absence/presence conditions.
- Validate table/card counts after filters and searches.
- Validate selected group-by values.
- Validate sort order where sorting is tested.
- Validate export/print actions with observable outcomes.

### Legacy Spec Cleanup

`tests/test1.spec.js` appears to be a legacy Playwright spec and currently contains raw selectors and a helper call that does not match the current helper signature.

Recommended improvements:

- Move legacy specs to an archive folder or exclude them from Playwright test runs.
- Keep the main automation suite Cucumber-first if that is the intended framework direction.
- Avoid duplicated flows between raw Playwright specs and Cucumber scenarios.

## Coverage Enhancements

Current Style Review coverage is tracked as 7 automated out of 17 total cases.

Recommended next coverage targets:

- Collection View basic functionality.
- Canvas View basic functionality.
- Summary View basic functionality.
- Grid View basic functionality.
- Configure workflows for Summary, Grid, Flow Type, and Top TY vs LY.
- Local search with single term and semicolon-separated terms.
- Sort ascending and descending.
- Session filter add/remove workflows.
- Scope adjustment refresh behavior.
- Print view validation.
- CSV and Excel export validation.

## Suggested Roadmap

### Phase 1: Stabilize the Framework

- Align Cucumber runtime with Playwright configuration.
- Fix CI failure handling and secrets.
- Improve auth setup and session validation.
- Replace the most fragile selectors.
- Remove fixed waits from core helpers.

### Phase 2: Improve Maintainability

- Add linting and formatting.
- Clean up tag and environment strategy.
- Improve report metadata and artifact handling.
- Move repeated test data into fixtures/config.
- Clean up or archive legacy specs.

### Phase 3: Expand Functional Coverage

- Complete remaining Style Review scenarios.
- Add stronger assertions for existing scenarios.
- Add negative, boundary, and empty-data scenarios.
- Add smoke/regression tag split.

### Phase 4: Advanced Quality Gates

- Add multi-browser execution for regression or nightly runs.
- Add visual regression checks for stable screens.
- Add network/API-level validations where useful.
- Add scheduled CI runs and stakeholder notifications.

## Recommended First Five Actions

1. Fix `.github/workflows/playwright-cucumber-ci.yml` so failed tests fail the job and credentials come from secrets.
2. Replace `page.getByRole('button').nth(4)` with a stable selector.
3. Make Cucumber browser/context creation reuse Playwright-style config values.
4. Remove `waitForTimeout` from the fiscal calendar helper.
5. Add `test:smoke`, `test:regression`, and `test:style-review` scripts.
