# Plan: Data-Per-Environment Override System

## Context

The framework supports multiple environments (trd-qa, bdn-qa, more coming) but test data is hardcoded in feature files. The goal is to load client+env-specific defaults automatically so the same steps work across environments. When data is provided inline in an existing `{string}` step or Scenario Outline Examples, that inline value takes priority over the data file.

**Override priority (highest → lowest):**
1. Inline `{string}` value from Gherkin step or Scenario Outline Examples (always wins — no change needed)
2. Env data file loaded automatically at runtime (lowest, the default)

No new DataTable override step. Existing parameterized `{string}` steps are the override mechanism.

---

## URL Pattern

```
https://{envType}.{clientName}.oci.s5stratos.com/
         ↑         ↑
         qa        torrid → trd
         stage     boden  → bdn
```

Known URLs:
- Torrid QA: `https://qa.torrid.oci.s5stratos.com/`
- Boden QA:  `https://qa.boden.oci.s5stratos.com/`

`environments.js` stays unchanged. All detection is by parsing the tag or the BASE_URL.

---

## Detection Logic

**From tag (e.g. `@trd-qa`):**
```
'trd-qa'.split('-') → client='trd', envType='qa'
```

**From BASE_URL (no tag):**
```
hostname = 'qa.torrid.oci.s5stratos.com'
parts[0] = 'qa'     → envType
parts[1] = 'torrid' → CLIENT_MAP['torrid'] = 'trd' → client
```

`CLIENT_MAP` in `config/data/index.js`:
```js
const CLIENT_MAP = { torrid: 'trd', boden: 'bdn' };
```
Adding a new client = one line in CLIENT_MAP + one key in the data file.

---

## Data File Structure

Two files keyed by client. Adding a new client = one new key inside the existing file.

**`config/data/qa.js`**
```js
'use strict';
module.exports = {
  trd: {
    module:          'Bottom Up',
    product:         '048. Wovens',
    location:        'Torrid',
    fiscalWeekStart: '2024-W01',
    fiscalWeekEnd:   '2024-W10',
  },
  bdn: {
    module:          'Bottom Up',
    product:         'Core',       // confirm actual Boden product name
    location:        'Boden',      // confirm actual Boden location name
    fiscalWeekStart: '2024-W01',
    fiscalWeekEnd:   '2024-W10',
  },
};
```

**`config/data/stage.js`** — same structure, stage values (placeholders until stage data is known).

---

## Implementation Steps

### 1. Create `config/data/qa.js`
Nested by client key.

### 2. Create `config/data/stage.js`
Same shape, stage values (placeholders).

### 3. Create `config/data/index.js` — loader + resolver
```js
'use strict';

const CLIENT_MAP = { torrid: 'trd', boden: 'bdn' };

function resolveClientAndEnv(envTag) {
  // Path 1: from Cucumber tag, e.g. 'trd-qa'
  if (envTag) {
    const parts = envTag.split('-');
    if (parts.length >= 2) {
      return { client: parts[0], envType: parts[1] };
    }
  }
  // Path 2: parse BASE_URL
  const baseUrl = process.env.BASE_URL;
  if (baseUrl) {
    try {
      const { hostname } = new URL(baseUrl);
      const segments = hostname.split('.');
      const envType = segments[0];
      const client  = CLIENT_MAP[segments[1]];
      if (client && envType) return { client, envType };
    } catch { /* invalid URL — fall through */ }
  }
  return null;
}

function loadEnvData(envTag) {
  const resolved = resolveClientAndEnv(envTag);
  if (!resolved) {
    console.warn('[data-loader] Could not resolve client/envType from tag or BASE_URL.');
    return {};
  }
  const { client, envType } = resolved;
  try {
    const envData = require(`./${envType}`);
    if (!envData[client]) {
      console.warn(`[data-loader] No data for client "${client}" in ${envType}.js.`);
      return {};
    }
    return envData[client];
  } catch (err) {
    if (err.code === 'MODULE_NOT_FOUND') {
      console.warn(`[data-loader] No data file for envType "${envType}".`);
      return {};
    }
    throw err;
  }
}

module.exports = { loadEnvData };
```

