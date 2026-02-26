import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { performAuthentication } from '../../tests/utils/authHelper.js';
import { selectFiscalWeek } from '../../tests/utils/calendarHelper.js';

Given('I am authenticated on the Torrid QA site', async function () {
  await performAuthentication(this.page);
});

When('I open the Hindsighting page', async function () {
  await this.page.goto('https://qa.torrid.oci.s5stratos.com/');
  await this.page.locator("a[data-id='bottom-up'] label").click();
});

When('I select {string} as Product', async function (product) {
  await this.page.locator('.s5-MuiFormControl-root', { hasText: 'Product' }).locator('input').fill(product);
  await this.page.getByRole('option', { name: product }).click();
});

When('I select {string} as Location', async function (location) {
  await this.page.locator('.s5-MuiFormControl-root', { hasText: 'Location' }).locator('input').fill(location);
  await this.page.getByRole('option', { name: location }).click();
});

When('I open the Hindsighting period date picker', async function () {
  this.hindsightingPicker = this.page.locator('[data-qa="datepicker-hindsightingperiod"]');
  await this.hindsightingPicker.locator('[data-qa="DatePickerInput"]').click();
});

When('I select fiscal week {string}', async function (week) {
  await selectFiscalWeek(this.hindsightingPicker, week);
});

When('I submit the form', async function () {
  await this.page.getByRole('button', { name: 'Submit' }).click();
  await this.page.getByRole('button').nth(4).click();
});

Then('I should see the check icon', async function () {
  await this.page.locator('span.fas.fa-check').first().waitFor();
});

Then('I should see the scope text in the navbar', async function () {
  const scopeText = await this.page.locator('span.nav.navbar-nav.navbar-left').textContent();
  console.log("Scope Text", scopeText);
  expect(scopeText).not.toBeNull();
});