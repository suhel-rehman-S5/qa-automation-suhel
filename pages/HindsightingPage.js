/**
 * HindsightingPage.js
 * Page Object Model for the Hindsighting feature.
 * All locators and UI interactions live here.
 * Step definitions call these methods — no raw locators in steps.
 */
const { BasePage } = require('./BasePage');
const { selectFiscalWeek } = require('../tests/utils/calendarHelper');

const BASE_URL = 'https://qa.torrid.oci.s5stratos.com/';

class HindsightingPage extends BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Navigation ─────────────────────────────────────────────────────────
    this.hindsightingNavLink = page.locator("a[data-id='bottom-up'] label");

    // ── Form Fields ────────────────────────────────────────────────────────
    this.productInput    = page.locator('.s5-MuiFormControl-root', { hasText: 'Product' }).locator('input');
    this.locationInput   = page.locator('.s5-MuiFormControl-root', { hasText: 'Location' }).locator('input');

    // ── Date Picker ────────────────────────────────────────────────────────
    this.datePicker      = page.locator('[data-qa="datepicker-hindsightingperiod"]');
    this.datePickerInput = this.datePicker.locator('[data-qa="DatePickerInput"]');

    // ── Actions ────────────────────────────────────────────────────────────
    this.submitButton    = page.getByRole('button', { name: 'Submit' });
    this.confirmButton   = page.getByRole('button').nth(4);

    // ── Results / Assertions ───────────────────────────────────────────────
    this.checkIcon       = page.locator('span.fas.fa-check').first();
    this.navbarScopeText = page.locator('span.nav.navbar-nav.navbar-left');
  }

  // ── Page Actions ──────────────────────────────────────────────────────────

  /**
   * Open the app and click the Hindsighting nav link
   */
  async open() {
    await this.navigate(BASE_URL);
    await this.hindsightingNavLink.click();
  }

  /**
   * Type a product name and select it from the dropdown
   * @param {string} product
   */
  async selectProduct(product) {
    await this.productInput.fill(product);
    await this.page.getByRole('option', { name: product }).click();
  }

  /**
   * Type a location name and select it from the dropdown
   * @param {string} location
   */
  async selectLocation(location) {
    await this.locationInput.fill(location);
    await this.page.getByRole('option', { name: location }).click();
  }

  /**
   * Click the date picker input to open the calendar
   */
  async openDatePicker() {
    await this.datePickerInput.click();
  }

  /**
   * Navigate the fiscal calendar and select a week range (e.g. "2024-W26" to "2024-W30")
   * @param {string} startFiscalWeek
   * @param {string} endFiscalWeek
   */
  async selectFiscalWeek(startFiscalWeek, endFiscalWeek) {
    await selectFiscalWeek(this.datePicker, this.page, startFiscalWeek, endFiscalWeek);
  }

  /**
   * Click Submit and then the confirm button
   */
  async submitForm() {
    // await this.submitButton.click();
    await this.confirmButton.click();
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  /**
   * Wait for the success check icon to appear
   */
  async waitForCheckIcon() {
    await this.waitForVisible(this.checkIcon);
  }

  /**
   * Get the trimmed text from the navbar scope area
   * @returns {Promise<string>}
   */
  async getScopeText() {
    return this.getText(this.navbarScopeText);
  }
}

module.exports = { HindsightingPage };
