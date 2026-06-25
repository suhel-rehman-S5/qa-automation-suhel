const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { CategoryRecapPage } = require('../../pages/CategoryRecapPage');

/**
 * @param {any} world
 * @returns {CategoryRecapPage}
 */
function getCategoryRecapPage(world) {
  if (!world.categoryRecapPage) {
    world.categoryRecapPage = new CategoryRecapPage(world.page);
  }
  return world.categoryRecapPage;
}


When('I navigate to Category Recap', async function () {
  await getCategoryRecapPage(this).navigateToCategoryRecap();
});

When(/^I navigate to(?: "([^"]+)")? in Category Recap$/, async function (viewName) {
  await getCategoryRecapPage(this).navigateToView(viewName ?? this.testData.categoryRecapView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Category Recap$/, async function (viewName) {
  await getCategoryRecapPage(this).navigateViaFastNav(viewName ?? this.testData.categoryRecapView);
});

// ── Data Verification ─────────────────────────────────────────────────────────

Then('the Category Recap view should display data accurately', async function () {
  await getCategoryRecapPage(this).verifyViewDisplaysData();
});

// ── Sort (Productivity) ─────────────────────────────────────────────────────────

When('I use the Sort dropdown to sort by a metric in Category Recap', async function () {
  await getCategoryRecapPage(this).sortByMetric();
});

When('I click the Sort Direction arrow in Category Recap', async function () {
  await getCategoryRecapPage(this).clickSortDirectionArrow();
});

// ── Productivity Graph: Legend / Thumbnails ───────────────────────────────────

When(/^I toggle the(?: "([^"]+)")? legend item in the Productivity graph$/, async function (name) {
  await getCategoryRecapPage(this).toggleLegendItem(name ?? this.testData.legendItem);
});

When('I click a thumbnail in the Productivity view', async function () {
  await getCategoryRecapPage(this).clickThumbnail();
});


When('I open Category Recap Session Filters', async function () {
  await getCategoryRecapPage(this).openSessionFilters();
});

Then('the Category Recap Session Filters should appear', async function () {
  const page = getCategoryRecapPage(this);
  await page.waitForVisible(page.filterSubmitBtn);
});

When('I submit the Category Recap Session Filters', async function () {
  await getCategoryRecapPage(this).submitSessionFilters();
});

When('I remove all Category Recap Session Filters', async function () {
  await getCategoryRecapPage(this).removeAllSessionFilters();
});


When(/^I search(?: "([^"]+)")? in Category Recap Local Search$/, async function (term) {
  await getCategoryRecapPage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});

When('I clear the Category Recap Local Search', async function () {
  await getCategoryRecapPage(this).clearLocalSearch();
});

// ── Print ─────────────────────────────────────────────────────────────────────

When('I click the Category Recap Print icon', async function () {
  await getCategoryRecapPage(this).clickPrintIcon();
});

// ── Configure ─────────────────────────────────────────────────────────────────

When('I open Category Recap Configure', async function () {
  await getCategoryRecapPage(this).openConfigure();
});

When(/^I toggle the visibility of(?: "([^"]+)")? in Category Recap Configure$/, async function (metricName) {
  await getCategoryRecapPage(this).toggleMetricInConfigure(metricName ?? this.testData.metric);
});

When('I apply Category Recap Configure changes', async function () {
  await getCategoryRecapPage(this).applyConfigureChanges();
});

When('I reset Category Recap Configure to default', async function () {
  await getCategoryRecapPage(this).resetConfigureToDefault();
});

// ── Grid (Category Summary) ───────────────────────────────────────────────────

When('I right-click the Category Recap Grid body', async function () {
  await getCategoryRecapPage(this).rightClickGridBody();
});

When(/^I export the Category Recap Grid as(?: "([^"]+)")?$/, async function (format) {
  await getCategoryRecapPage(this).exportGridAs(format ?? this.testData.exportFormat);
});

Then('the Category Recap {string} export should be triggered', async function (format) {
  await expect(getCategoryRecapPage(this).gridContextMenu).toBeHidden({ timeout: 5000 });
  this.attach(`${format} export triggered`);
});
