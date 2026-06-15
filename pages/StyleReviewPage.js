const { ScopePage } = require('./ScopePage');

class StyleReviewPage extends ScopePage {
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
    // this.gridViewLink       = page.locator('[data-qa="GridView-link"]');
    this.gridViewLink = page.locator('a[href$="style-review/grid-view"]');
    this.flowTypeViewLink   = page.getByRole('link', { name: ' Flow Type' });
    this.topTYvsLYViewLink  = page.getByRole('link', { name: ' Top TY vs LY' });

    // ── Data Refresh ───────────────────────────────────────────────────────
    this.groupByDropdown  = page.locator('.s5-MuiFormControl-root.form-control-dropdown').first();
    this.flowStatusToggle = (name) => page.getByRole('checkbox', { name });
    this.spinner          = page.locator('.fas.fa-spinner');

    // ── Threshold Warning ──────────────────────────────────────────────────
    this.thresholdWarning = page.getByText('Data set is too large to display visually');
  }

  async navigateToStyleReview() {
    await this.styleReviewLink.click();
  }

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
    await this.waitForVisible(this.checkIcon);
    await links[viewName].click();
    await this.waitForVisible(this.checkIcon);
  }

  async selectGroupByValue(value) {
    await this.groupByDropdown.click();
    await this.page.getByRole('option', { name: value }).click();
  }

  async clickFlowStatusToggle(name) {
    await this.flowStatusToggle(name).click();
  }

  async verifyDataRefresh() {
    // Spinner may not appear for fast refreshes — don't hard-fail if it's missed
    try {
      await this.spinner.waitFor({ state: 'visible', timeout: 3000 });
    } catch {
      // refresh completed before we could observe the spinner
    }
    await this.waitForVisible(this.checkIcon);
  }

  async verifyThresholdWarningVisible() {
    await this.waitForVisible(this.thresholdWarning);
  }

  async verifyThresholdWarningNotVisible() {
    await this.waitForHidden(this.thresholdWarning);
  }
}

module.exports = { StyleReviewPage };
