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
}

module.exports = { BasePage };
