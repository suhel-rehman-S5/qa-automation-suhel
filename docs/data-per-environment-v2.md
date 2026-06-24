# Data-Per-Environment Plan v2 — Revised After Team Expansion

## What's Changed Since v1

The team has added 6+ feature files (aggregate_views, history_grid, performance, category_recap, style_color_review, style_pane) with 30+ Scenario Outlines. After reviewing all of them, the original plan needs some adjustments.

---

## What the Team Currently Does

Every Scenario Outline has two separate `Examples:` blocks — one for trd-qa and one for bdn-qa:

```gherkin
Scenario Outline: 1.4.1 - Category Summary - Basic Functionality (<env>)
  Given I open the "Bottom Up" module
  And I select "<location>" as Location
  And I select "<product>" as Product
  And I select fiscal week "<startWeek>" to "<endWeek>"
  ...

  Examples:
    | env    | location | product     | startWeek | endWeek  | ... |
    | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | ... |

  Examples:
    | env    | location               | product | startWeek | endWeek  | ... |
    | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | ... |
```

The `env`, `location`, and `product` columns are repeated in every single Examples block across every feature file. That is the duplication the data file eliminates.

---

## Key Observations

### What IS stable per client (good data file candidates)
| Key | trd value | bdn value |
|---|---|---|
| `location` | `Torrid` | `Direct and Marketplace` |
| `product` | `048. Wovens` | `Girls` |
| `flow_toggle` | `New` | `Flow` |
| `module` | `Bottom Up` | `Bottom Up` |

### What is NOT stable (keep in Examples — always inline)
- **`searchTerm`** — test-specific (`Swim` vs `Girl` vs `Denim`), not client-stable
- **`mainView` / `altView`** — client-specific for History Grid (trd=`History Grid`, bdn=`Nested View`) but test-specific elsewhere

### Fiscal weeks — stable enough for a default
Fiscal weeks vary per test but should still be in the data file as **defaults**. When a test doesn't specify weeks, the default loads automatically. When a test needs specific weeks, the inline value overrides. Most tests will override — but the default is always there as a sensible fallback rather than a crash.

### The product caveat
In most scenarios `product = 048. Wovens` for trd. But History Grid 1.7.2–1.7.6 uses `055. Swimwear` for trd specifically. The data file gives the default; inline value overrides when a test needs a different product.

### Client detection — tags always take priority
Current feature files don't have `@trd` or `@bd` tags on scenarios — that doesn't change the approach. The loader always checks for a client tag first, and falls back to BASE_URL reverse lookup only when no tag is found. Today's scenarios hit the BASE_URL path; future scenarios that do carry tags will hit the tag path automatically. The priority is fixed: **tag → BASE_URL**.

---

## Revised Data File

**`config/data/clients.js`** — every key covered; all have defaults. Inline values always override.

```js
'use strict';
module.exports = {
  trd: {
    // Scope
    module:               'Bottom Up',
    location:             'Torrid',
    product:              '048. Wovens',
    fiscalWeekStart:      '2024-W26',
    fiscalWeekEnd:        '2024-W30',

    // Flow
    flow_toggle:          'New',

    // History Grid views (client-specific)
    historyGridMainView:  'History Grid',
    historyGridAltView:   'History Grid RP',

    // View navigation defaults (first/most-used view per module)
    styleReviewView:      'Collection View',
    aggregateView:        'Nested Attribute',
    performanceView:      'Pareto Summary',
    categoryRecapView:    'Category Summary',

    // Search
    searchTerm:           'Denim',

    // Configure
    groupBy:              'Back Type',
    metric:               'FGM %',
    configSearch:         'Sales',

    // Legend / Graph
    legendItem:           'R$ Sales',

    // Export
    exportFormat:         'CSV',

    // Favorites
    favoriteName:         'Test Favorite',
  },

  bd: {
    // Scope
    module:               'Bottom Up',
    location:             'Direct and Marketplace',
    product:              'Girls',
    fiscalWeekStart:      '2024-W30',
    fiscalWeekEnd:        '2024-W36',

    // Flow
    flow_toggle:          'Flow',

    // History Grid views (client-specific)
    historyGridMainView:  'Nested View',
    historyGridAltView:   'List View',

    // View navigation defaults
    styleReviewView:      'Collection View',
    aggregateView:        'Nested Attribute',
    performanceView:      'Pareto Summary',
    categoryRecapView:    'Category Summary',

    // Search
    searchTerm:           'Denim',

    // Configure
    groupBy:              'Back Type',
    metric:               'FGM %',
    configSearch:         'Colour Group',

    // Legend / Graph
    legendItem:           'R$ Sales',

    // Export
    exportFormat:         'CSV',

    // Favorites
    favoriteName:         'Test Favorite',
  },

  // belk, eve, exp ... add as needed
};
```

