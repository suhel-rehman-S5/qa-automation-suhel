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
    this.styleReviewLink    = page.getByText('STYLE REVIEW');
    this.collectionViewLink = page.getByRole('link', { name: ' Collection View' });
    this.canvasViewLink     = page.getByRole('link', { name: ' Canvas View' });
    this.summaryViewLink    = page.getByRole('link', { name: ' Summary View' });
    this.gridViewLink       = page.getByRole('link', { name: ' Grid View' });
    this.flowTypeViewLink   = page.getByRole('link', { name: ' Flow Type' });
    this.topTYvsLYViewLink  = page.getByRole('link', { name: ' Top TY vs LY' });

    // ── Data Refresh ───────────────────────────────────────────────────────
    this.groupByDropdown      = page.locator('.s5-MuiFormControl-root.form-control-dropdown').first();
    this.flowStatusToggle = (name) => page.getByRole('checkbox', { name });
    this.spinner              = page.locator('.fas.fa-spinner');
    this.refreshCheckIcon     = page.locator('.fas.fa-check');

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

  async navigateToView(viewName) {
    const links = {
      'Collection View': this.collectionViewLink,
      'Canvas View':     this.canvasViewLink,
      'Summary View':    this.summaryViewLink,
      'Grid View':       this.gridViewLink,
      'Flow Type':       this.flowTypeViewLink,
      'Top TY vs LY':    this.topTYvsLYViewLink,
    };
    await this.waitForVisible(this.refreshCheckIcon);
    await links[viewName].click();
    await this.waitForVisible(this.refreshCheckIcon);
  }

  async selectGroupByValue(value) {
    await this.groupByDropdown.click();
    await this.page.getByRole('option', { name: value }).click();
  }

  async clickFlowStatusToggle(name) {
    await this.flowStatusToggle(name).click();
  }

  async verifyDataRefresh() {
    await this.waitForVisible(this.spinner);
    await this.waitForVisible(this.refreshCheckIcon);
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
