/**
 * StyleReviewPage.js
 * Page Object Model for the Style Review feature.
 */
const { BasePage } = require('./BasePage');

class StyleReviewPage extends BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Navigation ─────────────────────────────────────────────────────────
    this.styleReviewLink  = page.getByText('STYLE REVIEW');
    this.collectionViewLink = page.getByRole('link', { name: ' Collection View' });

    // ── Threshold Warning ──────────────────────────────────────────────────
    this.thresholdWarning = page.getByText('Data set is too large to display visually');
  }

  /**
   * Click the Style Review nav link
   */
  async navigateToStyleReview() {
    await this.styleReviewLink.click();
  }

  /**
   * Click the Collection View link
   */
  async navigateToCollectionView() {
    await this.collectionViewLink.click();
  }

  /**
   * Assert the threshold warning message is visible
   */
  async verifyThresholdWarningVisible() {
    await this.waitForVisible(this.thresholdWarning);
  }

  /**
   * Assert the threshold warning message is not visible
   */
  async verifyThresholdWarningNotVisible() {
    await this.waitForHidden(this.thresholdWarning);
  }
}

module.exports = { StyleReviewPage };
