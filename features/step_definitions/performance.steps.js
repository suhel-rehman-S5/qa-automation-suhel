const { When, Then } = require('@cucumber/cucumber');
const { PerformancePage } = require('../../pages/PerformancePage');

/**
 * @param {any} world
 * @returns {PerformancePage}
 */
function getPage(world) {
  if (!world.performancePage) {
    world.performancePage = new PerformancePage(world.page);
  }
  return world.performancePage;
}

// ── Navigation ────────────────────────────────────────────────────────────────

When('I navigate to Performance', async function () {
  await getPage(this).navigateToPerformance();
});

When(/^I navigate to(?: "([^"]+)")? in Performance$/, async function (viewName) {
  await getPage(this).navigateToView(viewName ?? this.testData.performanceView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Performance$/, async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName ?? this.testData.performanceView);
});

// ── Data Verification ─────────────────────────────────────────────────────────

Then('the Performance view should display data accurately', async function () {
  await getPage(this).verifyViewDisplaysData();
});

// ── Pareto Details: Hectogram ───────────────────────────────────────────────────

When('I select a different portion of the hectogram', async function () {
  await getPage(this).selectHectogramPortion();
});

// ── Pareto Details: Graph Legend / Thumbnails / Macro Summary ─────────────────

When(/^I toggle the(?: "([^"]+)")? legend item in the Pareto Details graph$/, async function (name) {
  await getPage(this).toggleLegendItem(name ?? this.testData.legendItem);
});

When('I select a different thumbnail in Pareto Details', async function () {
  await getPage(this).selectThumbnail(1);
});

// ── Sort ──────────────────────────────────────────────────────────────────────

When('I use the Sort dropdown to sort by a metric in Performance', async function () {
  await getPage(this).sortByMetric();
});

When('I click the Sort Direction arrow in Performance', async function () {
  await getPage(this).clickSortDirectionArrow();
});

// ── Session Filters ───────────────────────────────────────────────────────────

When('I open Performance Session Filters', async function () {
  await getPage(this).openSessionFilters();
});

Then('the Performance Session Filters should appear', async function () {
  const page = getPage(this);
  await page.waitForVisible(page.filterSubmitBtn);
});

When('I submit the Performance Session Filters', async function () {
  await getPage(this).submitSessionFilters();
});

When('I remove all Performance Session Filters', async function () {
  await getPage(this).removeAllSessionFilters();
});

// ── Local Search ──────────────────────────────────────────────────────────────

When(/^I search(?: "([^"]+)")? in Performance Local Search$/, async function (term) {
  await getPage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});

When('I clear the Performance Local Search', async function () {
  await getPage(this).clearLocalSearch();
});

// ── Print ─────────────────────────────────────────────────────────────────────

When('I click the Performance Print icon', async function () {
  await getPage(this).clickPrintIcon();
});

// ── Configure ─────────────────────────────────────────────────────────────────

When('I open Performance Configure', async function () {
  await getPage(this).openConfigure();
});

When(/^I toggle the visibility of(?: "([^"]+)")? in Performance Configure$/, async function (metricName) {
  await getPage(this).toggleMetricInConfigure(metricName ?? this.testData.metric);
});

When('I apply Performance Configure changes', async function () {
  await getPage(this).applyConfigureChanges();
});

When('I reset Performance Configure to default', async function () {
  await getPage(this).resetConfigureToDefault();
});

// ── Store Group ───────────────────────────────────────────────────────────────

When('I open the Store Group view', async function () {
  await getPage(this).openStoreGroup();
});

When('I close the Store Group view', async function () {
  await getPage(this).closeStoreGroup();
});
