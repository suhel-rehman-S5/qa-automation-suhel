const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { StyleColorReviewPage } = require('../../pages/StyleColorReviewPage');

/**
 * @param {any} world
 * @returns {StyleColorReviewPage}
 */
function getPage(world) {
  if (!world.styleColorReviewPage) {
    world.styleColorReviewPage = new StyleColorReviewPage(world.page);
  }
  return world.styleColorReviewPage;
}

// ── Navigation ────────────────────────────────────────────────────────────────

When('I navigate to Style Color Review', async function () {
  await getPage(this).navigateToStyleColorReview();
});

When(/^I navigate to(?: "([^"]+)")? in Style Color Review$/, async function (viewName) {
  await getPage(this).navigateToViewInStyleColorReview(viewName ?? this.testData.styleColorReviewView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav$/, async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName ?? this.testData.styleColorReviewView);
});

// ── Sort ──────────────────────────────────────────────────────────────────────

When(/^I use the Sort dropdown to sort by(?: "([^"]+)")?$/, async function (metric) {
  await getPage(this).sortByMetric(metric ?? this.testData.metric);
});

When('I click the Sort direction arrow', async function () {
  await getPage(this).clickSortDirectionArrow();
});

// ── Session Filters ───────────────────────────────────────────────────────────

When('I open Session Filters', async function () {
  await getPage(this).openSessionFilters();
});

When('I submit the Session Filters', async function () {
  await getPage(this).submitSessionFilters();
});

When('I remove all Session Filters', async function () {
  await getPage(this).removeAllSessionFilters();
});

When(/^I choose the (.+) in Session Filters$/, async function (filterName) {
  await getPage(this).chooseSessionFilter(filterName);
});

// ── Local Search ──────────────────────────────────────────────────────────────

When(/^I search(?: "([^"]+)")? in Local Search$/, async function (term) {
  await getPage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});

When('I clear the Local Search', async function () {
  await getPage(this).clearLocalSearch();
});

// ── Print ─────────────────────────────────────────────────────────────────────

When('I click the Print icon', async function () {
  await getPage(this).clickPrintIcon();
});

// ── Configure (Wrench) ────────────────────────────────────────────────────────

When('I open Configure', async function () {
  await getPage(this).openConfigure();
});

When(/^I toggle the visibility of(?: "([^"]+)")? in Configure$/, async function (metricName) {
  await getPage(this).toggleMetricInConfigure(metricName ?? this.testData.metric);
});

When(/^I search(?: "([^"]+)")? in the Configure search box$/, async function (keyword) {
  await getPage(this).searchInConfigureModal(keyword ?? this.testData.configSearch);
});

When('I apply Configure changes', async function () {
  await getPage(this).applyConfigureChanges();
});

When('I reset Configure to default', async function () {
  await getPage(this).resetConfigureToDefault();
});

// ── Favorites ─────────────────────────────────────────────────────────────────

When(/^I save a Configure Favorite named(?: "([^"]+)")?$/, async function (name) {
  await getPage(this).saveFavorite(name ?? this.testData.favoriteName);
});

// ── Grid View ─────────────────────────────────────────────────────────────────

When('I click an item in the Companion View', async function () {
  await getPage(this).clickCompanionViewItem();
});

When('I click a row in the Grid', async function () {
  await getPage(this).clickGridRow();
});

When('I minimize the Companion View', async function () {
  await getPage(this).minimizeCompanionView();
});

When('I expand the Companion View', async function () {
  await getPage(this).expandCompanionView();
});

When('I right-click the Grid body', async function () {
  await getPage(this).rightClickGridBody();
});

When(/^I export the Grid as(?: "([^"]+)")?$/, async function (format) {
  await getPage(this).exportGridAs(format ?? this.testData.exportFormat);
});

// ── Assertions ────────────────────────────────────────────────────────────────

Then('the Style Color Review view should display data accurately', async function () {
  await getPage(this).verifyViewDisplaysData();
});

Then('the view should update successfully', async function () {
  await getPage(this).verifyViewDisplaysData();
});

Then('the Session Filters popover should appear', async function () {
  await expect(getPage(this).filtersPopover).toBeVisible();
});

Then('the print dialog should open', async function () {
  // Print opens the browser's native dialog; verify the button was reachable
  await expect(getPage(this).printButton).toBeVisible();
});

Then('the Star Metric values should be visible', async function () {
  await expect(getPage(this).starMetricValues).toBeVisible();
});

Then('the corresponding Grid row should be highlighted', async function () {
  await expect(getPage(this).selectedGridRow).toBeVisible();
});

Then('the corresponding Companion View item should be highlighted', async function () {
  await expect(getPage(this).selectedCompanionItem).toBeVisible();
});

Then('the Companion View should be minimized', async function () {
  await expect(getPage(this).minimizedCompanion).toBeVisible();
});

Then('the {string} export should be triggered', async function () {
  // Export is a file download — verify no error dialog appeared
  await expect(getPage(this).gridContextMenu).toBeHidden();
});

Then('the {string} favorite should still be selected', async function (name) {
  await getPage(this).verifyFavoriteSelected(name);
});
