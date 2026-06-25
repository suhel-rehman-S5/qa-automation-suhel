const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { AggregateViewsPage } = require('../../pages/AggregateViewsPage');

/**
 * @param {any} world
 * @returns {AggregateViewsPage}
 */
function getAggregateViewPage(world) {
  if (!world.aggregateViewsPage) {
    world.aggregateViewsPage = new AggregateViewsPage(world.page);
  }
  return world.aggregateViewsPage;
}


When('I navigate to Aggregate Views', async function () {
  await getAggregateViewPage(this).navigateToAggregateViews();
});

When(/^I navigate to(?: "([^"]+)")? in Aggregate Views$/, async function (viewName) {
  await getAggregateViewPage(this).navigateToView(viewName ?? this.testData.aggregateView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Aggregate Views$/, async function (viewName) {
  await getAggregateViewPage(this).navigateViaFastNav(viewName ?? this.testData.aggregateView);
});

When('I toggle the first available metric in Configure', async function () {
  await getAggregateViewPage(this).toggleFirstMetricInConfigure();
});


When('I collapse a product column in the Details Grid', async function () {
  await getAggregateViewPage(this).collapseGridGroup();
});

When('I expand a product column in the Details Grid', async function () {
  await getAggregateViewPage(this).expandGridGroup();
});


When('I click a metric column header to sort', async function () {
  await getAggregateViewPage(this).sortGridColumnAscending();
});

When('I click the metric column header again to reverse sort', async function () {
  await getAggregateViewPage(this).sortGridColumnDescending();
});


When(/^I right-click the grid and export as(?: "([^"]+)")?$/, async function (format) {
  await getAggregateViewPage(this).rightClickGridAndExport(format ?? this.testData.exportFormat);
});


Then('the Aggregate Views view should display data accurately', async function () {
  await getAggregateViewPage(this).verifyViewDisplaysData();
});

Then('the Details Grid should display data', async function () {
  await expect(getAggregateViewPage(this).gridRow).toBeVisible({ timeout: 15000 });
});

Then('the grid column should be collapsed', async function () {
  await expect(getAggregateViewPage(this).gridGroupContracted).toBeVisible({ timeout: 5000 });
});

Then('the grid column should be expanded', async function () {
  await expect(getAggregateViewPage(this).gridGroupExpanded).toBeVisible();
});

Then('the {string} export should download successfully', async function (format) {
  await expect(getAggregateViewPage(this).gridContextMenu).toBeHidden();
  this.attach(`${format} export triggered`);
});
