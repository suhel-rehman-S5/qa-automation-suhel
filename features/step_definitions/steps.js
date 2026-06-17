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

When('I open the {string} module', async function (moduleName) {
  const page = getScopePage(this);
  await page.openModule(moduleName);
});

When('I select {string} as Product', async function (product) {
  const page = getScopePage(this);
  await page.selectProduct(this.envConfig?.product || product);
});

When('I select {string} as Location', async function (location) {
  const page = getScopePage(this);
  await page.selectLocation(this.envConfig?.location || location);
});

When('I open the Hindsighting period date picker', async function () {
  const page = getScopePage(this);
  await page.openDatePicker();
});

When('I select fiscal week {string} to {string}', async function (startweek, endweek) {
  const page = getScopePage(this);
  // trd-qa: uses dates directly from feature file
  // await page.selectFiscalWeek(startweek, endweek);
  // bdn-qa: uses startWeek/endWeek from environments.js, falls back to feature file
  await page.selectFiscalWeek(
    this.envConfig?.startWeek || startweek,
    this.envConfig?.endWeek   || endweek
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
