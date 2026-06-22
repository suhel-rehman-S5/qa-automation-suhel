# Draft Plan: Data-Per-Environment Override System

## Context

The framework supports 13+ clients across QA and Stage tiers. Test data (product, location, fiscal weeks etc.) is currently hardcoded in feature files. The goal is to load client+tier-specific defaults automatically so the same steps work across environments. Inline `{string}` values in steps or Scenario Outline Examples always take priority over the data file.

**Override priority (highest → lowest):**
1. Inline `{string}` value from Gherkin step or Scenario Outline Examples — always wins, no change needed
2. Data file loaded automatically at runtime — the default

No new DataTable override step. Existing parameterized `{string}` steps are the override mechanism.

---

## Current Framework (post-refactor)

### Tag format
Tags are now just the client code: `@trd`, `@bd`, `@belk` etc. — not `@trd-qa`.

### Tier detection
`process.env.ENV_TIER || 'qa'` — set in `.env` or CI environment. Defaults to `qa`.

### Client + URL mapping (`config/environments.js`)
`CLIENT_ENV_MAP` is the source of truth — maps client code → tier → URL:
```js
CLIENT_ENV_MAP = {
  trd:  { qa: 'https://qa.torrid.oci.s5stratos.com/',  stage: 'https://asst.upgrade.torrid.s5stratos.com/' },
  bd:   { qa: 'https://qa.boden.oci.s5stratos.com/#/', stage: 'https://upgrade.boden.s5stratos.com/' },
  // ... 11 more clients (belk, eve, exp, loft, los, ann, atfs, lp, tb, aeo, aer)
}
```

### How the Before hook currently detects client + URL
```js
const clientCode = tags.find(t => CLIENT_ENV_MAP[t]);   // e.g. 'trd'
const tier       = process.env.ENV_TIER || 'qa';
const url        = CLIENT_ENV_MAP[clientCode][tier];
process.env.BASE_URL = url;
```

### When no tag is used (BASE_URL set in .env)
The hook logs "No client tag found — BASE_URL unchanged". Client and tier must be inferred from `BASE_URL` by reverse-looking up in `CLIENT_ENV_MAP`.

---

## Detection Logic for Data Loading

**With tag** (`@trd` on the scenario):
- `clientCode` already resolved by the Before hook
- `tier = process.env.ENV_TIER || 'qa'`
- Load `config/data/{tier}.js`[clientCode]

**Without tag** (only `BASE_URL` in `.env`):
- Scan `CLIENT_ENV_MAP` to find which entry's URL matches `process.env.BASE_URL`
- Extract `clientCode` and `tier` from that entry

Stage URLs have a different pattern than QA (`asst.upgrade.torrid...` vs `qa.torrid...`), so URL string parsing is not reliable — the `CLIENT_ENV_MAP` reverse lookup is the correct approach.

---

## Data File Structure

One file — `config/data/clients.js` — nested by client code. QA and stage share the same test data. If a client's stage data ever diverges, that client's key can be split out at that point.

**`config/data/clients.js`**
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
  bd: {
    module:          'Bottom Up',
    product:         '',       // TODO: confirm Boden product name
    location:        'Boden',
    fiscalWeekStart: '2024-W01',
    fiscalWeekEnd:   '2024-W10',
  },
  // belk, eve, exp, loft, los, ann, atfs, lp, tb, aeo, aer — add as needed
};
```

Adding a new client = one new key in this file.

---

## Implementation Steps

### 1. Create `config/data/clients.js`
Single file, nested by client code (`trd`, `bd`, etc.).

### 2. Create `config/data/index.js` — loader
Loads client data by resolving the client code from the tag or by reverse-looking up `BASE_URL` in `CLIENT_ENV_MAP`.

```js
'use strict';

const { CLIENT_ENV_MAP } = require('../environments');

