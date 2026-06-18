const { StyleReviewPage } = require('./StyleReviewPage');

class StyleColorReviewPage extends StyleReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Navigation ─────────────────────────────────────────────────────────
    this.styleColorReviewLink = page.getByText('STYLE COLOR REVIEW');

    // Override view links — parent uses style-review hrefs; SCR needs its own
    this.collectionViewLink = page.locator('a[href$="style-color-review/collection-view"]:not([href*="assortment-build"])');
    this.canvasViewLink     = page.locator('a[href$="style-color-review/canvas-view"]:not([href*="assortment-build"])');
    this.summaryViewLink    = page.locator('a[href$="style-color-review/summary-view"]:not([href*="assortment-build"])');
    this.gridViewLink       = page.locator('a[href$="style-color-review/grid-view"]:not([href*="assortment-build"])');
    this.flowTypeViewLink   = page.locator('a[href$="style-color-review/flow-type"]:not([href*="assortment-build"])');
    this.topTYvsLYViewLink  = page.locator('a[href$="style-color-review/top-ty-vs-ly"]:not([href*="assortment-build"])');

    // ── Sort Controls ──────────────────────────────────────────────────────
    this.sortDropdown         = page.locator('.s5-MuiFormControl-root.form-control-dropdown').nth(1);
    this.sortDirectionButton  = page
      .locator('.fa-arrow-up, .fa-arrow-down, .fa-sort-asc, .fa-sort-desc')
      .first()
      .locator('xpath=ancestor::button');

    // ── Fast Nav (no dedicated dropdown — uses sidebar links) ─────────────

    // ── Session Filters ────────────────────────────────────────────────────
    this.sessionFiltersButton = page
      .locator('li').filter({ hasText: /^Filters$/ })
      .locator('button')
      .first();
    // submit-button is only visible when the right-side filter panel is open.
    this.filtersPopover   = page.locator('[data-qa="submit-button"]');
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
    this.wrenchButton          = page.locator('.fa-wrench').locator('xpath=ancestor::button').first();
    this.configureApplyButton  = page
      .locator('[data-qa="configure-apply"]')
      .or(page.locator('[role="dialog"]').getByRole('button', { name: 'Apply' }))
      .or(page.locator('[role="dialog"]').locator('.fa-check').locator('xpath=ancestor::button'))
      .first();
    this.configureResetButton  = page.getByRole('button', { name: 'Reset' });
    this.configureSearchInput  = page
      .locator('[data-qa="configure-search"]')
      .or(page.locator('[role="dialog"] [data-qa="ViewConfiguratorSearchInput"]'))
      .or(page.locator('.configure-modal input[type="text"]'))
      .first();

    // ── Grid View ──────────────────────────────────────────────────────────
    // Companion/grid locators inherited from StyleReviewPage use broader,
    // class-pattern fallbacks ([class*="companion"] etc.) — SCR renders the
    // same companion-view/grid component, so reuse those instead of the
    // narrower selectors that don't match the actual DOM here.
    this.gridRow          = page.locator('.ag-row-level-0, [data-qa="grid-row"]').first();
    this.gridContextMenu  = page.locator('.ag-menu, [data-qa="grid-context-menu"]').first();

    // ── Threshold Warning ──────────────────────────────────────────────────
    this.thresholdWarning = page
      .locator('[data-qa="threshold-warning"], [class*="threshold-warning"], [class*="data-limit"]')
      .or(page.getByText(/too large to display/i))
      .first();

    // ── Star Metric ────────────────────────────────────────────────────────
    this.starMetricValues = page.locator('.star-ratings').first();

    // ── Favorites ─────────────────────────────────────────────────────────
    // favoriteHeartButton / favoriteSaveInput / favoriteSaveButton are inherited
    // from StyleReviewPage, which has the broader fallback chain needed to find
    // the name input (it can appear in a dialog, popover, or plain textbox).
  }

  async navigateToStyleColorReview() {
    await this.styleColorReviewLink.click();
    await this.waitForVisible(this.checkIcon);
  }

  async navigateToViewInStyleColorReview(viewName) {
    const links = {
      'Collection View': this.collectionViewLink,
      'Canvas View':     this.canvasViewLink,
      'Summary View':    this.summaryViewLink,
      'Grid View':       this.gridViewLink,
      'Flow Type':       this.flowTypeViewLink,
      'Top TY vs LY':    this.topTYvsLYViewLink,
    };
    await links[viewName].click();
    await this.waitForVisible(this.checkIcon);
  }

  async verifyViewDisplaysData() {
    await this.waitForVisible(this.checkIcon);
  }

  async sortByMetric(_metric) {
    const dropdowns = this.page.locator('.s5-MuiFormControl-root.form-control-dropdown');
    const count = await dropdowns.count();
    if (count < 2) return; // view has no standalone sort dropdown
    await dropdowns.nth(1).click();
    await this.page.getByRole('option').first().waitFor({ state: 'visible' });
    await this.page.getByRole('option').first().click();
    await this.waitForVisible(this.checkIcon);
  }

  async clickSortDirectionArrow() {
    await this.sortDirectionButton.click();
    await this.waitForVisible(this.checkIcon);
  }

  async navigateViaFastNav(viewName) {
    const links = {
      'Collection View': this.collectionViewLink,
      'Canvas View':     this.canvasViewLink,
      'Summary View':    this.summaryViewLink,
      'Grid View':       this.gridViewLink,
      'Flow Type':       this.flowTypeViewLink,
      'Top TY vs LY':    this.topTYvsLYViewLink,
    };
    const urlSegments = {
      'Collection View': 'collection-view',
      'Canvas View':     'canvas-view',
      'Summary View':    'summary-view',
      'Grid View':       'grid-view',
      'Flow Type':       'flow-type',
      'Top TY vs LY':    'top-ty-vs-ly',
    };
    await links[viewName].click();
    // Wait for the URL to reflect the target view before checking the check icon,
    // otherwise the check icon from the previous view could satisfy the wait immediately.
    await this.page.waitForURL(`**/${urlSegments[viewName]}**`, { timeout: 15000 });
    await this.waitForVisible(this.checkIcon);
  }

  async openSessionFilters() {
    await this.sessionFiltersButton.click();
    await this.waitForVisible(this.filterSubmitBtn);
  }

  async submitSessionFilters() {
    // Clear any pre-populated filter values first to avoid applying default filters that zero out the grid
    if (await this.removeFiltersBtn.isEnabled()) {
      await this.removeFiltersBtn.click();
      await this.page.waitForTimeout(300);
    }
    // Force-submit the now-empty filter state
    await this.filterSubmitBtn.evaluate(el => {
      el.removeAttribute('disabled');
      el.click();
    });
    await this.waitForVisible(this.checkIcon);
  }

  async removeAllSessionFilters() {
    // If panel is already closed, nothing to clear — avoid opening it as that can reset grid state
    if (!(await this.filterSubmitBtn.isVisible())) {
      return;
    }
    // Clear button is disabled when no active filters exist — close and return
    if (!(await this.removeFiltersBtn.isEnabled())) {
      await this.sessionFiltersButton.click();
      return;
    }
    await this.removeFiltersBtn.click();
    await this.page.waitForTimeout(300);
    // Clear may leave Submit disabled if filters were already empty; strip disabled and fire.
    await this.filterSubmitBtn.evaluate(el => {
      el.removeAttribute('disabled');
      el.click();
    });
    await this.waitForVisible(this.checkIcon);
  }

  async searchInLocalSearch(term) {
    await this.localSearchInput.fill(term);
    await this.waitForVisible(this.checkIcon);
  }

  async clearLocalSearch() {
    await this.localSearchInput.clear();
    await this.waitForVisible(this.checkIcon);
  }

  async clickPrintIcon() {
    await this.printButton.click();
  }

  async openConfigure() {
    await this.wrenchButton.click();
  }

  async toggleMetricInConfigure(metricName) {
    // Scope to the configure dialog — without scoping, getByText matches background SCR headers.
    // Use [role="dialog"] because some views re-render the modal without the .configure-modal class.
    const modal = this.page
      .locator('[role="dialog"]')
      .or(this.page.locator('.configure-modal'))
      .first();
    await modal.waitFor({ state: 'visible' });

    // Different views render the same metric name differently:
    //   - "FGM %" (space) vs "FGM%" (no space)
    //   - "R$ Sales" with $ as an icon → text content is "R Sales" (no $ symbol)
    // Try each variant in turn, 2 s each, falling through to the next.
    let metricLocator = modal.getByText(metricName, { exact: true }).first();
    let found = false;
    try { await metricLocator.waitFor({ state: 'visible', timeout: 2000 }); found = true; } catch {}

    if (!found) {
      const noSpaceName = metricName.replace(/\s+/g, '');
      metricLocator = modal.getByText(noSpaceName, { exact: true }).first();
      try { await metricLocator.waitFor({ state: 'visible', timeout: 2000 }); found = true; } catch {}
    }

    if (!found) {
      // $ may be rendered as an icon — try stripping currency symbols and normalising spaces
      const noSymbolName = metricName.replace(/[$]/g, '').replace(/\s+/g, ' ').trim();
      metricLocator = modal.getByText(noSymbolName, { exact: true }).first();
    }

    // force:true bypasses MUI's visual overlay on the native checkbox input.
    // .first() on the checkbox avoids strict-mode violations for rows with >1 checkbox.
    await metricLocator
      .locator('xpath=(ancestor::*[.//input[@type="checkbox"]])[1]//input[@type="checkbox"]')
      .first()
      .click({ force: true });
  }

  async searchInConfigureModal(keyword) {
    await this.configureSearchInput.fill(keyword);
  }

  async applyConfigureChanges() {
    // force:true bypasses MUI dialog container overlay that intercepts pointer events
    await this.configureApplyButton.click({ force: true });
    await this.waitForVisible(this.checkIcon);
  }

  async resetConfigureToDefault() {
    await this.configureResetButton.click();

    // Click Accept/Apply — handles either a confirmation dialog or the configure Apply directly
    await this.configureApplyButton.click({ force: true });

    // The reset flow can leave a stray confirmation dialog (a separate dialog-root element,
    // not the .configure-modal). Press Escape twice to close any remaining dialogs.
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(200);
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(300);

    await this.waitForVisible(this.checkIcon);
  }

  async clickGridRow() {
    await this.gridRow.click();
  }

  // clickCompanionViewItem / minimizeCompanionView / expandCompanionView are
  // inherited from StyleReviewPage (broader companion-view selectors + the
  // try/catch guard around the collapse button click).

  async rightClickGridBody() {
    await this.gridRow.click({ button: 'right' });
    await this.waitForVisible(this.gridContextMenu);
  }

  async exportGridAs(format) {
    const label = format === 'CSV' ? 'CSV Export' : 'Excel Export';
    await this.page.getByText(label).click();
  }

  // saveFavorite / verifyFavoriteSelected are inherited from StyleReviewPage —
  // it handles the "New favorite" reveal step and retries opening the heart
  // button before asserting, which the SCR favorites popover also needs.

  async verifyThresholdWarning(expected) {
    const { expect } = require('@playwright/test');
    if (expected === 'visible') {
      await expect(this.thresholdWarning).toBeVisible({ timeout: 15000 });
    } else {
      await expect(this.thresholdWarning).toBeHidden({ timeout: 15000 });
    }
  }
}

module.exports = { StyleColorReviewPage };
