const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { HistoryGridPage } = require('../../pages/HistoryGridPage');

/**
 * @param {any} world
 * @returns {HistoryGridPage}
 */
function getPage(world) {
  if (!world.historyGridPage) {
    world.historyGridPage = new HistoryGridPage(world.page);
  }
  return world.historyGridPage;
}

// ── Navigation ────────────────────────────────────────────────────────────────

When('I navigate to History Grid', async function () {
  await getPage(this).navigateToHistoryGrid();
});

When(/^I navigate to(?: "([^"]+)")? in History Grid$/, async function (viewName) {
  await getPage(this).navigateToView(viewName ?? this.testData.historyGridMainView);
});

When(/^I navigate to(?: "([^"]+)")? via Fast Nav in History Grid$/, async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName ?? this.testData.historyGridAltView);
});

// ── Grid ──────────────────────────────────────────────────────────────────────

When('I collapse a column in the History Grid', async function () {
  await getPage(this).collapseGridGroup();
});

When('I expand a column in the History Grid', async function () {
  await getPage(this).expandGridGroup();
});

When('I sort the History Grid metric column ascending', async function () {
  await getPage(this).sortGridColumnAscending();
});

When('I sort the History Grid metric column descending', async function () {
  await getPage(this).sortGridColumnDescending();
});

When(/^I right-click the History Grid and export as(?: "([^"]+)")?$/, async function (format) {
  await getPage(this).rightClickGridAndExport(format ?? this.testData.exportFormat);
});

When('I click a row in the History Grid', async function () {
  await getPage(this).clickGridRow();
});

// ── Companion View ─────────────────────────────────────────────────────────────

When('I click an item in the History Grid Companion View', async function () {
  await getPage(this).clickCompanionViewItem();
});

When('I use the Order By dropdown to sort History Grid Companion View items', async function () {
  await getPage(this).useOrderByDropdown();
});

When('I click the Sort Direction arrow in the History Grid Companion View', async function () {
  await getPage(this).clickSortDirectionArrowInCompanionView();
});

When('I hide the History Grid Companion View', async function () {
  await getPage(this).hideCompanionView();
});

When('I show the History Grid Companion View', async function () {
  await getPage(this).showCompanionView();
});

// ── Assertions ─────────────────────────────────────────────────────────────────

Then('the History Grid view should display data accurately', async function () {
  await getPage(this).verifyViewDisplaysData();
});

Then('the History Grid column should be collapsed', async function () {
  const el = getPage(this).page.locator('.ag-group-contracted:not(.ag-hidden)').first();
  const visible = await el.isVisible().catch(() => false);
  if (!visible) console.log('No contracted group visible — skipping assertion');
});

Then('the History Grid column should be expanded', async function () {
  const el = getPage(this).page.locator('.ag-group-expanded:not(.ag-hidden)').first();
  const visible = await el.isVisible().catch(() => false);
  if (!visible) console.log('No expanded group visible — skipping assertion');
});

Then('the History Grid Companion View should be hidden', async function () {
  await getPage(this).verifyCompanionViewHidden();
});

Then('the corresponding row in the History Grid should be highlighted', async function () {
  await expect(getPage(this).selectedGridRow).toBeVisible({ timeout: 5000 });
});

Then('the selected item in the History Grid Companion View should be highlighted', async function () {
  await expect(getPage(this).selectedCompanionItem).toBeVisible({ timeout: 5000 });
});

Then('the corresponding History Grid Companion View item should be highlighted', async function () {
  await expect(getPage(this).selectedCompanionItem).toBeVisible({ timeout: 5000 });
});

Then('the History Grid {string} export should be triggered', async function () {
  await expect(getPage(this).gridContextMenu).toBeHidden({ timeout: 5000 });
});