### 4. Modify `features/support/world.js`
Add `constructor(options) { super(options); this.testData = {}; }` and two methods.

```js
mergeData(hash) {
  Object.assign(this.testData, hash);
}

resolveData(key, inlineValue) {
  if (inlineValue !== undefined && inlineValue !== null && inlineValue !== '') {
    return inlineValue;
  }
  if (this.testData[key] !== undefined && this.testData[key] !== '') {
    return this.testData[key];
  }
  throw new Error(
    `[testData] No value for key "${key}". Add it to config/data/<envType>.js under the client key.`
  );
}
```

**Critical:** `super(options)` is required — without it `this.attach()` in hooks silently breaks.

### 5. Modify `features/support/hooks.js`
Set `this.testData` before `this.init()`:
```js
const { loadEnvData } = require('../../config/data/index');

// in Before hook, after envTag is determined and BASE_URL is set:
this.testData = { ...loadEnvData(envTag || null) };
await this.init();
```

### 6. Modify `features/step_definitions/steps.js`
Add `Given` to the import. Append new "configured" steps — **do not touch existing steps**:

```js
When('I open the configured module', async function () {
  await getScopePage(this).openModule(this.resolveData('module'));
});

When('I select the configured product', async function () {
  await getScopePage(this).selectProduct(this.resolveData('product'));
});

When('I select the configured location', async function () {
  await getScopePage(this).selectLocation(this.resolveData('location'));
});

When('I select the configured fiscal week range', async function () {
  await getScopePage(this).selectFiscalWeek(
    this.resolveData('fiscalWeekStart'),
    this.resolveData('fiscalWeekEnd')
  );
});
```

---

## Usage Patterns in Feature Files

### Pattern A — All data from env defaults
Use "configured" steps when all data comes from the env data file.
Applies to `hindsighting_access.feature` — module, product, location, and fiscal week are all trd-qa defaults.

**Before:**
```gherkin
Scenario: User accesses Hindsighting and selects fiscal week
  When I open the "Bottom Up" module
  And I select "048. Wovens" as Product
  And I select "Torrid" as Location
  And I open the Hindsighting period date picker
  And I select fiscal week "2024-W01" to "2024-W10"
  And I submit the form
  Then I should see the check icon
  And I should see the scope text in the navbar
```

**After (works for trd-qa AND bdn-qa without any change):**
```gherkin
@trd-qa
Scenario: User accesses Hindsighting and selects fiscal week
  When I open the configured module
  And I select the configured product
  And I select the configured location
  And I open the Hindsighting period date picker
  And I select the configured fiscal week range
  And I submit the form
  Then I should see the check icon
  And I should see the scope text in the navbar
```

---

### Pattern B — Mix: some from env defaults, some inline
Use "configured" steps for shared data, keep `{string}` steps for values that vary per scenario.
Applies to `style_review.feature` 1.3.1 — product varies per Examples row, location is always env default, fiscal week is specific to this test so stays inline.

**Before:**
```gherkin
@smoke @style-review @collection-view
Scenario Outline: 1.3.1 - Collection View threshold warning for <product>
  Given I open the "Bottom Up" module
  And I select "<product>" as Product
  And I select "Torrid" as Location
  And I open the Hindsighting period date picker
  And I select fiscal week "2024-W26" to "2024-W30"
  And I submit the form
  When I navigate to Style Review
  And I navigate to Collection View
  Then the data threshold warning should be "<expected>"

  Examples:
    | product        | expected    |
    | 048. Wovens    | visible     |
    | 123. Lovesick  | not visible |
```

