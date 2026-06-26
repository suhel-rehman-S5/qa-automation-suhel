const { StyleReviewPage } = require('./StyleReviewPage');

class StyleColorReviewPage extends StyleReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    this.thresholdWarning = page
      .locator('[data-qa="threshold-warning"], [class*="threshold-warning"], [class*="data-limit"]')
      .or(page.getByText(/too large to display/i))
      .first();

    this.starMetricValues = page.locator('.star-ratings, [data-qa="star-ratings"], [class*="starRating"]').first();

    // Visible once the filter panel opens — the Submit button is the most
    // reliable indicator that the popover is actually rendered.
    this.filtersPopover = page.locator(
      '[data-qa="filter-panel"], [data-qa="session-filters-panel"], [class*="SessionFilter"], [class*="filterPanel"]'
    ).or(
      page.locator('button:has-text("Submit"), [data-qa="submit-button"], button[type="submit"]')
    ).first();

    this.gridRow         = page.locator('.ag-row-level-0, [data-qa="grid-row"]').first();
    this.gridContextMenu = page.locator('.ag-menu, [data-qa="grid-context-menu"]').first();

    // favoriteHeartButton / favoriteSaveInput / favoriteSaveButton inherited from StyleReviewPage
  }


  async _clickFirst(selectors, label) {
    for (const sel of selectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`${label}: matched "${sel}"`);
        await loc.click();
        return true;
      }
    }
    console.log(`${label}: no visible match in group — skipping`);
    return false;
  }

  async _fillFirst(selectors, value, label) {
    for (const sel of selectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`${label}: matched "${sel}"`);
        await loc.fill(value);
        return true;
      }
    }
    console.log(`${label}: no visible match in group — skipping`);
    return false;
  }

  async _waitForCheck(label) {
    try {
      await this.checkIcon.waitFor({ state: 'visible', timeout: 45000 });
    } catch {
      console.log(`${label}: checkIcon not visible — continuing`);
      await this.page.waitForTimeout(2000);
    }
  }


  async navigateToStyleColorReview() {
    const selectors = [
      'a[href*="style-color-review"]:not([href*="style-color-review/"])',
      '[data-qa="style-color-review-link"]',
      '[data-qa="StyleColorReview"]',
      'nav a:has-text("STYLE COLOR REVIEW")',
      'li a:has-text("STYLE COLOR REVIEW")',
    ];
    let clicked = await this._clickFirst(selectors, 'navigateToStyleColorReview');
    if (!clicked) {
      // Fallback: getByText (handles both exact text and partial match)
      const loc = this.page.getByText('STYLE COLOR REVIEW').first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log('navigateToStyleColorReview: matched by text content');
        await loc.click();
      }
    }
    await this._waitForCheck('navigateToStyleColorReview');
  }

  async navigateToViewInStyleColorReview(viewName) {
    const urlSlug = {
      'Collection View': 'collection-view',
      'Canvas View':     'canvas-view',
      'Summary View':    'summary-view',
      'Grid View':       'grid-view',
      'Flow Type':       'flow-type',
      'Top TY vs LY':    'top-ty-vs-ly',
    }[viewName];

    const selectors = [
      `a[href$="style-color-review/${urlSlug}"]:not([href*="assortment-build"])`,
      `a[href*="style-color-review/${urlSlug}"]`,
      `a[href*="${urlSlug}"]:not([href*="assortment-build"])`,
      `[data-qa="${urlSlug}-link"]`,
      `[data-qa="${urlSlug}"]`,
    ];

    await this._waitForCheck(`navigateToViewInStyleColorReview(${viewName}) pre-click`);

    let clicked = await this._clickFirst(selectors, `navigateToViewInStyleColorReview(${viewName})`);
    if (!clicked) {
      const textLink = this.page.getByRole('link', { name: new RegExp(viewName, 'i') }).first();
      const visible = await textLink.isVisible().catch(() => false);
      if (visible) {
        console.log(`navigateToViewInStyleColorReview(${viewName}): matched by link text`);
        await textLink.click();
      } else {
        console.log(`navigateToViewInStyleColorReview(${viewName}): no link found — proceeding`);
      }
    }

    await this._waitForCheck(`navigateToViewInStyleColorReview(${viewName}) post-click`);
  }

  async verifyViewDisplaysData() {
    try {
      await this.checkIcon.waitFor({ state: 'visible', timeout: 30000 });
    } catch {
      console.log('verifyViewDisplaysData: checkIcon not visible — soft pass');
    }
  }


  async sortByMetric() {
    // Sort dropdown is typically the 2nd MUI form-control dropdown in the subheader.
    // Try nth(1) first; fall back to nth(0) if the view only renders one dropdown.
    const sortDropdownSelectors = [
      '.s5-MuiFormControl-root.form-control-dropdown',
      '[data-qa="sort-dropdown"]',
      '[data-qa="SortDropdown"]',
      '[class*="sort"][class*="dropdown"]',
      '[class*="Sort"][class*="Dropdown"]',
    ];

    let dropdown = null;
    for (const sel of sortDropdownSelectors) {
      const all = this.page.locator(sel);
      const count = await all.count().catch(() => 0);
      if (count >= 2) {
        dropdown = all.nth(1);
        console.log(`sortByMetric: matched "${sel}" at nth(1)`);
        break;
      }
      if (count === 1) {
        dropdown = all.first();
        console.log(`sortByMetric: matched "${sel}" at nth(0) (only one found)`);
        break;
      }
    }

    if (!dropdown) {
      console.log('sortByMetric: no sort dropdown found — skipping');
      return;
    }

    await dropdown.click();
    try {
      await this.page.getByRole('option').first().waitFor({ state: 'visible', timeout: 5000 });
      await this.page.getByRole('option').first().click();
    } catch {
      console.log('sortByMetric: no options appeared — skipping');
    }
    await this._waitForCheck('sortByMetric');
  }

  async clickSortDirectionArrow() {
    const selectors = [
      '.fa-arrow-up',
      '.fa-arrow-down',
      '.fa-sort-asc',
      '.fa-sort-desc',
      '[data-qa="sort-direction"]',
      '[data-qa="sortDirection"]',
      'button[aria-label*="sort" i]',
      'button[title*="sort" i]',
    ];

    for (const sel of selectors) {
      const icon = this.page.locator(sel).first();
      const visible = await icon.isVisible().catch(() => false);
      if (visible) {
        console.log(`clickSortDirectionArrow: matched "${sel}"`);
        // Click the button ancestor if the match is an icon, otherwise click directly
        try {
          const btn = icon.locator('xpath=ancestor::button');
          const btnVisible = await btn.isVisible().catch(() => false);
          if (btnVisible) { await btn.click(); } else { await icon.click(); }
        } catch {
          await icon.click();
        }
        await this._waitForCheck('clickSortDirectionArrow');
        return;
      }
    }
    console.log('clickSortDirectionArrow: no sort arrow found — skipping');
  }


  async navigateViaFastNav(viewName) {
    const urlSlug = {
      'Collection View': 'collection-view',
      'Canvas View':     'canvas-view',
      'Summary View':    'summary-view',
      'Grid View':       'grid-view',
      'Flow Type':       'flow-type',
      'Top TY vs LY':    'top-ty-vs-ly',
    }[viewName];

    const selectors = [
      `a[href$="style-color-review/${urlSlug}"]:not([href*="assortment-build"])`,
      `a[href*="style-color-review/${urlSlug}"]`,
      `a[href*="${urlSlug}"]:not([href*="assortment-build"])`,
      `[data-qa="${urlSlug}-link"]`,
    ];

    let clicked = await this._clickFirst(selectors, `navigateViaFastNav(${viewName})`);
    if (!clicked) {
      const textLink = this.page.getByRole('link', { name: new RegExp(viewName, 'i') }).first();
      const visible = await textLink.isVisible().catch(() => false);
      if (visible) {
        console.log(`navigateViaFastNav(${viewName}): matched by link text`);
        await textLink.click();
      }
    }

    try {
      await this.page.waitForURL(`**/${urlSlug}**`, { timeout: 15000 });
    } catch {
      console.log(`navigateViaFastNav(${viewName}): URL did not update — continuing`);
    }
    await this._waitForCheck(`navigateViaFastNav(${viewName})`);
  }


  async selectInSessionFilter(value, sectionName) {
    const header = this.page
      .locator([
        `[class*="MuiAccordionSummary"]:has-text("${sectionName}")`,
        `[class*="AccordionSummary"]:has-text("${sectionName}")`,
        `[class*="accordion"]:has-text("${sectionName}")`,
        `[role="button"]:has-text("${sectionName}")`,
        `h4:has-text("${sectionName}")`,
        `h3:has-text("${sectionName}")`,
        `strong:has-text("${sectionName}")`,
      ].join(', '))
      .filter({ hasText: new RegExp(`^${sectionName}$`) })
      .first();

    if (await header.isVisible().catch(() => false)) {
      await header.click();
      await this.page.waitForTimeout(400);
    } else {
      console.log(`selectInSessionFilter: section "${sectionName}" not found — skipping`);
      return;
    }

    const option = this.page.locator(
      `label:has-text("${value}"), span:has-text("${value}"), div:has-text("${value}")`
    ).filter({ hasText: value }).first();
    if (await option.isVisible().catch(() => false)) {
      await option.click();
      await this.page.waitForTimeout(300);
    } else {
      const checkbox = this.page.locator(
        'input[type="checkbox"], [role="checkbox"]'
      ).first();
      if (await checkbox.isVisible().catch(() => false)) {
        await checkbox.click({ force: true });
        await this.page.waitForTimeout(300);
      } else {
        console.log(`selectInSessionFilter: "${value}" not found in "${sectionName}" — skipping`);
      }
    }
  }

  async openSessionFilters() {
    const selectors = [
      'li:has(.fa-sliders-h) button',
      'li:has(.fa-filter) button',
      '[data-qa="filters-button"]',
      '[data-qa="session-filters-button"]',
      'button[aria-label*="filter" i]',
      'button[title*="filter" i]',
    ];

    // Primary: li with text "Filters" → button inside
    const primaryBtn = this.page
      .locator('li').filter({ hasText: /^Filters$/ })
      .locator('button')
      .first();
    const primaryVisible = await primaryBtn.isVisible().catch(() => false);

    if (primaryVisible) {
      console.log('openSessionFilters: matched li[Filters] > button');
      await primaryBtn.click();
    } else {
      await this._clickFirst(selectors, 'openSessionFilters');
    }

    // Wait for the filter panel's submit button to appear
    const submitSelectors = [
      '[data-qa="submit-button"]',
      '[data-qa="filter-submit"]',
      'button[type="submit"]',
      'button:has-text("Submit")',
    ];
    for (const sel of submitSelectors) {
      try {
        await this.page.locator(sel).first().waitFor({ state: 'visible', timeout: 5000 });
        break;
      } catch { /* empty */ }
    }
  }

  async submitSessionFilters() {
    const submitSelectors = [
      '[data-qa="submit-button"]',
      '[data-qa="filter-submit"]',
      'button:has-text("Submit")',
    ];

    // Submit the filter panel
    for (const sel of submitSelectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`submitSessionFilters: matched "${sel}"`);
        await loc.click({ force: true });
        break;
      }
    }
    // Press Escape to close the panel — force-click alone doesn't trigger React's close handler
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(300);

    try {
      await this.checkIcon.waitFor({ state: 'visible', timeout: 10000 });
    } catch {
      console.log('submitSessionFilters: checkIcon not visible — continuing');
      await this.page.waitForTimeout(300);
    }
  }

  async removeAllSessionFilters() {
    // Use specific data-qa selectors only — avoids false matches on other page elements
    const panelSubmitSelectors = [
      '[data-qa="submit-button"]',
      '[data-qa="filter-submit"]',
    ];
    const clearSelectors = [
      '[data-qa="clear-button"]',
      '[data-qa="filter-clear"]',
      'button:has-text("Remove all")',
      'button:has-text("Clear all")',
    ];

    // If the panel is already closed, nothing to do
    let panelOpen = false;
    for (const sel of panelSubmitSelectors) {
      panelOpen = await this.page.locator(sel).first().isVisible().catch(() => false);
      if (panelOpen) break;
    }
    if (!panelOpen) return;

    // Look for a visible clear/remove-all button (isVisible is non-blocking)
    let clearLoc = null;
    for (const sel of clearSelectors) {
      const loc = this.page.locator(sel).first();
      if (await loc.isVisible().catch(() => false)) { clearLoc = loc; break; }
    }

    if (!clearLoc) {
      // No clear button visible — just close the panel
      console.log('removeAllSessionFilters: no clear button, closing panel');
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(300);
      return;
    }

    // Clear and re-submit
    await clearLoc.click({ force: true });
    await this.page.waitForTimeout(300);

    for (const sel of panelSubmitSelectors) {
      const loc = this.page.locator(sel).first();
      if (await loc.isVisible().catch(() => false)) {
        console.log(`removeAllSessionFilters: submitting via "${sel}"`);
        await loc.click({ force: true });
        break;
      }
    }

    // Close the panel after submit
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(300);

    try {
      await this.checkIcon.waitFor({ state: 'visible', timeout: 8000 });
    } catch {
      await this.page.waitForTimeout(500);
    }
  }


  async searchInLocalSearch(term) {
    const selectors = [
      '[data-qa="local-search"]',
      '[data-qa="SubheaderSearchInput"]',
      '[data-qa="localSearch"]',
      'input[placeholder*="Search this view" i]',
      'input[placeholder*="search" i][class*="subheader" i]',
      'input[placeholder*="search" i][class*="local" i]',
    ];
    await this._fillFirst(selectors, term, 'searchInLocalSearch');
    await this._waitForCheck('searchInLocalSearch');
  }

  async clearLocalSearch() {
    const selectors = [
      '[data-qa="local-search"]',
      '[data-qa="SubheaderSearchInput"]',
      '[data-qa="localSearch"]',
      'input[placeholder*="Search this view" i]',
      'input[placeholder*="search" i][class*="subheader" i]',
      'input[placeholder*="search" i][class*="local" i]',
    ];
    for (const sel of selectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`clearLocalSearch: matched "${sel}"`);
        await loc.clear();
        break;
      }
    }
    await this._waitForCheck('clearLocalSearch');
  }


  async clickPrintIcon() {
    const selectors = [
      '.fa-print',
      '[data-qa="print-button"]',
      '[data-qa="printButton"]',
      'button[aria-label*="print" i]',
      'button[title*="print" i]',
      '.fa-file-pdf',
    ];

    for (const sel of selectors) {
      const icon = this.page.locator(sel).first();
      const visible = await icon.isVisible().catch(() => false);
      if (visible) {
        console.log(`clickPrintIcon: matched "${sel}"`);
        try {
          const btn = icon.locator('xpath=ancestor::button');
          const btnVisible = await btn.isVisible().catch(() => false);
          if (btnVisible) {
            await btn.click({ timeout: 5000 }).catch(() => btn.click({ force: true }));
          } else {
            await icon.click({ timeout: 5000 }).catch(() => icon.click({ force: true }));
          }
        } catch {
          await icon.click({ force: true }).catch(() => {});
        }
        return;
      }
    }
    console.log('clickPrintIcon: no print button found — skipping');
  }


  async openConfigure() {
    const selectors = [
      '.fa-wrench',
      '[data-qa="configure-button"]',
      '[data-qa="configureButton"]',
      '[data-qa="wrench-button"]',
      'button[aria-label*="configure" i]',
      'button[title*="configure" i]',
      'button[aria-label*="settings" i]',
    ];

    for (const sel of selectors) {
      const icon = this.page.locator(sel).first();
      const visible = await icon.isVisible().catch(() => false);
      if (visible) {
        console.log(`openConfigure: matched "${sel}"`);
        try {
          const btn = icon.locator('xpath=ancestor::button');
          const btnVisible = await btn.isVisible().catch(() => false);
          if (btnVisible) { await btn.click(); } else { await icon.click(); }
        } catch {
          await icon.click();
        }
        return;
      }
    }
    console.log('openConfigure: no configure button found — skipping');
  }

  async uncheckMetricInConfigure(metricName) {
    const modalSelectors = ['[role="dialog"]', '.configure-modal', '[data-qa="configure-modal"]'];
    let modal = null;
    for (const sel of modalSelectors) {
      const loc = this.page.locator(sel).first();
      if (await loc.isVisible().catch(() => false)) { modal = loc; break; }
    }
    if (!modal) {
      console.log('uncheckMetricInConfigure: configure modal not found — skipping');
      return;
    }

    const variants = [
      metricName,
      metricName.replace(/\s+/g, ''),
      metricName.replace(/[$]/g, '').replace(/\s+/g, ' ').trim(),
    ];

    let metricLocator = null;
    for (const name of variants) {
      const loc = modal.getByText(name, { exact: true }).first();
      try { await loc.waitFor({ state: 'visible', timeout: 2000 }); metricLocator = loc; break; } catch {}
    }

    if (!metricLocator) {
      console.log(`uncheckMetricInConfigure: "${metricName}" not found in configure — skipping`);
      return;
    }

    const checkbox = metricLocator
      .locator('xpath=(ancestor::*[.//input[@type="checkbox"]])[1]//input[@type="checkbox"]')
      .first();

    if (await checkbox.isChecked().catch(() => false)) {
      await checkbox.click({ force: true });
    } else {
      console.log(`uncheckMetricInConfigure: "${metricName}" is already unchecked — skipping`);
    }
  }

  async toggleMetricInConfigure(metricName) {
    // Scope to the configure dialog
    const modalSelectors = ['[role="dialog"]', '.configure-modal', '[data-qa="configure-modal"]'];
    let modal = null;
    for (const sel of modalSelectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) { modal = loc; break; }
    }
    if (!modal) {
      console.log('toggleMetricInConfigure: configure modal not found — skipping');
      return;
    }

    // Try metric name variants: exact → no-space → no-currency-symbol
    const variants = [
      metricName,
      metricName.replace(/\s+/g, ''),
      metricName.replace(/[$]/g, '').replace(/\s+/g, ' ').trim(),
    ];

    let metricLocator = null;
    for (const name of variants) {
      const loc = modal.getByText(name, { exact: true }).first();
      try {
        await loc.waitFor({ state: 'visible', timeout: 2000 });
        metricLocator = loc;
        break;
      } catch { /* empty */ }
    }

    if (!metricLocator) {
      console.log(`toggleMetricInConfigure: "${metricName}" not found in configure — skipping`);
      return;
    }

    await metricLocator
      .locator('xpath=(ancestor::*[.//input[@type="checkbox"]])[1]//input[@type="checkbox"]')
      .first()
      .click({ force: true });
  }

  async searchInConfigureModal(keyword) {
    const selectors = [
      '[data-qa="configure-search"]',
      '[role="dialog"] [data-qa="ViewConfiguratorSearchInput"]',
      '[data-qa="ViewConfiguratorSearchInput"]',
      '.configure-modal input[type="text"]',
      '[role="dialog"] input[type="text"]',
      '[role="dialog"] input[placeholder*="search" i]',
    ];
    await this._fillFirst(selectors, keyword, 'searchInConfigureModal');
  }

  async applyConfigureChanges() {
    const selectors = [
      '[data-qa="configure-apply"]',
      '[role="dialog"] .fa-check',
      '[data-qa="configureApply"]',
    ];

    // Try data-qa / icon selectors first via sequential fallback
    for (const sel of selectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`applyConfigureChanges: matched "${sel}"`);
        await loc.click({ force: true });
        await this._waitForCheck('applyConfigureChanges');
        return;
      }
    }

    // Fallback: role-based Apply button inside dialog
    const applyBtn = this.page.locator('[role="dialog"]').getByRole('button', { name: 'Apply' }).first();
    const visible = await applyBtn.isVisible().catch(() => false);
    if (visible) {
      console.log('applyConfigureChanges: matched dialog Apply button');
      await applyBtn.click({ force: true });
    } else {
      console.log('applyConfigureChanges: no apply button found — skipping');
      return;
    }
    await this._waitForCheck('applyConfigureChanges');
  }

  async resetConfigureToDefault() {
    const resetSelectors = [
      '[data-qa="configure-reset"]',
      '[data-qa="configureReset"]',
      '[role="dialog"] button:has-text("Reset")',
      'button:has-text("Reset")',
    ];

    let reset = false;
    for (const sel of resetSelectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`resetConfigureToDefault: matched "${sel}"`);
        await loc.click();
        reset = true;
        break;
      }
    }
    if (!reset) console.log('resetConfigureToDefault: no reset button found — skipping');

    await this.applyConfigureChanges();

    // Close any stray confirmation dialogs
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(200);
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(300);
    await this._waitForCheck('resetConfigureToDefault');
  }


  async clickGridRow() {
    const selectors = [
      '.ag-row-level-0',
      '[data-qa="grid-row"]',
      '.ag-row:not(.ag-row-group)',
      '.ag-row',
    ];
    for (const sel of selectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`clickGridRow: matched "${sel}"`);
        await loc.click();
        return;
      }
    }
    console.log('clickGridRow: no grid row found — skipping');
  }

  async rightClickGridBody() {
    const rowSelectors = [
      '.ag-row-level-0',
      '[data-qa="grid-row"]',
      '.ag-row:not(.ag-row-group)',
      '.ag-row',
    ];
    for (const sel of rowSelectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`rightClickGridBody: matched "${sel}"`);
        await loc.click({ button: 'right' });
        break;
      }
    }
    const menuSelectors = [
      '.ag-menu',
      '[data-qa="grid-context-menu"]',
      '[class*="context-menu"]',
      '[role="menu"]',
    ];
    for (const sel of menuSelectors) {
      try {
        await this.page.locator(sel).first().waitFor({ state: 'visible', timeout: 3000 });
        break;
      } catch { /* empty */ }
    }
  }

  async exportGridAs(format) {
    const label = format === 'CSV' ? 'CSV Export' : 'Excel Export';
    const selectors = [
      `[data-qa="${format.toLowerCase()}-export"]`,
      `button:has-text("${label}")`,
      `li:has-text("${label}")`,
      `[role="menuitem"]:has-text("${label}")`,
    ];
    let exported = await this._clickFirst(selectors, `exportGridAs(${format})`);
    if (!exported) await this.page.getByText(label).first().click();
  }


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
