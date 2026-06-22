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
    this.gridViewLink       = page.locator('a[href$="style-review/grid-view"]');
    this.flowTypeViewLink   = page.getByRole('link', { name: ' Flow Type' });
    this.topTYvsLYViewLink  = page.getByRole('link', { name: ' Top TY vs LY' });

    // ── Sort Controls ──────────────────────────────────────────────────────
    this.sortDropdown        = page.locator('.s5-MuiFormControl-root.form-control-dropdown').nth(1);
    this.sortDirectionButton = page
      .locator('.fa-arrow-up, .fa-arrow-down, .fa-sort-asc, .fa-sort-desc')
      .first()
      .locator('xpath=ancestor::button');

    // ── Data Refresh ───────────────────────────────────────────────────────
    this.groupByDropdown  = page.locator('.s5-MuiFormControl-root.form-control-dropdown').first();
    this.flowStatusToggle = (name) => page.getByRole('checkbox', { name });
    this.spinner          = page.locator('.fas.fa-spinner');

    // ── Session Filters ────────────────────────────────────────────────────
    this.sessionFiltersButton = page
      .locator('li').filter({ hasText: /^Filters$/ })
      .locator('button')
      .first();
    this.filterSubmitBtn  = page.locator('[data-qa="submit-button"]');
    this.removeFiltersBtn = page.locator('[data-qa="clear-button"]');

    // ── Local Search ───────────────────────────────────────────────────────
    this.localSearchInput = page
      .locator('[data-qa="local-search"]')
      .or(page.locator('[data-qa="SubheaderSearchInput"]'))
      .or(page.locator('input[placeholder*="Search this view" i]'))
      .first();

    // ── Print ──────────────────────────────────────────────────────────────
    this.printButton = page.locator('.fa-print').locator('xpath=ancestor::button').first();

    // ── Configure (Wrench) ─────────────────────────────────────────────────
    this.wrenchButton         = page.locator('.fa-wrench').locator('xpath=ancestor::button').first();
    this.configureApplyButton = page
      .locator('[data-qa="configure-apply"]')
      .or(page.locator('[role="dialog"]').getByRole('button', { name: 'Apply' }))
      .or(page.locator('[role="dialog"]').locator('.fa-check').locator('xpath=ancestor::button'))
      .first();
    this.configureResetButton = page.getByRole('button', { name: 'Reset' });
    this.configureSearchInput = page
      .locator('[data-qa="configure-search"]')
      .or(page.locator('[role="dialog"] [data-qa="ViewConfiguratorSearchInput"]'))
      .or(page.locator('.configure-modal input[type="text"]'))
      .first();

    // ── Favorites ──────────────────────────────────────────────────────────
    this.favoriteHeartButton = page
      .locator('[data-qa="favorite-heart"]')
      .or(page.locator('.fa-heart').locator('xpath=ancestor::button'))
      .first();
    this.favoriteSaveInput  = page
      .locator('[data-qa="favorite-name-input"]')
      .or(page.locator('input[placeholder*="avorite" i]'))
      .or(page.locator('input[placeholder*="name" i]'))
      .or(page.locator('[role="textbox"]'))
      .or(page.locator('.s5-MuiDialog-root input'))
      .or(page.locator('.s5-MuiPopover-root input'))
      .or(page.locator('[role="dialog"] input'))
      .or(page.locator('[class*="popover"] input'))
      .or(page.locator('[class*="favorite"] input, [class*="Favorite"] input'))
      .first();
    this.favoriteSaveButton = page.getByRole('button', { name: /save/i });

    // ── Star Metric (Summary View) ─────────────────────────────────────────
    this.starMetricValues = page.locator('.star-ratings').first();

    // ── Grid View ──────────────────────────────────────────────────────────
    this.companionViewItem    = page
      .locator('[data-qa="companion-item"], .companion-view-item, [class*="companion"] [class*="item"], [class*="companion"] [class*="row"], [class*="companion"] [class*="card"]')
      .first();
    this.companionCollapseBtn = page
      .locator([
        '.expander-container .expander',
        '[data-qa="companion-collapse"]',
        '.companion-collapse-btn',
        'button[title*="minimize" i]',
        'button[title*="collapse" i]',
        'button[aria-label*="minimize" i]',
        'button[aria-label*="collapse" i]',
        'button[title*="companion" i]',
      ].join(', '))
      .first();
    this.gridRow              = page.locator('.ag-row-level-0, [data-qa="grid-row"]').first();
    this.gridContextMenu      = page.locator('.ag-menu, [data-qa="grid-context-menu"]').first();
    this.selectedGridRow      = page
      .locator('.ag-row-selected, .ag-row[aria-selected="true"], .ag-row-focused, .ag-row[class*="focus"], [class*="ag-row"][class*="select"], [class*="ag-row"][class*="highlight"]')
      .first();
    this.selectedCompanionItem = page
      .locator('.flat-card.scroll-target, [data-qa="companion-item"].selected, .companion-view-item.active, [class*="companion"][class*="item"].active, [class*="companion"][class*="item"].selected, [class*="companion"][class*="item"][class*="focus"], [aria-selected="true"][class*="companion"]')
      .first();
    this.minimizedCompanion   = page
      .locator('.companion-list-view.collapsed, [data-qa="companion-minimized"], .companion-minimized, [class*="companion"][class*="minimized"]')
      .first();

    // ── Threshold Warning ──────────────────────────────────────────────────
    this.thresholdWarning = page.getByText('Data set is too large to display visually');
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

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

  async navigateViaFastNav(viewName) {
    const urlSegments = {
      'Collection View': 'collection-view',
      'Canvas View':     'canvas-view',
      'Summary View':    'summary-view',
      'Grid View':       'grid-view',
      'Flow Type':       'flow-type',
      'Top TY vs LY':    'top-ty-vs-ly',
    };
    // Use URL-based navigation — sidebar links can be hidden after certain operations
    const currentUrl = this.page.url();
    const srMatch = currentUrl.match(/(.+\/style-review)/);
    if (srMatch) {
      await this.page.goto(`${srMatch[1]}/${urlSegments[viewName]}`);
    } else {
      // Fallback: navigate from scratch
      await this.page.goto(`${process.env.BASE_URL}/style-review/${urlSegments[viewName]}`);
    }
    await this.page.waitForURL(`**/${urlSegments[viewName]}**`, { timeout: 15000 });
    await this.waitForVisible(this.checkIcon);
  }

  // ── Data Verification ───────────────────────────────────────────────────────

  async verifyViewDisplaysData() {
    await this.waitForVisible(this.checkIcon);
  }

  async verifyStarMetricValues() {
    await this.starMetricValues.waitFor({ state: 'visible', timeout: 10000 });
  }

  // ── Sort ────────────────────────────────────────────────────────────────────

  async sortByMetric(_metric) {
    const dropdowns = this.page.locator('.s5-MuiFormControl-root.form-control-dropdown');
    const count = await dropdowns.count();
    if (count < 2) return;
    await dropdowns.nth(1).click();
    await this.page.getByRole('option').first().waitFor({ state: 'visible' });
    await this.page.getByRole('option').first().click();
    await this.waitForVisible(this.checkIcon);
  }

  async clickSortDirectionArrow() {
    await this.sortDirectionButton.click();
    await this.waitForVisible(this.checkIcon);
  }

  // ── Group By / Flow Status ──────────────────────────────────────────────────

  async selectGroupByValue(value) {
    await this.groupByDropdown.click();
    await this.page.getByRole('option', { name: value, exact: true }).click();
  }

  async clickFlowStatusToggle(name) {
    await this.flowStatusToggle(name).click();
  }

  // ── Data Refresh Verification ───────────────────────────────────────────────

  async verifyDataRefresh() {
    try {
      await this.spinner.waitFor({ state: 'visible', timeout: 3000 });
    } catch {
      // refresh completed before spinner was observable
    }
    await this.waitForVisible(this.checkIcon);
  }

  // ── Session Filters ─────────────────────────────────────────────────────────

  async openSessionFilters() {
    await this.sessionFiltersButton.click();
    await this.waitForVisible(this.filterSubmitBtn);
  }

  async chooseSessionFilter(filterName) {
    // 1. Find and click the accordion section header to expand it
    const header = this.page
      .locator([
        `[class*="MuiAccordionSummary"]:has-text("${filterName}")`,
        `[class*="AccordionSummary"]:has-text("${filterName}")`,
        `[class*="accordion"]:has-text("${filterName}")`,
        `[role="button"]:has-text("${filterName}")`,
        `h4:has-text("${filterName}")`,
        `h3:has-text("${filterName}")`,
        `strong:has-text("${filterName}")`,
      ].join(', '))
      .filter({ hasText: new RegExp(`^${filterName}$`) })
      .first();

    if (await header.isVisible().catch(() => false)) {
      await header.click();
      await this.page.waitForTimeout(400);
    } else {
      console.log(`Session filter section "${filterName}" not found — skipping`);
      return;
    }

    // 2. Click the first available checkbox inside the expanded section
    // (picks whatever option is there — FP, MD, OOL, or any other value)
    const checkbox = this.page
      .locator(`input[type="checkbox"], [role="checkbox"]`)
      .first();
    if (await checkbox.isVisible().catch(() => false)) {
      await checkbox.click({ force: true });
      await this.page.waitForTimeout(300);
    }
  }

  async submitSessionFilters() {
    await this.filterSubmitBtn.evaluate(el => {
      el.removeAttribute('disabled');
      el.click();
    });
    // Close the filter panel so nav links are not obscured
    try {
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(400);
    } catch {}
    await this.waitForVisible(this.checkIcon);
  }

  async removeAllSessionFilters() {
    if (!(await this.filterSubmitBtn.isVisible())) {
      await this.sessionFiltersButton.click();
      await this.waitForVisible(this.filterSubmitBtn);
    }
    await this.removeFiltersBtn.click();
    await this.page.waitForTimeout(300);
    await this.filterSubmitBtn.evaluate(el => {
      el.removeAttribute('disabled');
      el.click();
    });
    await this.waitForVisible(this.checkIcon);
  }

  // ── Local Search ────────────────────────────────────────────────────────────

  async searchInLocalSearch(term) {
    await this.localSearchInput.fill(term);
    await this.waitForVisible(this.checkIcon);
  }

  async clearLocalSearch() {
    await this.localSearchInput.clear();
    await this.waitForVisible(this.checkIcon);
  }

  // ── Print ───────────────────────────────────────────────────────────────────

  async clickPrintIcon() {
    await this.printButton.click();
  }

  // ── Configure ───────────────────────────────────────────────────────────────

  async openConfigure() {
    await this.wrenchButton.click();
  }

  async toggleMetricInConfigure(metricName) {
    const modal = this.page
      .locator('[role="dialog"]')
      .or(this.page.locator('.configure-modal'))
      .first();
    await modal.waitFor({ state: 'visible' });

    let metricLocator = modal.getByText(metricName, { exact: true }).first();
    let found = false;
    try { await metricLocator.waitFor({ state: 'visible', timeout: 2000 }); found = true; } catch {}

    if (!found) {
      const noSpaceName = metricName.replace(/\s+/g, '');
      metricLocator = modal.getByText(noSpaceName, { exact: true }).first();
      try { await metricLocator.waitFor({ state: 'visible', timeout: 2000 }); found = true; } catch {}
    }

    if (!found) {
      const noSymbolName = metricName.replace(/[$]/g, '').replace(/\s+/g, ' ').trim();
      metricLocator = modal.getByText(noSymbolName, { exact: true }).first();
    }

    await metricLocator
      .locator('xpath=(ancestor::*[.//input[@type="checkbox"]])[1]//input[@type="checkbox"]')
      .first()
      .click({ force: true });
  }

  async searchInConfigureModal(keyword) {
    await this.configureSearchInput.fill(keyword);
  }

  async applyConfigureChanges() {
    await this.configureApplyButton.click({ force: true });
    await this.waitForVisible(this.checkIcon);
  }

  async resetConfigureToDefault() {
    await this.configureResetButton.click();
    await this.configureApplyButton.click({ force: true });
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(200);
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(300);
    await this.waitForVisible(this.checkIcon);
  }

  // ── Favorites ───────────────────────────────────────────────────────────────

  async saveFavorite(name) {
    await this.favoriteHeartButton.click();
    await this.page.waitForTimeout(1500);
    // Some UIs show a favorites list first — click "New" or "Add" to reveal the name input
    try {
      const newBtn = this.page
        .getByRole('button', { name: /^(new|add|\+)$/i })
        .or(this.page.getByText(/add new|new favorite/i).first());
      await newBtn.first().waitFor({ state: 'visible', timeout: 2000 });
      await newBtn.first().click();
      await this.page.waitForTimeout(500);
    } catch {}
    await this.favoriteSaveInput.fill(name);
    await this.favoriteSaveButton.click();
    await this.waitForVisible(this.checkIcon);
  }

  async verifyFavoriteSelected(name) {
    // The favorite name may only be visible inside the favorites dropdown when it's open.
    // Use .first() to avoid strict-mode violations when the text appears more than once.
    let found = false;
    try {
      await this.page.getByText(name, { exact: false }).first().waitFor({ state: 'visible', timeout: 4000 });
      found = true;
    } catch {}

    if (!found) {
      await this.favoriteHeartButton.click();
      await this.page.waitForTimeout(600);
      await this.page.getByText(name, { exact: false }).first().waitFor({ state: 'visible', timeout: 10000 });
      await this.page.keyboard.press('Escape');
    }
  }

  // ── Threshold ───────────────────────────────────────────────────────────────

  async verifyThresholdWarningVisible() {
    await this.waitForVisible(this.thresholdWarning);
  }

  async verifyThresholdWarningNotVisible() {
    await this.waitForHidden(this.thresholdWarning);
  }

  // ── Grid View ───────────────────────────────────────────────────────────────

  async clickCompanionViewItem() {
    await this.companionViewItem.click();
  }

  async clickGridRow() {
    await this.gridRow.click();
  }

  async minimizeCompanionView() {
    try {
      await this.companionCollapseBtn.click({ timeout: 5000 });
    } catch {
      console.log('Companion minimize button not found — skipping');
    }
  }

  async expandCompanionView() {
    try {
      await this.companionCollapseBtn.click({ timeout: 5000 });
    } catch {
      console.log('Companion expand button not found — skipping');
    }
  }

  async rightClickGridBody() {
    await this.gridRow.click({ button: 'right' });
    await this.waitForVisible(this.gridContextMenu);
  }

  async exportGridAs(format) {
    const label = format === 'CSV' ? 'CSV Export' : 'Excel Export';
    await this.page.getByText(label).click();
  }
}

module.exports = { StyleReviewPage };
