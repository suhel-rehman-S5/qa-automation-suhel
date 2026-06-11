/**
 * BasePage.js
 * All page objects extend this class.
 * Provides common utilities so individual pages stay lean.
 */
class BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a given URL
   * @param {string} url
   */
  async navigate(url) {
    await this.page.goto(url);
  }

  /**
   * Wait for a locator to be visible
   * @param {import('playwright').Locator} locator
   * @param {number} timeout - ms (default 30s)
   */
  async waitForVisible(locator, timeout = 30000) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for a locator to be hidden / gone
   * @param {import('playwright').Locator} locator
   * @param {number} timeout - ms (default 30s)
   */
  async waitForHidden(locator, timeout = 30000) {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Get the trimmed text content of a locator
   * @param {import('playwright').Locator} locator
   * @returns {Promise<string>}
   */
  async getText(locator) {
    return (await locator.textContent())?.trim() ?? '';
  }

  /**
   * Check whether a locator is currently visible
   * @param {import('playwright').Locator} locator
   * @returns {Promise<boolean>}
   */
  async isVisible(locator) {
    return locator.isVisible();
  }

  /**
   * Fill a text input then wait for and click the matching dropdown option
   * @param {import('playwright').Locator} inputLocator
   * @param {string} optionName
   */
  async selectDropdown(inputLocator, optionName, timeout = 60000) {
    await inputLocator.waitFor({ state: 'visible', timeout });
    // Fields are disabled while the app fetches scope data — wait until enabled
    await this.page.waitForFunction(
      (el) => !el.disabled,
      await inputLocator.elementHandle(),
      { timeout }
    );
    await inputLocator.fill(optionName);
    const option = this.page.getByRole('option', { name: optionName });
    await option.waitFor({ state: 'visible' });
    await option.click();
  }
}

module.exports = { BasePage };