function resolveClientCode(clientCode) {
  // Path 1: clientCode already known (passed from Before hook via tag)
  if (clientCode) return clientCode;

  // Path 2: reverse-lookup BASE_URL in CLIENT_ENV_MAP (no tag, BASE_URL set in .env)
  const baseUrl = (process.env.BASE_URL || '').replace(/[/#]+$/, '');
  if (baseUrl) {
    for (const [code, tiers] of Object.entries(CLIENT_ENV_MAP)) {
      for (const url of Object.values(tiers)) {
        if (url.replace(/[/#]+$/, '') === baseUrl) return code;
      }
    }
  }

  return null;
}

function loadEnvData(clientCode) {
  const client = resolveClientCode(clientCode);
  if (!client) {
    console.warn('[data-loader] Could not resolve client from tag or BASE_URL.');
    return {};
  }
  const clients = require('./clients');
  if (!clients[client]) {
    console.warn(`[data-loader] No data entry for client "${client}" in clients.js.`);
    return {};
  }
  return clients[client];
}

module.exports = { loadEnvData };
```

URL normalisation (`.replace(/[/#]+$/, '')`) handles the `bd` QA URL ending with `/#/`.

### 3. Modify `features/support/world.js`
Add `constructor(options) { super(options); this.testData = {}; }`:

```js
constructor(options) {
  super(options);
  this.testData = {};
}
```

**Critical:** `super(options)` is required — without it `this.attach()` in hooks silently breaks.

### 4. Modify `features/support/hooks.js`
After resolving `clientCode`, load data **before** `this.init()`:

```js
const { loadEnvData } = require('../../config/data/index');

// In Before hook, after clientCode is determined:
this.testData = { ...loadEnvData(clientCode || null) };
await this.init();
```

The spread `{ ...loadEnvData(...) }` gives each scenario a fresh copy — no data leakage between scenarios.

### 5. Modify `features/step_definitions/steps.js`
**No new steps.** Instead, existing steps are modified to:
- Move the inline value to the **end** of the step text
- Make it **optional** via regex — when omitted, the step reads from `this.testData`

```js
// Module
When(/^I open the(?: "([^"]+)")? module$/, async function (moduleName) {
  const value = moduleName ?? this.testData.module;
  await getScopePage(this).openModule(value);
});

// Product
When(/^I select(?: "([^"]+)")? as Product$/, async function (product) {
  const value = product ?? this.testData.product;
  await getScopePage(this).selectProduct(value);
});

// Location
When(/^I select(?: "([^"]+)")? as Location$/, async function (location) {
  const value = location ?? this.testData.location;
  await getScopePage(this).selectLocation(value);
});

// Fiscal week — both params optional together
When(/^I select fiscal week(?: "([^"]+)" to "([^"]+)")?$/, async function (start, end) {
  const startWeek = start ?? this.testData.fiscalWeekStart;
  const endWeek   = end   ?? this.testData.fiscalWeekEnd;
  await getScopePage(this).selectFiscalWeek(startWeek, endWeek);
});
```

Existing feature files that pass values inline (`I select "048. Wovens" as Product`) continue to work — the regex still matches. Only the step that omits the value is new behaviour.

---

## Step Text — Before vs After

The inline value moves to the end and becomes optional. When omitted, the step reads from `this.testData`. When provided, it overrides.

| Old step text | New step text (value at end, optional) |
|---|---|
| `I open the "Bottom Up" module` | `I open the "Bottom Up" module` ✓ still works |
| — | `I open the module` ← reads from data file |
| `I select "048. Wovens" as Product` | `I select "048. Wovens" as Product` ✓ still works |
| — | `I select as Product` ← reads from data file |
| `I select "Torrid" as Location` | `I select "Torrid" as Location` ✓ still works |
| — | `I select as Location` ← reads from data file |
| `I select fiscal week "W01" to "W10"` | `I select fiscal week "W01" to "W10"` ✓ still works |
| — | `I select fiscal week` ← both from data file |

---

## Usage Patterns in Feature Files

### Pattern A — All data from env defaults (omit values entirely)
Applies to `hindsighting_access.feature`. Drop the hardcoded values, add the client tag — works for every client without any other change.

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

**After (same feature runs for @trd, @bd, @belk etc. by swapping the tag):**
```gherkin
@trd
Scenario: User accesses Hindsighting and selects fiscal week
  When I open the module
  And I select as Product
  And I select as Location
  And I open the Hindsighting period date picker
  And I select fiscal week
  And I submit the form
  Then I should see the check icon
  And I should see the scope text in the navbar
```

---

### Pattern B — Mix: some from data file, some inline
Applies to `style_review.feature` — product varies per Examples row (stays inline), location always env default (omit value), fiscal week is test-specific (stays inline).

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
@trd @smoke @style-review @collection-view
Scenario Outline: 1.3.1 - Collection View threshold warning for <product>
  Given I open the module
  And I select "<product>" as Product               ← inline: varies per Examples row
  And I select as Location                          ← no value: reads from data file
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

**Data Refresh scenarios — module/product/location/dates all from data file; only view/groupBy vary:**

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
@trd @style-review @data-refresh
Scenario Outline: <id> - <view> - Data Refresh
  Given I open the module
  And I select as Product
  And I select as Location
  And I open the Hindsighting period date picker
  And I select fiscal week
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

### Pattern C — Existing hardcoded steps (no change needed)
All current feature files with hardcoded values (`I select "048. Wovens" as Product`) continue to work as-is — the regex still matches. Migration is optional and incremental.

---

## Files to Create
- `config/data/clients.js` — single data file, all clients
- `config/data/index.js` — loader with client resolution + BASE_URL reverse lookup

## Files to Modify
- `features/support/world.js` — add constructor + `this.testData = {}`
- `features/support/hooks.js` — import loadEnvData, set `this.testData` before `this.init()`
- `features/step_definitions/steps.js` — convert 4 existing steps to optional-param regex pattern

## Files NOT changed
- `config/environments.js` — already restructured; data loader imports from it
- Any step definition not listed above — untouched

---

## Verification

1. `npx cucumber-js --dry-run` — all step patterns resolve without ambiguity
2. Run existing feature files unmodified (`I select "048. Wovens" as Product`) — all tests pass (regression, old step text still matches regex)
3. Write a `@trd` scenario omitting all values (`I select as Product`, `I select as Location` etc.) — confirm `048. Wovens` / `Torrid` are used
4. Write a `@trd` Scenario Outline passing `"<product>" as Product` — confirm Examples value wins over data file
5. Set `BASE_URL=https://qa.torrid.oci.s5stratos.com/` in `.env` with no tag — confirm trd data loads via reverse lookup

---

## Pitfalls

- **`super(options)` mandatory** in World constructor — omitting it silently breaks `this.attach()`
- **Client code for Boden is `bd`** — must match the key in `CLIENT_ENV_MAP` and `clients.js`
- **BASE_URL trailing slash / hash** — `bd.qa` URL ends with `/#/`; loader normalises both sides with `.replace(/[/#]+$/, '')` before comparing
- **`null` vs `undefined` in optional regex capture** — when the optional group is absent, Cucumber passes `undefined`; use `??` (nullish coalescing), not `||`, so falsy values like `'0'` or `''` are handled correctly
- **New client onboarding** — add one key to `CLIENT_ENV_MAP` in `environments.js` + one key in `clients.js`
