# Claude Code Context — Playwright Automation Framework

## Project Overview

BDD automation framework using Playwright and Cucumber.js for end-to-end testing of the Hindsighting and Style Review features. Tests run against QA environments for two clients: **Torrid** and **Boden**.

**Tech Stack:** Node.js, Playwright, Cucumber.js, cucumber-html-reporter, dotenv

---

## Environment Setup

Copy `.env.example` to `.env` and fill in:

```
BASE_URL=https://qa.torrid.oci.s5stratos.com/
EMAIL=your@email.com
PASSWORD=yourpassword
```

**Client URLs:**
- Torrid: `https://qa.torrid.oci.s5stratos.com/`
- Boden: `https://qa.boden.oci.s5stratos.com/`

---

## How to Run

```bash
npm test            # run tests + generate HTML report
npm run test-only   # run tests only (no report)
npm run report      # generate HTML report from last test run
```

> Note: `npm run test-only` and `npm run report` are separate steps. The HTML report is not auto-generated after test-only runs.

---

## Project Structure

```
features/
├── *.feature                  # Gherkin scenarios
├── step_definitions/
│   ├── steps.js               # Hindsighting step definitions
│   └── style_review.steps.js  # Style Review step definitions
└── support/
    ├── world.js               # Cucumber World (browser/page setup)
    └── hooks.js               # Before/After hooks, screenshot capture

pages/
├── BasePage.js                # Shared utilities (selectDropdown, waitForVisible, etc.)
├── HindsightingPage.js        # Hindsighting feature POM
└── StyleReviewPage.js         # Style Review feature POM

tests/
├── utils/
│   ├── authHelper.js          # Authentication with 8-hour session persistence
│   └── calendarHelper.js      # Fiscal week calendar navigation
├── test1.spec.mjs              # Legacy reference spec (not part of BDD suite)
└── example.spec.js            # Legacy reference spec (not part of BDD suite)
```

---

## Key Conventions

**Page Object Model**
- All locators defined in the constructor
- Actions and assertions are methods on the page class
- Step definitions never contain raw locators — always delegate to page objects
- All page objects extend `BasePage`

**Dropdown Selection**
- Always use `BasePage.selectDropdown(inputLocator, optionName)` for fill-then-click dropdowns
- This fills the input, waits for the option to appear, then clicks — never fill and immediately click

**Step Definitions**
- Use lazy page object initialization pattern (instantiate on first use via `getXxxPage(world)` helper)

**Fiscal Week Format**
- Calendar helper expects `"YYYY-W##"` format, e.g. `"2024-W26"`
- Both `-W` and `_W` separators are supported

**Auth Session**
- Session is persisted in `playwright/.auth/user.json` for 8 hours
- If tests fail at login, delete that file to force re-authentication

---

## Known Limitations

- `HindsightingPage.js:30` — `getByRole('button').nth(4)` is a fragile selector (tracked in ENHANCEMENTS.md)
- `calendarHelper.js` assumes DayPicker library CSS class structure
- `ignoreHTTPSErrors: true` in `playwright.config.js` is intentional for the QA environment
- `test1.spec.mjs` and `example.spec.js` are legacy reference files — do not modify or include in BDD suite

---

## Git Conventions

Follows conventional commits:
- `feat:` — new feature or scenario
- `fix:` — bug fix
- `merge:` — merge commits

---

## Future Improvements

See `ENHANCEMENTS.md` for the full list of planned improvements. Add new enhancement ideas there instead of implementing them immediately.
