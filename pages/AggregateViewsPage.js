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
    this.productDetailsLink  = page
      .locator('a[href*="product-details"]')
      .or(page.locator('a[href*="product-detail"]'))
      .or(page.getByRole('link', { name: /product details/i }))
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
    const links = {
      'Nested Attribute': this.nestedAttributeLink,
      'Product Details':  this.productDetailsLink,
    };
    await links[viewName].click();
    await this.waitForVisible(this.checkIcon);
  }

  async navigateViaFastNav(viewName) {
    const urlSegments = {
      'Nested Attribute': 'nested-attribute',
      'Product Details':  'product-details',
    };
    await this.nestedAttributeLink
      .or(this.productDetailsLink)
      .first();
    const link = viewName === 'Nested Attribute' ? this.nestedAttributeLink : this.productDetailsLink;
    await link.click();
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
    await modal.locator('input[type="checkbox"]').first().click({ force: true });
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