**After:**
```gherkin
@trd-qa @smoke @style-review @collection-view
Scenario Outline: 1.3.1 - Collection View threshold warning for <product>
  Given I open the configured module
  And I select "<product>" as Product               ← inline: varies per Examples row
  And I select the configured location              ← from env defaults (Torrid / Boden)
  And I open the Hindsighting period date picker
  And I select fiscal week "2024-W26" to "2024-W30" ← inline: specific to this test
  And I submit the form
  When I navigate to Style Review
  And I navigate to Collection View
  Then the data threshold warning should be "<expected>"

  Examples:
    | product        | expected    |
    | 048. Wovens    | visible     |
    | 123. Lovesick  | not visible |
```

For the Data Refresh scenarios (1.3.3, 1.3.5 etc.) where module/product/location/fiscal week are always the same env defaults and only `view`/`groupBy`/`toggle` vary — those can go fully "configured":

**Before:**
```gherkin
@style-review @data-refresh
Scenario Outline: <id> - <view> - Data Refresh
  Given I open the "Bottom Up" module
  And I select "048. Wovens" as Product
  And I select "Torrid" as Location
  And I open the Hindsighting period date picker
  And I select fiscal week "2024-W01" to "2024-W10"
  And I submit the form
  When I navigate to Style Review
  And I navigate to "<view>" in Style Review
  And I select "<groupBy>" from the Group By dropdown
  Then the data should refresh with a spinner and check icon

  Examples:
    | id     | view            | groupBy   |
    | 1.3.3  | Collection View | Back Type |
    | 1.3.5  | Canvas View     | Back Type |
    | 1.3.8  | Summary View    | Back Type |
    | 1.3.11 | Grid View       | Back Type |
```

**After:**
```gherkin
@trd-qa @style-review @data-refresh
Scenario Outline: <id> - <view> - Data Refresh
  Given I open the configured module
  And I select the configured product
  And I select the configured location
  And I open the Hindsighting period date picker
  And I select the configured fiscal week range
  And I submit the form
  When I navigate to Style Review
  And I navigate to "<view>" in Style Review        ← inline: varies per Examples row
  And I select "<groupBy>" from the Group By dropdown ← inline: varies per Examples row
  Then the data should refresh with a spinner and check icon

  Examples:
    | id     | view            | groupBy   |
    | 1.3.3  | Collection View | Back Type |
    | 1.3.5  | Canvas View     | Back Type |
    | 1.3.8  | Summary View    | Back Type |
    | 1.3.11 | Grid View       | Back Type |
```

---

### Pattern C — Existing steps, no change needed
All current hardcoded `{string}` steps continue to work exactly as before. No migration is required — it is optional and can be done incrementally.

---

## Files to Create
- `config/data/qa.js`
- `config/data/stage.js`
- `config/data/index.js`

## Files to Modify
- `features/support/world.js` — constructor + mergeData + resolveData
- `features/support/hooks.js` — import loadEnvData, set this.testData before init
- `features/step_definitions/steps.js` — add Given import + 4 new "configured" steps

## Files NOT changed
- `config/environments.js` — stays as-is
- All existing step definitions — untouched

---

## Verification

1. `npx cucumber-js --dry-run` — all step patterns resolve without ambiguity
2. Run existing `style_review.feature` unmodified — all tests pass (regression)
3. `@trd-qa` scenario with all "configured" steps — confirm `048. Wovens` / `Torrid` used
4. `@trd-qa` Scenario Outline with `"<product>" as Product` — confirm Examples value wins
5. Remove tag, set `BASE_URL=https://qa.torrid.oci.s5stratos.com/` in `.env` — confirm trd data loads
6. Set unknown BASE_URL — confirm warning appears, no crash

---

## Pitfalls

- **`super(options)` mandatory** — omitting it silently breaks `this.attach()`
- **Boden product/location** in `qa.js` are placeholders — confirm real values before running against bdn
- **Stage data** in `stage.js` are placeholders — fill in before running against stage
- **Tag format assumption** — `split('-')[0]` = client, `[1]` = envType. Works for `trd-qa`, `bdn-stage`. If a future tag uses a different convention, update the parser.