Default value rationale:
| Key | trd default | bdn default | Reason |
|---|---|---|---|
| `searchTerm` | `Denim` | `Denim` | Most common term across style review, performance, category recap |
| `groupBy` | `Back Type` | `Back Type` | Used in every data-refresh scenario across both clients |
| `metric` | `FGM %` | `FGM %` | Most common configure metric across features |
| `configSearch` | `Sales` | `Colour Group` | From respective history_grid Examples |
| `legendItem` | `R$ Sales` | `R$ Sales` | Used in performance and category_recap for both |
| `exportFormat` | `CSV` | `CSV` | First export type called in every scenario |
| `favoriteName` | `Test Favorite` | `Test Favorite` | Generic — specific names still specified inline |
| `styleReviewView` | `Collection View` | `Collection View` | First/default view in Style Review |
| `aggregateView` | `Nested Attribute` | `Nested Attribute` | Entry view for Aggregate Views |
| `performanceView` | `Pareto Summary` | `Pareto Summary` | Entry view for Performance |
| `categoryRecapView` | `Category Summary` | `Category Summary` | Entry view for Category Recap |

---

## Step Changes — All Parameterized Steps Made Optional

Every `{string}` step across all step files is converted to optional-param regex. The rule is consistent:
- If a value is given inline → use it
- If omitted → read from `this.testData[key]`
- If neither exists → runtime error (forces you to either add it to the data file or provide it inline)

Steps are grouped by whether they have a **data file default now** or are **always inline for now** (no meaningful client-stable default yet, but the step is optional-ready for future).

---

### `steps.js` — Scope steps (data file defaults exist)

```js
When(/^I open the(?: "([^"]+)")? module$/, async function (moduleName) {
  await getScopePage(this).openModule(moduleName ?? this.testData.module);
});

When(/^I select(?: "([^"]+)")? as Product$/, async function (product) {
  await getScopePage(this).selectProduct(product ?? this.testData.product);
});

When(/^I select(?: "([^"]+)")? as Location$/, async function (location) {
  await getScopePage(this).selectLocation(location ?? this.testData.location);
});

When(/^I select fiscal week(?: "([^"]+)" to "([^"]+)")?$/, async function (start, end) {
  await getScopePage(this).selectFiscalWeek(
    start ?? this.testData.fiscalWeekStart,
    end   ?? this.testData.fiscalWeekEnd
  );
});
```

---

### `style_review.steps.js` — parameterized steps

