const { When, Then } = require('@cucumber/cucumber');
const { PerformancePage } = require('../../pages/PerformancePage');

/**
 * @param {any} world
 * @returns {PerformancePage}
 */
function getPerformancePage(world) {
  if (!world.performancePage) {
    world.performancePage = new PerformancePage(world.page);
  }
  return world.performancePage;
}


When('I navigate to Performance', async function () {
  await getPerformancePage(this).navigateToPerformance();
});

When(/^I navigate to(?: "([^"]+)")? in Performance$/, async function (viewName) {
  await getPerformancePage(this).navigateToView(viewName ?? this.testData.performanceView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Performance$/, async function (viewName) {
  await getPerformancePage(this).navigateViaFastNav(viewName ?? this.testData.performanceView);
});


Then('the Performance view should display data accurately', async function () {
  await getPerformancePage(this).verifyViewDisplaysData();
});


When('I select a different portion of the hectogram', async function () {
  await getPerformancePage(this).selectHectogramPortion();
});


When(/^I toggle the(?: "([^"]+)")? legend item in the Pareto Details graph$/, async function (name) {
  await getPerformancePage(this).toggleLegendItem(name ?? this.testData.legendItem);
});

When('I select a different thumbnail in Pareto Details', async function () {
  await getPerformancePage(this).selectThumbnail(1);
});


When('I use the Sort dropdown to sort by a metric in Performance', async function () {
  await getPerformancePage(this).sortByMetric();
});

When('I click the Sort Direction arrow in Performance', async function () {
  await getPerformancePage(this).clickSortDirectionArrow();
});


When(/^I select "([^"]+)" in the "([^"]+)" Session Filter$/, async function (value, sectionName) {
  await getPerformancePage(this).selectInSessionFilter(value, sectionName);
});

When('I open Performance Session Filters', async function () {
  await getPerformancePage(this).openSessionFilters();
});

Then('the Performance Session Filters should appear', async function () {
  const page = getPerformancePage(this);
  await page.waitForVisible(page.filterSubmitBtn);
});

When('I submit the Performance Session Filters', async function () {
  await getPerformancePage(this).submitSessionFilters();
});

When('I remove all Performance Session Filters', async function () {
  await getPerformancePage(this).removeAllSessionFilters();
});


When(/^I search(?: "([^"]+)")? in Performance Local Search$/, async function (term) {
  await getPerformancePage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});

When('I clear the Performance Local Search', async function () {
  await getPerformancePage(this).clearLocalSearch();
});


When('I click the Performance Print icon', async function () {
  await getPerformancePage(this).clickPrintIcon();
});


When('I uncheck a metric in Performance Configure', async function () {
  await getPerformancePage(this).uncheckMetricInConfigure(this.testData.metric);
});

When('I open Performance Configure', async function () {
  await getPerformancePage(this).openConfigure();
});

When(/^I toggle the visibility of(?: "([^"]+)")? in Performance Configure$/, async function (metricName) {
  await getPerformancePage(this).toggleMetricInConfigure(metricName ?? this.testData.metric);
});

When('I apply Performance Configure changes', async function () {
  await getPerformancePage(this).applyConfigureChanges();
});

When('I reset Performance Configure to default', async function () {
  await getPerformancePage(this).resetConfigureToDefault();
});


When('I open the Store Group view', async function () {
  await getPerformancePage(this).openStoreGroup();
});

When('I close the Store Group view', async function () {
  await getPerformancePage(this).closeStoreGroup();
});
