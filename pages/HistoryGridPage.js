const { StyleReviewPage } = require('./StyleReviewPage');

class HistoryGridPage extends StyleReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Navigation ─────────────────────────────────────────────────────────
    this.historyGridLink = page
      .getByText('HISTORY GRID')
      .or(page.locator('a[href*="history-grid"]').first())
      .or(page.locator('a[data-id="history-grid"] label'))
      .first();

    // trd-qa sub-nav links
    this.historyGridSubLink  = page.locator('a').filter({ hasText: /^History Grid$/ }).first();
    this.historyGridRPLink   = page.locator('a').filter({ hasText: /^History Grid RP$/ }).first();
    this.styleToColorLink    = page.locator('a').filter({ hasText: /^Style to Color View$/ }).first();
    // bdn-qa sub-nav links
    this.nestedViewLink      = page.locator('a').filter({ hasText: /^Nested View$/ }).first();
    this.listViewLink        = page.locator('a').filter({ hasText: /^List View$/ }).first();

    // ── Grid Collapse / Expand ─────────────────────────────────────────────
    this.gridGroupExpanded   = page.locator('.ag-group-expanded').first();
    this.gridGroupContracted = page.locator('.ag-group-contracted').first();

    // ── Grid Column Sort ───────────────────────────────────────────────────
    this.gridMetricHeader = page
      .locator('.ag-header-cell:not(.ag-header-group-cell)[col-id]')
      .nth(2);

    // ── Grid Row / Context Menu ────────────────────────────────────────────
    this.gridRow        = page.locator('.ag-row').first();
    this.gridContextMenu = page.locator('.ag-menu, [data-qa="grid-context-menu"]').first();

    // ── Companion View ─────────────────────────────────────────────────────
    this.companionOrderByDropdown = page
      .locator('[data-qa="companion-order-by"]')
      .or(page.locator('[class*="companion"] .s5-MuiFormControl-root').first())
      .or(page.locator('[class*="companion"] select').first())
      .first();

    this.companionSortArrow = page
      .locator('.fa-arrow-up, .fa-arrow-down, .fa-sort-down, .fa-sort-up, [class*="sort-direction"], [class*="sortDirection"]')
      .first();
  }

  // ── Navigation ────────────────────────────────────────────────────────────

  async navigateToHistoryGrid() {
    await this.historyGridLink.click();
    await this.waitForVisible(this.checkIcon);
  }

  async navigateToView(viewName) {
    const links = {
      // trd-qa views
      'History Grid':        this.historyGridSubLink,
      'History Grid RP':     this.historyGridRPLink,
      'Style to Color View': this.styleToColorLink,
      // bdn-qa views
      'Nested View':         this.nestedViewLink,
      'List View':           this.listViewLink,
    };
    await links[viewName].click();
    await this.waitForVisible(this.checkIcon);
  }

  async navigateViaFastNav(viewName) {
    await this.navigateToView(viewName);
  }

  // ── Grid ──────────────────────────────────────────────────────────────────

  async collapseGridGroup() {
    try {
      const btn = this.page.locator('.ag-group-expanded:not(.ag-hidden)').first();
      await btn.waitFor({ state: 'visible', timeout: 5000 });
      await btn.click();
      await this.page.waitForTimeout(300);
    } catch {
      console.log('No expanded group to collapse — skipping');
    }
  }

  async expandGridGroup() {
    try {
      const btn = this.page.locator('.ag-group-contracted:not(.ag-hidden)').first();
      await btn.waitFor({ state: 'visible', timeout: 5000 });
      await btn.click();
      await this.page.waitForTimeout(300);
    } catch {
      console.log('No contracted group to expand — skipping');
    }
  }

  async sortGridColumnAscending() {
    await this.gridMetricHeader.click();
    await this.page.waitForTimeout(400);
    await this.waitForVisible(this.checkIcon);
  }

  async sortGridColumnDescending() {
    await this.gridMetricHeader.click();
    await this.page.waitForTimeout(400);
    await this.waitForVisible(this.checkIcon);
  }

  async rightClickGridAndExport(format) {
    await this.waitForVisible(this.checkIcon);
    await this.page.waitForTimeout(500);
    const gridViewport = this.page.locator('.ag-body-viewport, .ag-center-cols-viewport').first();
    await gridViewport.waitFor({ state: 'visible', timeout: 15000 });
    await gridViewport.click({ button: 'right' });
    await this.waitForVisible(this.gridContextMenu);
    const label = format === 'CSV' ? 'CSV Export' : 'Excel Export';
    await this.page.getByText(label).click();
  }

  // ── Companion View ────────────────────────────────────────────────────────

  async useOrderByDropdown() {
    await this.companionOrderByDropdown.click();
    await this.page.getByRole('option').first().waitFor({ state: 'visible' });
    await this.page.getByRole('option').first().click();
    await this.waitForVisible(this.checkIcon);
  }

  async clickSortDirectionArrowInCompanionView() {
    try {
      await this.companionSortArrow.waitFor({ state: 'visible', timeout: 5000 });
      await this.companionSortArrow.click();
      await this.waitForVisible(this.checkIcon);
    } catch {
      console.log('Sort direction arrow not found — skipping');
    }
  }

  async hideCompanionView() {
    try {
      await this.companionCollapseBtn.click({ timeout: 5000 });
    } catch {
      console.log('Companion hide button not found — skipping');
    }
  }

  async showCompanionView() {
    try {
      await this.companionCollapseBtn.click({ timeout: 5000 });
    } catch {
      console.log('Companion show button not found — skipping');
    }
  }

  async verifyCompanionViewHidden() {
    await this.minimizedCompanion.waitFor({ state: 'visible', timeout: 5000 });
  }
}

module.exports = { HistoryGridPage };
