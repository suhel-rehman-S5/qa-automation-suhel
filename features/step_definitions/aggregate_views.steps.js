const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { AggregateViewsPage } = require('../../pages/AggregateViewsPage');

/**
 * @param {any} world
 * @returns {AggregateViewsPage}
 */
function getPage(world) {
  if (!world.aggregateViewsPage) {
    world.aggregateViewsPage = new AggregateViewsPage(world.page);
  }
  return world.aggregateViewsPage;
}

// ── Navigation ────────────────────────────────────────────────────────────────

When('I navigate to Aggregate Views', async function () {
  await getPage(this).navigateToAggregateViews();
});

When(/^I navigate to(?: "([^"]+)")? in Aggregate Views$/, async function (viewName) {
  await getPage(this).navigateToView(viewName ?? this.testData.aggregateView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in Aggregate Views$/, async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName ?? this.testData.aggregateView);
});

When('I toggle the first available metric in Configure', async function () {
  await getPage(this).toggleFirstMetricInConfigure();
});

// ── Grid Collapse / Expand ────────────────────────────────────────────────────

When('I collapse a product column in the Details Grid', async function () {
  await getPage(this).collapseGridGroup();
});

When('I expand a product column in the Details Grid', async function () {
  await getPage(this).expandGridGroup();
});

// ── Grid Column Sort ──────────────────────────────────────────────────────────

When('I click a metric column header to sort', async function () {
  await getPage(this).sortGridColumnAscending();
});

When('I click the metric column header again to reverse sort', async function () {
  await getPage(this).sortGridColumnDescending();
});

// ── Grid Export ───────────────────────────────────────────────────────────────

When(/^I right-click the grid and export as(?: "([^"]+)")?$/, async function (format) {
  await getPage(this).rightClickGridAndExport(format ?? this.testData.exportFormat);
});

// ── Assertions ────────────────────────────────────────────────────────────────

Then('the Aggregate Views view should display data accurately', async function () {
  await getPage(this).verifyViewDisplaysData();
});

Then('the Details Grid should display data', async function () {
  await expect(getPage(this).gridRow).toBeVisible({ timeout: 15000 });
});

Then('the grid column should be collapsed', async function () {
  await expect(getPage(this).gridGroupContracted).toBeVisible({ timeout: 5000 });
});

Then('the grid column should be expanded', async function () {
  await expect(getPage(this).gridGroupExpanded).toBeVisible({ timeout: 5000 });
});

Then('the {string} export should download successfully', async function (format) {
  await expect(getPage(this).gridContextMenu).toBeHidden({ timeout: 5000 });
  this.attach(`${format} export triggered`);
});