```js
// flow_toggle — data file default exists (trd=New, bdn=Flow)
When(/^I click the(?: "([^"]+)")? Flow Status Toggle$/, async function (name) {
  await getStyleReviewPage(this).clickFlowStatusToggle(name ?? this.testData.flow_toggle);
});

// Always inline — no meaningful client-stable default
When(/^I navigate to(?: "([^"]+)")? in Style Review$/, async function (viewName) {
  await getStyleReviewPage(this).navigateToView(viewName ?? this.testData.styleReviewView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Style Review$/, async function (viewName) {
  await getStyleReviewPage(this).navigateViaFastNav(viewName ?? this.testData.styleReviewView);
});

When(/^I select(?: "([^"]+)")? from the Group By dropdown$/, async function (value) {
  await getStyleReviewPage(this).selectGroupByValue(value ?? this.testData.groupBy);
});

When(/^I search(?: "([^"]+)")? in Style Review Local Search$/, async function (term) {
  await getStyleReviewPage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});

When(/^I toggle the visibility of(?: "([^"]+)")? in Style Review Configure$/, async function (metricName) {
  await getStyleReviewPage(this).toggleMetricInConfigure(metricName ?? this.testData.metric);
});

When(/^I search(?: "([^"]+)")? in the Style Review Configure search box$/, async function (keyword) {
  await getStyleReviewPage(this).searchInConfigureModal(keyword ?? this.testData.configSearch);
});

When(/^I save a Style Review Configure Favorite named(?: "([^"]+)")?$/, async function (name) {
  await getStyleReviewPage(this).saveFavorite(name ?? this.testData.favoriteName);
});

When(/^I export the Style Review Grid as(?: "([^"]+)")?$/, async function (format) {
  await getStyleReviewPage(this).exportGridAs(format ?? this.testData.exportFormat);
});
```

---

### `aggregate_views.steps.js` — parameterized steps

```js
When(/^I navigate to(?: "([^"]+)")? in Aggregate Views$/, async function (viewName) {
  await getPage(this).navigateToView(viewName ?? this.testData.aggregateView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Aggregate Views$/, async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName ?? this.testData.aggregateView);
});

When(/^I right-click the grid and export as(?: "([^"]+)")?$/, async function (format) {
  await getPage(this).rightClickGridAndExport(format ?? this.testData.exportFormat);
});
```

---

### `history_grid.steps.js` — parameterized steps

History Grid view names ARE client-stable (`mainView`/`altView` differ between trd and bdn), so they get data file defaults.

```js
// mainView/altView — client-stable, data file defaults exist
When(/^I navigate to(?: "([^"]+)")? in History Grid$/, async function (viewName) {
  await getPage(this).navigateToView(viewName ?? this.testData.historyGridMainView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in History Grid$/, async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName ?? this.testData.historyGridAltView);
});

When(/^I right-click the History Grid and export as(?: "([^"]+)")?$/, async function (format) {
  await getPage(this).rightClickGridAndExport(format ?? this.testData.exportFormat);
});

When(/^I search(?: "([^"]+)")? in Local Search$/, async function (term) {
  await getPage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});
```

---

### `performance.steps.js` — parameterized steps

```js
When(/^I navigate to(?: "([^"]+)")? in Performance$/, async function (viewName) {
  await getPage(this).navigateToView(viewName ?? this.testData.performanceView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Performance$/, async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName ?? this.testData.performanceView);
});

When(/^I toggle the(?: "([^"]+)")? legend item in the Pareto Details graph$/, async function (name) {
  await getPage(this).toggleLegendItem(name ?? this.testData.legendItem);
});

When(/^I search(?: "([^"]+)")? in Performance Local Search$/, async function (term) {
  await getPage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});

When(/^I toggle the visibility of(?: "([^"]+)")? in Performance Configure$/, async function (metricName) {
  await getPage(this).toggleMetricInConfigure(metricName ?? this.testData.metric);
});
```

---

### `category_recap.steps.js` — parameterized steps

```js
When(/^I navigate to(?: "([^"]+)")? in Category Recap$/, async function (viewName) {
  await getPage(this).navigateToView(viewName ?? this.testData.categoryRecapView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Category Recap$/, async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName ?? this.testData.categoryRecapView);
});

When(/^I toggle the(?: "([^"]+)")? legend item in the Productivity graph$/, async function (name) {
  await getPage(this).toggleLegendItem(name ?? this.testData.legendItem);
});

When(/^I search(?: "([^"]+)")? in Category Recap Local Search$/, async function (term) {
  await getPage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});

When(/^I toggle the visibility of(?: "([^"]+)")? in Category Recap Configure$/, async function (metricName) {
  await getPage(this).toggleMetricInConfigure(metricName ?? this.testData.metric);
});

When(/^I export the Category Recap Grid as(?: "([^"]+)")?$/, async function (format) {
  await getPage(this).exportGridAs(format ?? this.testData.exportFormat);
});
```

