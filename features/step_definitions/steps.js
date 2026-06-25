const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { ScopePage } = require('../../pages/ScopePage');

/**
 * @param {any} world
 * @returns {ScopePage}
 */
function getScopePage(world) {
  if (!world.scopePage) {
    world.scopePage = new ScopePage(world.page);
  }
  return world.scopePage;
}

When(/^I open the(?: "([^"]+)")? module$/, async function (moduleName) {
  const page = getScopePage(this);
  await page.openModule(moduleName ?? this.testData.module);
});

When(/^I select(?: "([^"]+)")? as Product$/, async function (product) {
  const page = getScopePage(this);
  await page.selectProduct(product ?? this.testData.product);
});

When(/^I select(?: "([^"]+)")? as Location$/, async function (location) {
  const page = getScopePage(this);
  await page.selectLocation(location ?? this.testData.location);
});

When('I open the Hindsighting period date picker', async function () {
  const page = getScopePage(this);
  await page.openDatePicker();
});

When(/^I select fiscal week(?: "([^"]+)" to "([^"]+)")?$/, async function (start, end) {
  const page = getScopePage(this);
  await page.selectFiscalWeek(
    start ?? this.testData.fiscalWeekStart,
    end   ?? this.testData.fiscalWeekEnd
  );
});

When('I submit the form', async function () {
  const page = getScopePage(this);
  await page.submitForm();
});

Then('I should see the check icon', async function () {
  const page = getScopePage(this);
  await page.waitForCheckIcon();
});

Then('I should see the scope text in the navbar', async function () {
  const page = getScopePage(this);
  const scopeText = await page.getScopeText();
  expect(scopeText).not.toBeNull();
  expect(scopeText.length).toBeGreaterThan(0);
});
