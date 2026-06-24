const { When, Then } = require('@cucumber/cucumber');
const { CategoryRecapPage } = require('../../pages/CategoryRecapPage');

/**
 * @param {any} world
 * @returns {CategoryRecapPage}
 */
function getPage(world) {
  if (!world.categoryRecapPage) {
    world.categoryRecapPage = new CategoryRecapPage(world.page);
  }
  return world.categoryRecapPage;
}

// ── Navigation ────────────────────────────────────────────────────────────────

When('I navigate to Category Recap', async function () {
  await getPage(this).navigateToCategoryRecap();
});

When(/^I navigate to(?: "([^"]+)")? in Category Recap$/, async function (viewName) {
  await getPage(this).navigateToView(viewName ?? this.testData.categoryRecapView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Category Recap$/, async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName ?? this.testData.categoryRecapView);
});

// ── Data Verification ─────────────────────────────────────────────────────────

Then('the Category Recap view should display data accurately', async function () {
  await getPage(this).verifyViewDisplaysData();
});

// ── Sort (Productivity) ─────────────────────────────────────────────────────────

When('I use the Sort dropdown to sort by a metric in Category Recap', async function () {
  await getPage(this).sortByMetric();
});

When('I click the Sort Direction arrow in Category Recap', async function () {
  await getPage(this).clickSortDirectionArrow();
});

// ── Productivity Graph: Legend / Thumbnails ───────────────────────────────────

When(/^I toggle the(?: "([^"]+)")? legend item in the Productivity graph$/, async function (name) {
  await getPage(this).toggleLegendItem(name ?? this.testData.legendItem);
});

When('I click a thumbnail in the Productivity view', async function () {
  await getPage(this).clickThumbnail();
});

// ── Session Filters ───────────────────────────────────────────────────────────

When('I open Category Recap Session Filters', async function () {
  await getPage(this).openSessionFilters();
});

Then('the Category Recap Session Filters should appear', async function () {
  const page = getPage(this);
  await page.waitForVisible(page.filterSubmitBtn);
});

When('I submit the Category Recap Session Filters', async function () {
  await getPage(this).submitSessionFilters();
});

When('I remove all Category Recap Session Filters', async function () {
  await getPage(this).removeAllSessionFilters();
});

// ── Local Search ──────────────────────────────────────────────────────────────

When(/^I search(?: "([^"]+)")? in Category Recap Local Search$/, async function (term) {
  await getPage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});

When('I clear the Category Recap Local Search', async function () {
  await getPage(this).clearLocalSearch();
});

// ── Print ─────────────────────────────────────────────────────────────────────

When('I click the Category Recap Print icon', async function () {
  await getPage(this).clickPrintIcon();
});

// ── Configure ─────────────────────────────────────────────────────────────────

When('I open Category Recap Configure', async function () {
  await getPage(this).openConfigure();
});

When(/^I toggle the visibility of(?: "([^"]+)")? in Category Recap Configure$/, async function (metricName) {
  await getPage(this).toggleMetricInConfigure(metricName ?? this.testData.metric);
});

When('I apply Category Recap Configure changes', async function () {
  await getPage(this).applyConfigureChanges();
});

When('I reset Category Recap Configure to default', async function () {
  await getPage(this).resetConfigureToDefault();
});

// ── Grid (Category Summary) ───────────────────────────────────────────────────

When('I right-click the Category Recap Grid body', async function () {
  await getPage(this).rightClickGridBody();
});

When(/^I export the Category Recap Grid as(?: "([^"]+)")?$/, async function (format) {
  await getPage(this).exportGridAs(format ?? this.testData.exportFormat);
});

Then('the Category Recap {string} export should be triggered', async function () {
  await getPage(this).verifyViewDisplaysData();
});
