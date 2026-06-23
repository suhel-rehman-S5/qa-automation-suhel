'use strict';

const { StyleColorReviewPage } = require('./StyleColorReviewPage');

class CategoryRecapPage extends StyleColorReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Productivity: Graph Legend / Thumbnails ───────────────────────────────
    this.legendItem = (name) =>
      page.locator('.highcharts-legend-item', { hasText: name }).first();

    this.thumbnailItem = page
      .locator(
        '.flat-card, [class*="thumbnail"], [class*="Thumbnail"], ' +
        '[class*="companion"] [class*="card"], [class*="companion"] [class*="Card"]'
      )
      .first();
  }

  // ── Navigation: expand sidebar group ─────────────────────────────────────────

  async navigateToCategoryRecap() {
    // Check if any Category Recap sub-link is already visible
    const subLinkSelectors = [
      'a[data-qa="HistoryCatRecapCatSummaryWorklist-link"]',
      'a[href*="hist-category-summary"]',
      'a[href*="category-recap/category-summary"]',
      'a[href*="category-recap"][href*="summary"]',
      'a[href*="category-recap/product-mix"]',
      'a[href*="category-recap/productivity"]',
    ];

    for (const sel of subLinkSelectors) {
      const visible = await this.page.locator(sel).first().isVisible().catch(() => false);
      if (visible) return;
    }

    // Expand the Category Recap sidebar group
    const groupSelectors = [
      '[data-qa="CategoryRecap"] button',
      '[data-qa="category-recap"] button',
      'nav button:has-text("CATEGORY RECAP")',
      'li button:has-text("CATEGORY RECAP")',
    ];
    let expanded = await this._clickFirst(groupSelectors, 'navigateToCategoryRecap(expand)');
    if (!expanded) {
      const textEl = this.page.getByText('CATEGORY RECAP', { exact: true }).first();
      const visible = await textEl.isVisible().catch(() => false);
      if (visible) {
        console.log('navigateToCategoryRecap: matched "CATEGORY RECAP" text');
        await textEl.click();
      }
    }
    await this.page.waitForTimeout(500);
  }

  // ── Navigation: go to a Category Recap sub-view ───────────────────────────────

  async navigateToView(viewName) {
    await this.navigateToCategoryRecap();

    const urlSlugs = {
      'Category Summary': [
        'hist-category-recap-worklist/hist-category-summary',
        'category-recap/category-summary',
      ],
      'Product Mix':   ['category-recap/product-mix'],
      'Productivity':  ['category-recap/productivity'],
    }[viewName] || [];

    const dataQaKeys = {
      'Category Summary': [
        'HistoryCatRecapCatSummaryWorklist-link',
        'CategorySummary-link',
        'category-summary-link',
      ],
      'Product Mix':  ['ProductMix-link', 'product-mix-link'],
      'Productivity': ['Productivity-link', 'productivity-link'],
    }[viewName] || [];

    const selectors = [
      ...urlSlugs.map(s => `a[href$="${s}"]`),
      ...urlSlugs.map(s => `a[href*="${s}"]`),
      ...dataQaKeys.map(qa => `a[data-qa="${qa}"]`),
    ];

    let clicked = await this._clickFirst(selectors, `navigateToView(${viewName})`);
    if (!clicked) {
      const textLink = this.page.getByRole('link', { name: new RegExp(viewName, 'i') }).first();
      const visible = await textLink.isVisible().catch(() => false);
      if (visible) {
        console.log(`navigateToView(${viewName}): matched by link text`);
        await textLink.click();
      }
    }
    await this._waitForCheck(`navigateToView(${viewName})`);
  }

  // ── Navigation: Fast Nav (top-ribbon sub-view links) ─────────────────────────

  async navigateViaFastNav(viewName) {
    const urlSlugs = {
      'Category Summary': [
        'hist-category-recap-worklist/hist-category-summary',
        'category-summary',
      ],
      'Product Mix':  ['product-mix'],
      'Productivity': ['productivity'],
    }[viewName] || [];

    const selectors = urlSlugs.flatMap(s => [
      `a[href$="${s}"]:not([href*="assortment-build"])`,
      `a[href*="${s}"]:not([href*="assortment-build"])`,
    ]);

    let clicked = await this._clickFirst(selectors, `navigateViaFastNav(${viewName})`);
    if (!clicked) {
      const textLink = this.page.getByRole('link', { name: new RegExp(viewName, 'i') }).first();
      const visible = await textLink.isVisible().catch(() => false);
      if (visible) {
        console.log(`navigateViaFastNav(${viewName}): matched by link text`);
        await textLink.click();
      }
    }

    for (const slug of urlSlugs) {
      try {
        await this.page.waitForURL(`**/${slug}**`, { timeout: 5000 });
        break;
      } catch { /* empty */ }
    }
    await this._waitForCheck(`navigateViaFastNav(${viewName})`);
  }

  // ── Productivity: Legend / Thumbnails ─────────────────────────────────────────

  async toggleLegendItem(name) {
    const loc = this.legendItem(name);
    const visible = await loc.isVisible().catch(() => false);
    if (visible) {
      console.log(`toggleLegendItem: matched ".highcharts-legend-item" with text "${name}"`);
      await loc.click();
    } else {
      console.log(`toggleLegendItem: "${name}" legend item not visible — skipping`);
    }
  }

  async clickThumbnail() {
    const selectors = [
      '.flat-card',
      '[class*="thumbnail"]',
      '[class*="Thumbnail"]',
      '[class*="companion"] [class*="card"]',
      '[class*="companion"] [class*="Card"]',
    ];
    await this._clickFirst(selectors, 'clickThumbnail');
  }
}

module.exports = { CategoryRecapPage };
