const { When, Then } = require('@cucumber/cucumber');
const { SessionFiltersPage } = require('../../pages/SessionFiltersPage');

/**
 * @param {any} world
 * @returns {SessionFiltersPage}
 */
function getPage(world) {
  if (!world.sessionFiltersPage) {
    world.sessionFiltersPage = new SessionFiltersPage(world.page);
  }
  return world.sessionFiltersPage;
}

// ── Filter Value Selection ─────────────────────────────────────────────────────

When('I select a value in the {string} session filter', async function (section) {
  await getPage(this).selectFilterValueInSection(section);
});

When('I deselect the selected value in the {string} session filter', async function (section) {
  await getPage(this).deselectFilterValueInSection(section);
});

When('I click "Select All" in the {string} session filter', async function (section) {
  await getPage(this).clickSelectAllInSection(section);
});

When('I deselect one value from the {string} session filter', async function (section) {
  await getPage(this).deselectOneValueFromSection(section);
});

// ── Specific Sub-Filter Value Selection ──────────────────────────────────────

When('I select {string} from the {string} filter under {string}', async function (values, subSection, section) {
  const valueList = values.split(',').map(v => v.trim());
  await getPage(this).selectSpecificValuesInSubFilter(section, subSection, valueList);
});

When('I deselect {string} from the {string} filter under {string}', async function (values, subSection, section) {
  const valueList = values.split(',').map(v => v.trim());
  await getPage(this).deselectSpecificValuesInSubFilter(section, subSection, valueList);
});

// ── Sub-Filter: Select All / Deselect One ─────────────────────────────────────

When('I click "Select All" in the {string} sub-filter under {string}', async function (subSection, section) {
  await getPage(this).selectAllInSubFilter(section, subSection);
});

When('I deselect one value from the {string} sub-filter under {string}', async function (subSection, section) {
  await getPage(this).deselectOneValueInSubFilter(section, subSection);
});

// ── Scope: Change Hindsighting Period ────────────────────────────────────────

When('I change the Hindsighting scope to fiscal week {string} to {string}', async function (startWeek, endWeek) {
  await getPage(this).changeHindsightingScope(startWeek, endWeek);
});

// ── Filter Popover Actions ────────────────────────────────────────────────────

When('I clear the Session Filters', async function () {
  await getPage(this).clearFiltersInPopover();
});

When('I close the Session Filters popover with the x button', async function () {
  await getPage(this).closeFilterPopoverWithX();
});

// ── Scope: Change Department ──────────────────────────────────────────────────

When('I change the Department scope to {string}', async function (altProduct) {
  await getPage(this).changeDepartmentScope(altProduct);
});

// ── Auth: Logout / Login ──────────────────────────────────────────────────────

When('I log out of the application', async function () {
  await getPage(this).logoutOfApplication();
});

When('I log back in to the application', async function () {
  await getPage(this).loginToApplication();
});

When('I click the blue toaster to restore the previous session', async function () {
  await getPage(this).clickRestoreSessionToaster();
});

// ── Assertions ────────────────────────────────────────────────────────────────

Then('the view reloads with the selected filter values', async function () {
  await getPage(this).verifyViewReloadsWithFilters();
});

Then('all values in the {string} filter are selected and the view reloads', async function (_section) {
  await getPage(this).verifyAllValuesSelectedInFilter();
});

Then('the Session Filter selections remain applied', async function () {
  await getPage(this).verifyFilterSelectionsRemain();
});

Then('the Session Filters are reset to default', async function () {
  await getPage(this).verifyFiltersResetToDefault();
});

Then('the Session Filters popover is closed', async function () {
  await getPage(this).verifyFilterPopoverClosed();
});
