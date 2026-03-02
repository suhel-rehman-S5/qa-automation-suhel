const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { HindsightingPage } = require('../../pages/HindsightingPage');

// ── Helper: get (or lazily create) the page object on `this` ──────────────
// This means we only instantiate HindsightingPage once per scenario.
function getHindsightingPage(world) {
  if (!world.hindsightingPage) {
    world.hindsightingPage = new HindsightingPage(world.page);
  }
  return world.hindsightingPage;
}

// ── Steps ─────────────────────────────────────────────────────────────────

When('I open the Hindsighting page', async function () {
  const page = getHindsightingPage(this);
  await page.open();
});

When('I select {string} as Product', async function (product) {
  const page = getHindsightingPage(this);
  await page.selectProduct(product);
});

When('I select {string} as Location', async function (location) {
  const page = getHindsightingPage(this);
  await page.selectLocation(location);
});

When('I open the Hindsighting period date picker', async function () {
  const page = getHindsightingPage(this);
  await page.openDatePicker();
});

When('I select fiscal week {string} to {string}', async function (startweek, endweek) {
  const page = getHindsightingPage(this);
  await page.selectFiscalWeek(startweek, endweek);
});

When('I submit the form', async function () {
  const page = getHindsightingPage(this);
  await page.submitForm();
});

Then('I should see the check icon', async function () {
  const page = getHindsightingPage(this);
  await page.waitForCheckIcon();
});

Then('I should see the scope text in the navbar', async function () {
  const page = getHindsightingPage(this);
  const scopeText = await page.getScopeText();
  console.log('Scope Text:', scopeText);
  expect(scopeText).not.toBeNull();
  expect(scopeText.length).toBeGreaterThan(0);
});