---

### Summary — data file keys by usage

| Key in `clients.js` | Used by step | Client default exists now |
|---|---|---|
| `module` | `I open the ... module` | Yes — always Bottom Up |
| `location` | `I select ... as Location` | Yes |
| `product` | `I select ... as Product` | Yes |
| `fiscalWeekStart` | `I select fiscal week` | Yes |
| `fiscalWeekEnd` | `I select fiscal week` | Yes |
| `flow_toggle` | `I click the ... Flow Status Toggle` | Yes — trd=New, bdn=Flow |
| `historyGridMainView` | `I navigate to ... in History Grid` | Yes — trd=History Grid, bdn=Nested View |
| `historyGridAltView` | `I navigate to ... via Fast Nav in History Grid` | Yes — trd=History Grid RP, bdn=List View |
| `searchTerm` | All local search steps | Yes — trd=Denim, bdn=Denim |
| `groupBy` | `I select ... from Group By dropdown` | Yes — Back Type (both) |
| `metric` | All configure toggle steps | Yes — FGM % (both) |
| `legendItem` | Legend toggle steps | Yes — R$ Sales (both) |
| `exportFormat` | All export steps | Yes — CSV (both); specify Excel inline when needed |
| `favoriteName` | Favorite steps | Yes — Test Favorite (both); specific names still inline |
| `configSearch` | Configure search steps | Yes — trd=Sales, bdn=Colour Group |
| `styleReviewView` | Navigate steps in Style Review | Yes — Collection View (both) |
| `aggregateView` | Navigate steps in Aggregate Views | Yes — Nested Attribute (both) |
| `performanceView` | Navigate steps in Performance | Yes — Pareto Summary (both) |
| `categoryRecapView` | Navigate steps in Category Recap | Yes — Category Summary (both) |

---

## Impact on Feature Files

