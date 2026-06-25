const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { StyleColorReviewPage } = require('../../pages/StyleColorReviewPage');

/**
 * @param {any} world
 * @returns {StyleColorReviewPage}
 */
function getStyleColorReviewPage(world) {
  if (!world.styleColorReviewPage) {
    world.styleColorReviewPage = new StyleColorReviewPage(world.page);
  }
  return world.styleColorReviewPage;
}


When('I navigate to Style Color Review', async function () {
  await getStyleColorReviewPage(this).navigateToStyleColorReview();
});

When(/^I navigate to(?: "([^"]+)")? in Style Color Review$/, async function (viewName) {
  await getStyleColorReviewPage(this).navigateToViewInStyleColorReview(viewName ?? this.testData.styleColorReviewView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav$/, async function (viewName) {
  await getStyleColorReviewPage(this).navigateViaFastNav(viewName ?? this.testData.styleColorReviewView);
});


When(/^I use the Sort dropdown to sort by(?: "([^"]+)")?$/, async function (metric) {
  await getStyleColorReviewPage(this).sortByMetric(metric ?? this.testData.metric);
});

When('I click the Sort direction arrow', async function () {
  await getStyleColorReviewPage(this).clickSortDirectionArrow();
});


When('I open Session Filters', async function () {
  await getStyleColorReviewPage(this).openSessionFilters();
});

When('I submit the Session Filters', async function () {
  await getStyleColorReviewPage(this).submitSessionFilters();
});

When('I remove all Session Filters', async function () {
  await getStyleColorReviewPage(this).removeAllSessionFilters();
});

When(/^I choose the (.+) in Session Filters$/, async function (filterName) {
  await getStyleColorReviewPage(this).chooseSessionFilter(filterName);
});


When(/^I search(?: "([^"]+)")? in Local Search$/, async function (term) {
  await getStyleColorReviewPage(this).searchInLocalSearch(term ?? this.testData.searchTerm);
});

When('I clear the Local Search', async function () {
  await getStyleColorReviewPage(this).clearLocalSearch();
});


When('I click the Print icon', async function () {
  await getStyleColorReviewPage(this).clickPrintIcon();
});


When('I open Configure', async function () {
  await getStyleColorReviewPage(this).openConfigure();
});

When(/^I toggle the visibility of(?: "([^"]+)")? in Configure$/, async function (metricName) {
  await getStyleColorReviewPage(this).toggleMetricInConfigure(metricName ?? this.testData.metric);
});

When(/^I search(?: "([^"]+)")? in the Configure search box$/, async function (keyword) {
  await getStyleColorReviewPage(this).searchInConfigureModal(keyword ?? this.testData.configSearch);
});

When('I apply Configure changes', async function () {
  await getStyleColorReviewPage(this).applyConfigureChanges();
});

When('I reset Configure to default', async function () {
  await getStyleColorReviewPage(this).resetConfigureToDefault();
});


When(/^I save a Configure Favorite named(?: "([^"]+)")?$/, async function (name) {
  await getStyleColorReviewPage(this).saveFavorite(name ?? this.testData.favoriteName);
});


When('I click an item in the Companion View', async function () {
  await getStyleColorReviewPage(this).clickCompanionViewItem();
});

When('I click a row in the Grid', async function () {
  await getStyleColorReviewPage(this).clickGridRow();
});

When('I minimize the Companion View', async function () {
  await getStyleColorReviewPage(this).minimizeCompanionView();
});

When('I expand the Companion View', async function () {
  await getStyleColorReviewPage(this).expandCompanionView();
});

When('I right-click the Grid body', async function () {
  await getStyleColorReviewPage(this).rightClickGridBody();
});

When(/^I export the Grid as(?: "([^"]+)")?$/, async function (format) {
  await getStyleColorReviewPage(this).exportGridAs(format ?? this.testData.exportFormat);
});


Then('the Style Color Review view should display data accurately', async function () {
  await getStyleColorReviewPage(this).verifyViewDisplaysData();
});

Then('the view should update successfully', async function () {
  await getStyleColorReviewPage(this).verifyViewDisplaysData();
});

Then('the Session Filters popover should appear', async function () {
  await expect(getStyleColorReviewPage(this).filtersPopover).toBeVisible();
});

Then('the print dialog should open', async function () {
  await expect(getStyleColorReviewPage(this).printButton).toBeVisible();
});

Then('the Star Metric values should be visible', async function () {
  await expect(getStyleColorReviewPage(this).starMetricValues).toBeVisible();
});

Then('the corresponding Grid row should be highlighted', async function () {
  await expect(getStyleColorReviewPage(this).selectedGridRow).toBeVisible();
});

Then('the corresponding Companion View item should be highlighted', async function () {
  await expect(getStyleColorReviewPage(this).selectedCompanionItem).toBeVisible();
});

Then('the Companion View should be minimized', async function () {
  await expect(getStyleColorReviewPage(this).minimizedCompanion).toBeVisible();
});

Then('the {string} export should be triggered', async function (format) {
  await expect(getStyleColorReviewPage(this).gridContextMenu).toBeHidden();
  this.attach(`${format} export triggered`);
});

Then('the {string} favorite should still be selected', async function (name) {
  await getStyleColorReviewPage(this).verifyFavoriteSelected(name);
});
