const { StyleReviewPage } = require('./StyleReviewPage');

class PerformancePage extends StyleReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Navigation ─────────────────────────────────────────────────────────
    this.performanceGroup  = page.getByText('PERFORMANCE', { exact: true });
    this.paretoSummaryLink = page.locator('a[href$="performance/pareto-summary"]');
    this.paretoDetailsLink = page.locator('a[href$="performance/pareto-details"]');

    // ── Pareto Details: Hectogram (top strip — select a different portion) ───
    // It's always the first/thinnest of the view's Highcharts containers.
    this.hectogramChart = page.locator('.highcharts-container').first();

    // ── Pareto Details: Graph Legend ──────────────────────────────────────────
    this.legendItem = (name) => page.locator('.highcharts-legend-item', { hasText: name }).first();

    // ── Pareto Details: Thumbnails ────────────────────────────────────────────
    this.thumbnailItem = (index) => page.locator(`.ReactVirtualized__Grid [data-qa="${index}"]`);

    // ── Pareto Details: Store Group ───────────────────────────────────────────
    this.storeGroupButton = page.locator('[data-qa-action="open-store-group"]');
    this.storeGroupClose  = page.locator('.exit-btn.fa-times').first();

    // After Session Filters closes, a stray right-pane action chrome
    // (data-qa="StylePaneActionsContainer") can stay rendered over the
    // wrench/print icons and intercept clicks — dismiss it before Configure.
    this.stylePaneCloseIcon = page.locator('[data-qa="rightContainerCloseIcon"]');
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async navigateToPerformance() {
    if (!(await this.paretoSummaryLink.isVisible())) {
      await this.performanceGroup.click();
    }
  }

  async navigateToView(viewName) {
    const links = {
      'Pareto Summary': this.paretoSummaryLink,
      'Pareto Details': this.paretoDetailsLink,
    };
    await this.navigateToPerformance();
    await links[viewName].click();
    await this.waitForVisible(this.checkIcon);
  }

  async navigateViaFastNav(viewName) {
    const urlSegments = {
      'Pareto Summary': 'pareto-summary',
      'Pareto Details': 'pareto-details',
    };
    const currentUrl = this.page.url();
    const perfMatch = currentUrl.match(/(.+\/performance)/);
    if (perfMatch) {
      await this.page.goto(`${perfMatch[1]}/${urlSegments[viewName]}`);
    } else {
      await this.page.goto(`${process.env.BASE_URL}/performance/${urlSegments[viewName]}`);
    }
    await this.page.waitForURL(`**/${urlSegments[viewName]}**`, { timeout: 15000 });
    await this.waitForVisible(this.checkIcon);
  }

  // ── Pareto Details: Hectogram ────────────────────────────────────────────────

  async selectHectogramPortion() {
    // The hectogram is a continuous strip (no discrete clickable points), so a
    // coordinate click on a different section is the only way to pick "a portion".
    // Highcharts renders a few seconds after the checkIcon appears, so wait for
    // the chart itself rather than relying on the generic data-ready signal.
    await this.hectogramChart.waitFor({ state: 'visible', timeout: 15000 });
    const box = await this.hectogramChart.boundingBox();
    await this.page.mouse.click(box.x + box.width * 0.7, box.y + box.height / 2);
    await this.waitForVisible(this.checkIcon);
  }

  // ── Pareto Details: Graph Legend ──────────────────────────────────────────────

  async toggleLegendItem(name) {
    await this.legendItem(name).click();
  }

  // ── Pareto Details: Thumbnails ──────────────────────────────────────────────────

  async selectThumbnail(index) {
    const thumb = this.thumbnailItem(index);
    await thumb.scrollIntoViewIfNeeded();
    await thumb.click();
  }

  // ── Pareto Details: Store Group ─────────────────────────────────────────────────

  async openStoreGroup() {
    await this.storeGroupButton.click();
  }

  async closeStoreGroup() {
    await this.storeGroupClose.click();
  }

  // ── Configure ────────────────────────────────────────────────────────────────

  async openConfigure() {
    if (await this.stylePaneCloseIcon.isVisible().catch(() => false)) {
      await this.stylePaneCloseIcon.click();
    }
    await super.openConfigure();
  }
}

module.exports = { PerformancePage };
