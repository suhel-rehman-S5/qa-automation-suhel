'use strict';

const { StyleColorReviewPage } = require('./StyleColorReviewPage');

class PerformancePage extends StyleColorReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Pareto Details: Hectogram ───────────────────────────────────────────
    this.hectogramChart = page.locator('.highcharts-container').first();

    // ── Pareto Details: Graph Legend ────────────────────────────────────────
    this.legendItem = (name) => page.locator('.highcharts-legend-item', { hasText: name }).first();

    // Stray right-pane chrome can block wrench/print icons after Session Filters
    this.stylePaneCloseIcon = page.locator('[data-qa="rightContainerCloseIcon"]');
  }

  // ── Navigation: expand sidebar group ──────────────────────────────────────

  async navigateToPerformance() {
    const subLinkSelectors = [
      'a[href$="performance/pareto-summary"]',
      'a[href*="performance/pareto-summary"]',
      'a[href$="performance/pareto-details"]',
      'a[href*="performance/pareto-details"]',
    ];

    for (const sel of subLinkSelectors) {
      const visible = await this.page.locator(sel).first().isVisible().catch(() => false);
      if (visible) return;
    }

    const groupSelectors = [
      '[data-qa="Performance"] button',
      '[data-qa="performance"] button',
      'nav button:has-text("PERFORMANCE")',
      'li button:has-text("PERFORMANCE")',
    ];
    let expanded = await this._clickFirst(groupSelectors, 'navigateToPerformance(expand)');
    if (!expanded) {
      const textEl = this.page.getByText('PERFORMANCE', { exact: true }).first();
      const visible = await textEl.isVisible().catch(() => false);
      if (visible) {
        console.log('navigateToPerformance: matched "PERFORMANCE" text');
        await textEl.click();
      }
    }
    await this.page.waitForTimeout(500);
  }

  // ── Navigation: go to a Performance sub-view ──────────────────────────────

  async navigateToView(viewName) {
    await this.navigateToPerformance();

    const urlSlugs = {
      'Pareto Summary': ['performance/pareto-summary'],
      'Pareto Details': ['performance/pareto-details'],
    }[viewName] || [];

    const selectors = [
      ...urlSlugs.map(s => `a[href$="${s}"]`),
      ...urlSlugs.map(s => `a[href*="${s}"]`),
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

  // ── Navigation: Fast Nav (top-ribbon links) ───────────────────────────────

  async navigateViaFastNav(viewName) {
    const urlSlugs = {
      'Pareto Summary': ['pareto-summary'],
      'Pareto Details': ['pareto-details'],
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

  // ── Pareto Details: Hectogram ─────────────────────────────────────────────

  async selectHectogramPortion() {
    await this.hectogramChart.waitFor({ state: 'visible', timeout: 15000 });
    const box = await this.hectogramChart.boundingBox();
    await this.page.mouse.click(box.x + box.width * 0.7, box.y + box.height / 2);
    await this._waitForCheck('selectHectogramPortion');
  }

  // ── Pareto Details: Graph Legend ──────────────────────────────────────────

  async toggleLegendItem(name) {
    const loc = this.legendItem(name);
    const visible = await loc.isVisible().catch(() => false);
    if (visible) {
      console.log(`toggleLegendItem: matched ".highcharts-legend-item" with text "${name}"`);
      await loc.click();
    } else {
      console.log(`toggleLegendItem: "${name}" not visible — skipping`);
    }
  }

  // ── Pareto Details: Thumbnails ────────────────────────────────────────────

  async selectThumbnail(index = 1) {
    const selectors = [
      `.ReactVirtualized__Grid [data-qa="${index}"]`,
      `.ReactVirtualized__Grid [data-qa="${index - 1}"]`,
      '[class*="thumbnail"]:nth-child(2)',
      '[class*="Thumbnail"]:nth-child(2)',
      '[class*="companion"] [class*="card"]:nth-child(2)',
      '[class*="flat-card"]:nth-child(2)',
    ];
    await this._clickFirst(selectors, 'selectThumbnail');
  }

  // ── Pareto Details: Store Group ───────────────────────────────────────────

  async openStoreGroup() {
    const selectors = [
      '[data-qa-action="open-store-group"]',
      'button:has-text("Store Group")',
      '[class*="store-group"] button',
    ];
    const clicked = await this._clickFirst(selectors, 'openStoreGroup');
    if (!clicked) {
      console.log('openStoreGroup: Store Group not available in this env — skipping');
    }
  }

  async closeStoreGroup() {
    const selectors = [
      '.exit-btn.fa-times',
      'button.fa-times',
      '[data-qa="close-store-group"]',
      'button:has-text("Close")',
    ];
    const clicked = await this._clickFirst(selectors, 'closeStoreGroup');
    if (!clicked) {
      console.log('closeStoreGroup: close button not found — skipping');
    }
  }

  // ── Configure ─────────────────────────────────────────────────────────────

  async openConfigure() {
    if (await this.stylePaneCloseIcon.isVisible().catch(() => false)) {
      await this.stylePaneCloseIcon.click();
    }
    await super.openConfigure();
  }
}

module.exports = { PerformancePage };
