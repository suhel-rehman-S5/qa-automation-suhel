import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { performAuthentication } from '../../tests/utils/authHelper.js';
import { selectFiscalWeek } from '../../tests/utils/calendarHelper.js';

// Authentication step removed; handled globally in hooks

When('I open the Hindsighting page', { timeout: 50000 }, async function () {
  await this.page.goto('https://qa.torrid.oci.s5stratos.com/');
  await this.page.locator("a[data-id='bottom-up'] label").click();
});

When('I select {string} as Product', { timeout: 50000 }, async function (product) {
  await this.page.locator('.s5-MuiFormControl-root', { hasText: 'Product' }).locator('input').fill(product);
  await this.page.getByRole('option', { name: product }).click();
});

When('I select {string} as Location', { timeout: 50000 }, async function (location) {
  await this.page.locator('.s5-MuiFormControl-root', { hasText: 'Location' }).locator('input').fill(location);
  await this.page.getByRole('option', { name: location }).click();
});

When('I open the Hindsighting period date picker', { timeout: 50000 }, async function () {
  this.hindsightingPicker = this.page.locator('[data-qa="datepicker-hindsightingperiod"]');
  await this.hindsightingPicker.locator('[data-qa="DatePickerInput"]').click();
});

When('I select fiscal week {string}', { timeout: 50000 }, async function (week) {
  await selectFiscalWeek(this.hindsightingPicker, week);
});

When('I submit the form', { timeout: 50000 }, async function () {
  await this.page.getByRole('button', { name: 'Submit' }).click();
  await this.page.getByRole('button').nth(4).click();
});

Then('I should see the check icon', { timeout: 50000 }, async function () {
  await this.page.locator('span.fas.fa-check').first().waitFor();
});

Then('I should see the scope text in the navbar', { timeout: 50000 }, async function () {
  const scopeText = await this.page.locator('span.nav.navbar-nav.navbar-left').textContent();
  console.log("Scope Text", scopeText);
  expect(scopeText).not.toBeNull();
});