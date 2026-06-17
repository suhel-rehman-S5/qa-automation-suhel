const { StyleReviewPage } = require('./StyleReviewPage');

class CategoryRecapPage extends StyleReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Navigation ─────────────────────────────────────────────────────────
    this.categoryRecapGroup = page.getByText('CATEGORY RECAP', { exact: true });
    // The legacy "Category Summary" sidebar link (data-qa="CategorySummary-link") is permanently
    // display:none — the real, visible entry point is the "Cat Summary Tabs" worklist link.
    this.categorySummaryLink = page.locator('a[data-qa="HistoryCatRecapCatSummaryWorklist-link"]');
    this.productMixLink      = page.locator('a[href$="category-recap/product-mix"]');
    this.productivityLink    = page.locator('a[href$="category-recap/productivity"]');

    // ── Productivity: Graph Legend / Thumbnails ───────────────────────────────
    this.legendItem = (name) => page.locator('.highcharts-legend-item', { hasText: name }).first();
    this.thumbnailItem = page
      .locator('.flat-card, [class*="thumbnail"], [class*="companion"] [class*="card"]')
      .first();
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async navigateToCategoryRecap() {
    if (!(await this.categorySummaryLink.isVisible())) {
      await this.categoryRecapGroup.click();
    }
  }

  async navigateToView(viewName) {
    const links = {
      'Category Summary': this.categorySummaryLink,
      'Product Mix':      this.productMixLink,
      'Productivity':     this.productivityLink,
    };
    await this.navigateToCategoryRecap();
    await links[viewName].click();
    await this.waitForVisible(this.checkIcon);
  }

  async navigateViaFastNav(viewName) {
    const urlSegments = {
      'Category Summary': 'hist-category-recap-worklist/hist-category-summary',
      'Product Mix':      'product-mix',
      'Productivity':     'productivity',
    };
    const currentUrl = this.page.url();
    const crMatch = currentUrl.match(/(.+\/category-recap)/);
    if (crMatch) {
      await this.page.goto(`${crMatch[1]}/${urlSegments[viewName]}`);
    } else {
      await this.page.goto(`${process.env.BASE_URL}/category-recap/${urlSegments[viewName]}`);
    }
    await this.page.waitForURL(`**/${urlSegments[viewName]}**`, { timeout: 15000 });
    await this.waitForVisible(this.checkIcon);
  }

  // ── Productivity: Graph Legend / Thumbnails ───────────────────────────────────

  async toggleLegendItem(name) {
    await this.legendItem(name).click();
  }

  async clickThumbnail() {
    await this.thumbnailItem.click();
  }
}

module.exports = { CategoryRecapPage };
