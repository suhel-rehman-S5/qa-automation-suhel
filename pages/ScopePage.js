const { BasePage } = require('./BasePage');
const { selectFiscalWeek } = require('../tests/utils/calendarHelper');

class ScopePage extends BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Scope Form Fields ───────────────────────────────────────────────────
    this.productInput    = page.locator('.s5-MuiFormControl-root', { hasText: 'Product' }).locator('input');
    this.locationInput   = page.locator('.s5-MuiFormControl-root', { hasText: 'Location' }).locator('input');

    // ── Date Picker ─────────────────────────────────────────────────────────
    this.datePicker      = page.locator('[data-qa="datepicker-hindsightingperiod"]');
    this.datePickerInput = this.datePicker.locator('[data-qa="DatePickerInput"]');

    // ── Submit ──────────────────────────────────────────────────────────────
    this.confirmButton   = page.getByRole('button').nth(4);

    // ── Module Navigation ───────────────────────────────────────────────────
    this.moduleNavLink = (dataId) => page.locator(`a[data-id='${dataId}'] label`);

    // ── Assertions ──────────────────────────────────────────────────────────
    this.checkIcon       = page.locator('span.fas.fa-check').first();
    this.navbarScopeText = page.locator('span.nav.navbar-nav.navbar-left');
  }

  async openModule(moduleName) {
    const moduleIds = {
      'Bottom Up': 'bottom-up',
      'Top Down':  'top-down',
    };
    await this.navigate(process.env.BASE_URL);
    await this.moduleNavLink(moduleIds[moduleName]).click();
  }

  async selectProduct(product) {
    await this.selectDropdown(this.productInput, product);
  }

  async selectLocation(location) {
    await this.selectDropdown(this.locationInput, location);
  }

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

  async submitForm() {
    await this.confirmButton.click();
  }

  async waitForCheckIcon() {
    await this.waitForVisible(this.checkIcon);
  }

  async getScopeText() {
    return this.getText(this.navbarScopeText);
  }
}

module.exports = { ScopePage };
