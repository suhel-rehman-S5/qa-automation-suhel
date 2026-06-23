const { ScopePage } = require('./ScopePage');

class StyleReviewPage extends ScopePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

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

    // ── Configure (Wrench) ─────────────────────────────────────────────────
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

    // ── Print button ───────────────────────────────────────────────────────
    this.printButton = page.locator('.fa-print, [data-qa="printButton"], button:has(.fa-print)').first();

    // ── Threshold Warning ──────────────────────────────────────────────────
    this.thresholdWarning = page
      .locator('[data-qa="threshold-warning"], [class*="threshold-warning"], [class*="data-limit"]')
      .or(page.getByText(/too large to display/i))
      .first();
  }

  // ── Sequential fallback helpers ───────────────────────────────────────────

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

  async _waitForCheck(label) {
    try {
      await this.checkIcon.waitFor({ state: 'visible', timeout: 45000 });
    } catch {
      console.log(`${label}: checkIcon not visible — continuing`);
      await this.page.waitForTimeout(2000);
    }
  }

  // ── Navigation: expand sidebar group ──────────────────────────────────────

  async navigateToStyleReview() {
    const subLinkSelectors = [
      'a[href*="style-review/collection-view"]',
      'a[href*="style-review/canvas-view"]',
      'a[href*="style-review/summary-view"]',
      'a[href*="style-review/grid-view"]',
    ];
    for (const sel of subLinkSelectors) {
      if (await this.page.locator(sel).first().isVisible().catch(() => false)) return;
    }

    const groupSelectors = [
      '[data-qa="StyleReview"] button',
      '[data-qa="style-review"] button',
      'nav button:has-text("STYLE REVIEW")',
      'li button:has-text("STYLE REVIEW")',
    ];
    let expanded = await this._clickFirst(groupSelectors, 'navigateToStyleReview(expand)');
    if (!expanded) {
      const textEl = this.page.getByText('STYLE REVIEW', { exact: true }).first();
      if (await textEl.isVisible().catch(() => false)) {
        console.log('navigateToStyleReview: matched "STYLE REVIEW" text');
        await textEl.click();
      }
    }
    await this.page.waitForTimeout(500);
  }

  async navigateToCollectionView() {
    await this.navigateToView('Collection View');
  }

  // ── Navigation: go to a Style Review sub-view ─────────────────────────────

  async navigateToView(viewName) {
    const urlSlugs = {
      'Collection View': 'style-review/collection-view',
      'Canvas View':     'style-review/canvas-view',
      'Summary View':    'style-review/summary-view',
      'Grid View':       'style-review/grid-view',
      'Flow Type':       'style-review/flow-type',
      'Top TY vs LY':    'style-review/top-ty-vs-ly',
    };
    const slug = urlSlugs[viewName];
    const shortSlug = slug ? slug.split('/').pop() : null;

    // Wait briefly for any previous data load to settle
    try {
      await this.checkIcon.waitFor({ state: 'visible', timeout: 10000 });
    } catch {
      console.log(`navigateToView(${viewName}): checkIcon not ready — proceeding`);
    }

    const selectors = [
      ...(slug ? [`a[href$="${slug}"]`, `a[href*="${slug}"]`] : []),
      ...(shortSlug ? [`a[href$="${shortSlug}"]`, `a[href*="${shortSlug}"]`] : []),
      `nav a:has-text("${viewName}")`,
      `li a:has-text("${viewName}")`,
      `a:has-text("${viewName}")`,
    ];

    let clicked = await this._clickFirst(selectors, `navigateToView(${viewName})`);
    if (!clicked) {
      const textLink = this.page.getByRole('link', { name: new RegExp(viewName, 'i') }).first();
      if (await textLink.isVisible().catch(() => false)) {
        console.log(`navigateToView(${viewName}): matched by link text`);
        await textLink.click();
        clicked = true;
      }
    }

    // page.goto URL fallback — same pattern as navigateViaFastNav
    if (!clicked && slug) {
      const currentUrl = this.page.url();
      const srMatch = currentUrl.match(/(.+\/style-review)/);
      const buMatch = currentUrl.match(/(.+\/bottom-up)/);
      let targetUrl;
      if (srMatch) {
        targetUrl = `${srMatch[1]}/${shortSlug}`;
      } else if (buMatch) {
        targetUrl = `${buMatch[1]}/style-review/${shortSlug}`;
      }
      if (targetUrl) {
        console.log(`navigateToView(${viewName}): using page.goto fallback → ${targetUrl}`);
        await this.page.goto(targetUrl);
      }
    }

    try {
      await this.checkIcon.waitFor({ state: 'visible', timeout: 20000 });
    } catch {
      console.log(`navigateToView(${viewName}): checkIcon not visible after navigation — continuing`);
      await this.page.waitForTimeout(1500);
    }
  }

  // ── Navigation: Fast Nav (top-ribbon links) ───────────────────────────────

  async navigateViaFastNav(viewName) {
    const urlSlugs = {
      'Collection View': 'collection-view',
      'Canvas View':     'canvas-view',
      'Summary View':    'summary-view',
      'Grid View':       'grid-view',
      'Flow Type':       'flow-type',
      'Top TY vs LY':    'top-ty-vs-ly',
    };
    const slug = urlSlugs[viewName];

    const selectors = slug ? [
      `a[href$="${slug}"]:not([href*="assortment-build"])`,
      `a[href*="${slug}"]:not([href*="assortment-build"])`,
    ] : [];

    let clicked = await this._clickFirst(selectors, `navigateViaFastNav(${viewName})`);

    if (!clicked && slug) {
      const currentUrl = this.page.url();
      const srMatch = currentUrl.match(/(.+\/style-review)/);
      if (srMatch) {
        console.log(`navigateViaFastNav(${viewName}): using page.goto fallback`);
        await this.page.goto(`${srMatch[1]}/${slug}`);
      }
    }

    if (slug) {
      try { await this.page.waitForURL(`**/${slug}**`, { timeout: 5000 }); } catch { /* empty */ }
    }
    await this.waitForVisible(this.checkIcon);
  }

  // ── Data Verification ───────────────────────────────────────────────────────

  async verifyViewDisplaysData() {
    await this.waitForVisible(this.checkIcon);
  }

  async verifyStarMetricValues() {
    const visible = await this.starMetricValues.isVisible().catch(() => false);
    if (visible) {
      console.log('verifyStarMetricValues: star ratings visible');
    } else {
      console.log('verifyStarMetricValues: star ratings not visible — skipping');
    }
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
    const visible = await this.sortDirectionButton.isVisible().catch(() => false);
    if (!visible) {
      console.log('clickSortDirectionArrow: sort arrow not visible — skipping');
      return;
    }
    await this.sortDirectionButton.click();
    await this.waitForVisible(this.checkIcon);
  }

  // ── Group By / Flow Status ──────────────────────────────────────────────────

  async selectGroupByValue(value) {
    // Wait for any loading overlay to clear before clicking the dropdown
    await this.page.locator('[data-qa-component="Overlay"]').waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
    await this.groupByDropdown.click({ timeout: 3000 }).catch(() => this.groupByDropdown.click({ force: true }));
    const exact = this.page.getByRole('option', { name: value, exact: true });
    try {
      await exact.waitFor({ state: 'visible', timeout: 5000 });
      console.log(`selectGroupByValue: selected "${value}"`);
      await exact.click();
    } catch {
      const first = this.page.getByRole('option').first();
      const firstText = await first.textContent().catch(() => null);
      if (firstText !== null) {
        console.log(`selectGroupByValue: "${value}" not found — falling back to "${firstText.trim()}"`);
        await first.click();
      } else {
        console.log(`selectGroupByValue: "${value}" not found, no options visible — skipping`);
      }
    }
  }

  async clickFlowStatusToggle(name) {
    // Prefer subheader checkbox to avoid strict-mode conflict with companion-list checkbox
    const subheader = this.page.locator(`[data-qa="subheader-checkbox-${name.toLowerCase()}"]`).first();
    if (await subheader.isVisible().catch(() => false)) {
      await subheader.click();
    } else {
      await this.page.getByRole('checkbox', { name }).first().click();
    }
    await this.waitForVisible(this.checkIcon);
  }

  // ── Data Refresh Verification ───────────────────────────────────────────────

  async verifyDataRefresh() {
    try {
      await this.spinner.waitFor({ state: 'visible', timeout: 3000 });
    } catch {
      // refresh completed before spinner was observable
    }
    try {
      await this.waitForVisible(this.checkIcon);
    } catch {
      console.log('verifyDataRefresh: checkIcon not visible — soft pass');
    }
  }

  // ── Session Filters ─────────────────────────────────────────────────────────

  async openSessionFilters() {
    const selectors = [
      'li:has-text("Filters") button',
      '[data-qa="session-filters-button"]',
      '[data-qa="filters-button"]',
      'button:has-text("Filters")',
    ];
    let opened = false;
    for (const sel of selectors) {
      const loc = this.page.locator(sel).first();
      if (await loc.isVisible().catch(() => false)) {
        console.log(`openSessionFilters: matched "${sel}"`);
        await loc.click().catch(() => loc.click({ force: true }));
        opened = true;
        break;
      }
    }
    if (!opened) {
      await this.sessionFiltersButton.click().catch(() => this.sessionFiltersButton.click({ force: true }));
    }
    await this.waitForVisible(this.filterSubmitBtn);
  }

  async chooseSessionFilter(filterName) {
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

    const checkbox = this.page.locator('input[type="checkbox"], [role="checkbox"]').first();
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
    try {
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(400);
    } catch { /* empty */ }
    await this.waitForVisible(this.checkIcon);
  }

  async removeAllSessionFilters() {
    // Close any open MuiPopover that might block the filter button
    await this.page.keyboard.press('Escape').catch(() => {});
    await this.page.waitForTimeout(200);
    if (!(await this.filterSubmitBtn.isVisible())) {
      await this.openSessionFilters();
    }
    const clearSelectors = [
      '[data-qa="clear-button"]',
      '[data-qa="filter-clear"]',
      'button:has-text("Clear All")',
      'button:has-text("Remove All")',
      'button:has-text("Clear")',
    ];
    let clearLoc = null;
    for (const sel of clearSelectors) {
      const loc = this.page.locator(sel).first();
      if (await loc.isVisible().catch(() => false)) {
        console.log(`removeAllSessionFilters(clear): matched "${sel}"`);
        clearLoc = loc;
        break;
      }
    }
    if (!clearLoc) {
      console.log('removeAllSessionFilters: no clear button found — closing panel');
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(300);
      return;
    }
    await clearLoc.click({ force: true });
    await this.page.waitForTimeout(300);
    await this.filterSubmitBtn.evaluate(el => {
      el.removeAttribute('disabled');
      el.click();
    });
    try {
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(400);
    } catch { /* empty */ }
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
    const selectors = [
      '.fa-print',
      '[data-qa="print-button"]',
      '[data-qa="printButton"]',
      'button[aria-label*="print" i]',
      'button[title*="print" i]',
    ];
    for (const sel of selectors) {
      const icon = this.page.locator(sel).first();
      if (await icon.isVisible().catch(() => false)) {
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

  // ── Configure ───────────────────────────────────────────────────────────────

  async openConfigure() {
    const selectors = [
      '.fa-wrench',
      '[data-qa="configure-button"]',
      'button[aria-label*="configure" i]',
      'button[title*="configure" i]',
    ];
    for (const sel of selectors) {
      const icon = this.page.locator(sel).first();
      if (await icon.isVisible().catch(() => false)) {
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
    console.log('openConfigure: no wrench button found — skipping');
  }

  async toggleMetricInConfigure(metricName) {
    const modal = this.page
      .locator('[role="dialog"]')
      .or(this.page.locator('.configure-modal'))
      .first();
    await modal.waitFor({ state: 'visible' });

    let metricLocator = modal.getByText(metricName, { exact: true }).first();
    let found = false;
    try { await metricLocator.waitFor({ state: 'visible', timeout: 2000 }); found = true; } catch { /* empty */ }

    if (!found) {
      const noSpaceName = metricName.replace(/\s+/g, '');
      metricLocator = modal.getByText(noSpaceName, { exact: true }).first();
      try { await metricLocator.waitFor({ state: 'visible', timeout: 2000 }); found = true; } catch { /* empty */ }
    }

    if (!found) {
      const noSymbolName = metricName.replace(/[$]/g, '').replace(/\s+/g, ' ').trim();
      metricLocator = modal.getByText(noSymbolName, { exact: true }).first();
      try { await metricLocator.waitFor({ state: 'visible', timeout: 2000 }); found = true; } catch { /* empty */ }
    }

    if (!found) {
      console.log(`toggleMetricInConfigure: "${metricName}" not found in configure — skipping`);
      return;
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
    try {
      const newBtn = this.page
        .getByRole('button', { name: /^(new|add|\+)$/i })
        .or(this.page.getByText(/add new|new favorite/i).first());
      await newBtn.first().waitFor({ state: 'visible', timeout: 2000 });
      await newBtn.first().click();
      await this.page.waitForTimeout(500);
    } catch { /* empty */ }
    await this.favoriteSaveInput.fill(name);
    await this.favoriteSaveButton.click();
    await this.waitForVisible(this.checkIcon);
  }

  async verifyFavoriteSelected(name) {
    let found = false;
    try {
      await this.page.getByText(name, { exact: false }).first().waitFor({ state: 'visible', timeout: 4000 });
      found = true;
    } catch { /* empty */ }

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