### What can be removed from Examples blocks
After adopting optional-param steps:
- `env` column — was documentation only; can be dropped (or kept as a label, it doesn't matter)
- `location` column — step becomes `I select as Location`, reads from data file
- `product` column — step becomes `I select as Product`, reads from data file (unless test-specific)

### What stays in Examples blocks
- `startWeek` / `endWeek` — always test-specific, always inline
- `midStart` / `midEnd` — always test-specific
- `flow_toggle` — stays in Examples for now (not made optional in step)
- `searchTerm`, `search1`, `search2` — test-specific
- `view`, `id`, `groupBy`, `metric`, `mainView`, `altView` — test-specific

### Before vs after (category_recap 1.4.3 as example)

**Before:**
```gherkin
Examples:
  | id    | view             | env    | location | product     | startWeek | endWeek  |
  | 1.4.3 | Category Summary | trd-qa | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 |
  | 1.4.5 | Product Mix      | trd-qa | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 |
  | 1.4.8 | Productivity     | trd-qa | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 |

Examples:
  | id    | view             | env    | location               | product | startWeek | endWeek  |
  | 1.4.3 | Category Summary | bdn-qa | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 |
  | 1.4.5 | Product Mix      | bdn-qa | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 |
  | 1.4.8 | Productivity     | bdn-qa | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 |
```

**After (steps become `I select as Location`, `I select as Product`):**
```gherkin
Examples: TRD
  | id    | view             | startWeek | endWeek  |
  | 1.4.3 | Category Summary | 2024-W01  | 2024-W10 |
  | 1.4.5 | Product Mix      | 2024-W01  | 2024-W10 |
  | 1.4.8 | Productivity     | 2024-W01  | 2024-W10 |

Examples: BDN
  | id    | view             | startWeek | endWeek  |
  | 1.4.3 | Category Summary | 2024-W26  | 2024-W30 |
  | 1.4.5 | Product Mix      | 2024-W26  | 2024-W30 |
  | 1.4.8 | Productivity     | 2024-W26  | 2024-W30 |
```

Each Examples block shrinks by 2 columns (`location`, `product`) and drops the `env` label column.

### Override when product differs (history_grid 1.7.2)

When a test needs a non-default product, the inline value still works:
```gherkin
Examples: TRD
  | location | product       | startWeek | endWeek  | ... |
  | Torrid   | 055. Swimwear | 2024-W30  | 2024-W36 | ... |
```
OR with the optional-param step the team just provides the value inline and it overrides:
```gherkin
And I select "055. Swimwear" as Product   ← explicit: overrides data file
```

---

## What Still Holds From v1

1. **Single data file** — `config/data/clients.js` — ✓ unchanged
2. **Loader** — `config/data/index.js` with BASE_URL reverse lookup — ✓ unchanged  
3. **World constructor** — add `super(options)` + `this.testData = {}` — ✓ unchanged
4. **Hooks.js** — `this.testData = { ...loadEnvData(clientCode) }` before `this.init()` — ✓ unchanged
5. **Optional-param regex steps** for module, product, location — ✓ unchanged
6. **Fiscal week step stays mandatory** — new decision from this review

## What Changed From v1

| Item | v1 | v2 |
|---|---|---|
| Data file keys | `fiscalWeekStart`, `fiscalWeekEnd` included | still included — as defaults, not requirements |
| `flow_toggle` key | not included | added (trd=New, bdn=Flow); available in testData, step stays explicit for now |
| Step changes | 4 optional-param steps (scope only) | ALL `{string}` steps across all step files made optional-param |
| Feature file migration | migrate scope steps | migrate any step where the value is client-stable; test-specific values stay inline |
| Client detection | tag-first, BASE_URL fallback | same — tag always takes priority regardless of current usage |

---

## Files to Create
- `config/data/clients.js`
- `config/data/index.js`

## Files to Modify
- `features/support/world.js` — add constructor + `this.testData = {}`
- `features/support/hooks.js` — import loadEnvData, set `this.testData` before `this.init()`
- `features/step_definitions/steps.js` — 4 scope steps to optional-param regex
- `features/step_definitions/style_review.steps.js` — all `{string}` steps to optional-param
- `features/step_definitions/aggregate_views.steps.js` — all `{string}` steps to optional-param
- `features/step_definitions/history_grid.steps.js` — all `{string}` steps to optional-param
- `features/step_definitions/performance.steps.js` — all `{string}` steps to optional-param
- `features/step_definitions/category_recap.steps.js` — all `{string}` steps to optional-param

## Feature File Migration (optional, incremental)
Remove `env`, `location`, `product` columns from Examples blocks.
Replace `I select "<location>" as Location` with `I select as Location`.
Replace `I select "<product>" as Product` with `I select as Product` (or keep inline if product is non-default).
Keep all fiscal week steps exactly as-is.

---

## Pitfalls

- **`super(options)` mandatory** — omitting it silently breaks `this.attach()`
- **Client code for Boden is `bd`** — must match `CLIENT_ENV_MAP` key and `clients.js` key
- **BASE_URL reverse lookup normalisation** — `bd.qa` URL ends with `/#/`; loader strips trailing `/#/` before comparing
- **Non-default product scenarios** — History Grid 1.7.2–1.7.6 uses `055. Swimwear` for trd; use inline `I select "055. Swimwear" as Product` for those
- **`??` not `||`** for fallback — `??` is nullish coalescing, correctly handles falsy-but-valid values
- **No tags on current feature files** — client detection runs entirely via BASE_URL reverse lookup; tag-based detection is a nice-to-have for future
