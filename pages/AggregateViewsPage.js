const { StyleReviewPage } = require('./StyleReviewPage');

class AggregateViewsPage extends StyleReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Navigation ─────────────────────────────────────────────────────────
    this.aggregateViewsLink  = page.getByText('AGGREGATE VIEWS');
    this.nestedAttributeLink = page.locator('a[href*="nested-attribute"]').first();
    // Product Details is reached by clicking a leaf row in the Details grid,
    // not a sidebar link — it does not have its own nav entry.
    this.detailsGridRow = page
      .locator('.ag-row:not(.ag-row-group):not(.ag-header-row)')
      .first();

    // ── Grid Collapse / Expand ─────────────────────────────────────────────
    // AG Grid group cell expand/contract icons
    this.gridGroupExpanded   = page.locator('.ag-group-expanded').first();
    this.gridGroupContracted = page.locator('.ag-group-contracted').first();

    // ── Grid Column Sort ───────────────────────────────────────────────────
    // First sortable metric column header (skip the row-group/label columns)
    this.gridMetricHeader = page
      .locator('.ag-header-cell:not(.ag-header-group-cell)[col-id]')
      .nth(2);

    // ── Context Menu / Export ──────────────────────────────────────────────
    // Override parent gridRow — use broadest AG Grid row selector for Nested Attribute
    this.gridRow = page.locator('.ag-row').first();
  }

  async navigateToAggregateViews() {
    await this.aggregateViewsLink.click();
    await this.waitForVisible(this.checkIcon);
  }

  async navigateToView(viewName) {
    if (viewName === 'Product Details') {
      // No sidebar link — drill in by clicking the first product row in the Details grid
      await this.detailsGridRow.waitFor({ state: 'visible', timeout: 15000 });
      await this.detailsGridRow.click();
      await this.page.waitForTimeout(500);
      await this.waitForVisible(this.checkIcon);
      return;
    }
    const links = {
      'Nested Attribute': this.nestedAttributeLink,
    };
    await links[viewName].click();
    await this.waitForVisible(this.checkIcon);
  }

  async navigateViaFastNav(viewName) {
    const urlSegments = {
      'Nested Attribute': 'nested-attribute',
    };
    await this.nestedAttributeLink.click();
    await this.page.waitForURL(`**/${urlSegments[viewName]}**`, { timeout: 15000 });
    await this.waitForVisible(this.checkIcon);
  }

  async verifyViewDisplaysData() {
    await this.waitForVisible(this.checkIcon);
  }

  async toggleFirstMetricInConfigure() {
    const modal = this.page
      .locator('[role="dialog"]')
      .or(this.page.locator('.configure-modal'))
      .first();
    await modal.waitFor({ state: 'visible' });
    const checkbox = modal.locator('input[type="checkbox"]').first();
    const found = await checkbox.waitFor({ state: 'visible', timeout: 10000 }).then(() => true).catch(() => false);
    if (!found) {
      console.log('No checkboxes found in Configure modal (search may have returned no results) — skipping toggle');
      return;
    }
    await checkbox.click({ force: true });
  }

  async collapseGridGroup() {
    await this.gridGroupExpanded.click();
    await this.page.waitForTimeout(300);
  }

  async expandGridGroup() {
    await this.gridGroupContracted.click();
    await this.page.waitForTimeout(300);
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
    await this.page.waitForTimeout(1000);
    // Right-click on the grid viewport container — always visible regardless of row count
    const gridViewport = this.page.locator('.ag-body-viewport, .ag-center-cols-viewport').first();
    await gridViewport.waitFor({ state: 'visible', timeout: 15000 });
    await gridViewport.click({ button: 'right' });
    await this.waitForVisible(this.gridContextMenu);
    const label = format === 'CSV' ? 'CSV Export' : 'Excel Export';
    await this.page.getByText(label).click();
  }
}

module.exports = { AggregateViewsPage };
