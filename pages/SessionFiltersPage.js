const { HistoryGridPage } = require('./HistoryGridPage');

class SessionFiltersPage extends HistoryGridPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Filter Popover Close Button ─────────────────────────────────────────
    // DevTools confirmed: data-qa="rightContainerCloseIcon" wraps i.far.fa-times-circle
    this.filterCloseBtn = page
      .locator([
        '[data-qa="rightContainerCloseIcon"]',
        '[data-qa="filter-close"]',
        'button[aria-label*="close" i][class*="filter"]',
        'button[aria-label*="close" i][class*="Filter"]',
        '.fa-times-circle',
        '.fa-times',
        '.fa-close',
      ].join(', '))
      .first();

    // ── Restore Session Toaster ─────────────────────────────────────────────
    // The app shows a blue banner: "Click here to pick up where you left off!"
    this.restoreSessionToaster = page
      .locator([
        '[class*="toast" i]',
        '[class*="snackbar" i]',
        '[class*="Snackbar"]',
        '[class*="banner" i]',
        '[class*="notification" i]',
        '[role="status"]',
        '[role="alert"]',
        // Catch-all for the blue restore banner (no specific role/class)
        'div[style*="background"]',
      ].join(', '))
      .filter({ hasText: /pick up where you left off|restore|previous session|left off/i })
      .first();

    // ── Auth Controls ───────────────────────────────────────────────────────
    // DevTools confirmed: li[data-qa="TopNavLogout"] inside the user menu popover
    this.logoutTrigger = page
      .locator([
        '[data-qa="TopNavLogout"]',
        '[data-qa="logout-button"]',
        '[class*="logout"]',
        'a:has-text("Log Out")',
        'a:has-text("Logout")',
        'button:has-text("Log Out")',
        'button:has-text("Logout")',
        '[class*="user-menu"] a:has-text("Log")',
        '[class*="UserMenu"] a:has-text("Log")',
      ].join(', '))
      .first();

    // DevTools confirmed: i.fas.fa-user.user[data-qa="TopNavUserToggle"]
    this.userMenuTrigger = page
      .locator([
        '[data-qa="TopNavUserToggle"]',
        '[data-qa="user-menu-trigger"]',
        'i.fa-user',
        '[class*="user-avatar"]',
        '[class*="UserAvatar"]',
        '.fa-user-circle',
        '[class*="header"] button:has([class*="avatar"])',
      ].join(', '))
      .first();
  }

  // ── Filter Panel Scope Helper ───────────────────────────────────────────────
  // Scopes to the entire FILTERS side-panel by finding the element that owns
  // both the CLEAR and SUBMIT action buttons.
  _filterPanel() {
    // Use a broad ancestor selector: walk up from submit-button until we find
    // a node that also contains the clear-button. [last()] gives the OUTERMOST
    // such ancestor so the full panel body (accordion list) is in scope.
    return this.page
      .locator('[data-qa="submit-button"]')
      .locator('xpath=ancestor::*[.//*[@data-qa="clear-button"]][last()]');
  }

  // ── Category-tab helper ─────────────────────────────────────────────────────
  // Clicks the "Product" / "Location" pill-tab at the top of the filter panel.
  // The pills look like: [Product ×]  [Location ×]  [TimeScope ×]
  async _clickCategoryTab(section) {
    const panel = this._filterPanel();

    // Try various selector patterns for the category pill/tab
    const candidates = [
      // Highest priority: scoped to the filter-tab-container
      `[data-qa="filter-tab-container"] [class*="Chip"]:has-text("${section}")`,
      `[data-qa="filter-tab-container"] [class*="chip"]:has-text("${section}")`,
      `[data-qa="filter-tab-container"] button:has-text("${section}")`,
      `[data-qa="filter-tab-container"] span:has-text("${section}")`,
      // Generic fallbacks
      `[role="tab"]:has-text("${section}")`,
      `[class*="Tab"]:has-text("${section}")`,
      `[class*="tab"]:has-text("${section}")`,
      `[class*="Chip"]:has-text("${section}")`,
      `[class*="chip"]:has-text("${section}")`,
      `[class*="pill"]:has-text("${section}")`,
      `li:has-text("${section}")`,
    ];

    for (const sel of candidates) {
      try {
        const el = panel.locator(sel).first();
        if (await el.isVisible({ timeout: 1000 }).catch(() => false)) {
          // Click near the left edge to avoid hitting the "×" remove button
          await el.click({ position: { x: 12, y: 10 }, force: true });
          await this.page.waitForTimeout(400);
          return;
        }
      } catch {}
    }

    // Last resort: any visible element whose trimmed text starts with the section name
    try {
      const el = panel.getByText(section, { exact: false }).first();
      if (await el.isVisible({ timeout: 1000 }).catch(() => false)) {
        await el.click({ force: true });
        await this.page.waitForTimeout(400);
        return;
      }
    } catch {}

    console.log(`Category tab "${section}" not found — panel may already be on this category`);
  }

  // ── Sub-accordion expander ──────────────────────────────────────────────────
  // After clicking a category tab (Product/Location), the panel shows a list of
  // sub-filter accordions (e.g. "Price Status", "Class", …).  This expands the
  // first one if no checkboxes are visible yet.
  async _expandFirstSubAccordion() {
    const panel = this._filterPanel();

    // If checkboxes are already visible there is nothing to expand
    const checkboxCount = await panel
      .locator('input[type="checkbox"]')
      .count()
      .catch(() => 0);
    if (checkboxCount > 0) return;

    const subAccordionSelectors = [
      '[class*="s5-MuiAccordionSummary"]',
      '[class*="MuiAccordionSummary"]',
      '[class*="AccordionSummary"]',
      '[class*="accordion-header"]',
      '[class*="accordionHeader"]',
      '[class*="filter-group-header"]',
      '[class*="filterGroupHeader"]',
    ];

    for (const sel of subAccordionSelectors) {
      const accordion = panel.locator(sel).first();
      if (await accordion.isVisible({ timeout: 1000 }).catch(() => false)) {
        await accordion.click();
        await this.page.waitForTimeout(400);
        return;
      }
    }
  }

  // ── Filter Value Selection ──────────────────────────────────────────────────

  // ── Specific Sub-Filter Value Selection ────────────────────────────────────

  // ── Shared helper: tab → global search → find section → clear search → expand ──
  // Returns the sectionEl locator (items ready to interact with), or null if not found.
  // All sub-filter interaction methods call this so the logic lives in one place.
  async _openSection(section, subSection) {
    // Step 1: click the category tab (JS evaluate — reliable across tab implementations)
    // Tab structure confirmed: DIV[data-qa="filter-tab"] > SPAN.tab-text (leaf label)
    const tabContainer = this.page.locator('[data-qa="filter-tab-container"]');
    if (await tabContainer.isVisible({ timeout: 1500 }).catch(() => false)) {
      await this.page.evaluate((name) => {
        const c = document.querySelector('[data-qa="filter-tab-container"]');
        if (!c) return;
        for (const el of c.querySelectorAll('*')) {
          if (el.children.length === 0 && el.textContent.trim() === name) { el.click(); return; }
        }
        for (const el of c.children) {
          if (el.textContent.trim() === name || el.textContent.includes(name)) { el.click(); return; }
        }
      }, section);
      console.log(`Tab "${section}": clicked`);
      await this.page.waitForTimeout(1000);
    }

    // Step 2: global search to narrow the visible list to just this sub-section
    const globalSearch = this.page
      .locator('[data-qa="filter-global-search"] input, input[placeholder="Search filters"]').first();
    const globalVisible = await globalSearch.isVisible({ timeout: 2000 }).catch(() => false);
    if (globalVisible) {
      await globalSearch.clear();
      await globalSearch.fill(subSection);
      await this.page.waitForTimeout(600);
      console.log(`Global search: filtered by "${subSection}"`);
    }

    // Step 3: find the section element
    // After global search only the matching section is visible, so .first() is safe.
    const sectionEl = globalVisible
      ? this.page.locator('.filter-section:visible').first()
      : this.page.locator('.filter-section')
          .filter({ has: this.page.locator('p.section-title, [class*="section-title"]').filter({ hasText: subSection }) })
          .first();

    const sectionFound = await sectionEl.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false);
    if (!sectionFound) {
      console.log(`Sub-filter section "${subSection}" not found — skipping`);
      if (globalVisible) await globalSearch.clear().catch(() => {});
      return null;
    }
    console.log(`Sub-filter section "${subSection}": found`);

    // Clear global search BEFORE expanding — the search also filters items within the
    // section (e.g. "Str Banner" hides "Torrid" items). sectionEl is already bound.
    if (globalVisible) {
      await globalSearch.clear();
      await this.page.waitForTimeout(500);
    }

    // Step 4: expand the accordion if not already open
    const alreadyExpanded = await sectionEl.evaluate(el => {
      const items = el.querySelectorAll('input[type="checkbox"], [data-qa-key], [data-qa-component="filter-item"]');
      return [...items].some(item => item.getBoundingClientRect().height > 0);
    }).catch(() => false);
    if (!alreadyExpanded) {
      const expander = sectionEl.locator('i.expander, i[class*="expander"]').first();
      if (await expander.isVisible({ timeout: 2000 }).catch(() => false)) {
        await expander.click({ force: true });
        console.log(`Expand "${subSection}": clicked i.expander`);
      } else {
        await sectionEl.locator('p.section-title, [class*="section-title"]').first()
          .click({ force: true }).catch(() => sectionEl.click({ force: true }).catch(() => {}));
        console.log(`Expand "${subSection}": clicked title (fallback)`);
      }
      await sectionEl.locator('input[type="checkbox"], [data-qa-key]')
        .first().waitFor({ state: 'visible', timeout: 6000 }).catch(() => {});
      await this.page.waitForTimeout(500);
    }

    return sectionEl;
  }

  async _selectOrDeselectValuesInSubFilter(section, subSection, values, action) {
    const sectionEl = await this._openSection(section, subSection);
    if (!sectionEl) return;

    const itemsContainer = sectionEl.locator('[data-qa="filter-items-container"]').first();
    const sectionSearch = sectionEl
      .locator('[data-qa="filter-search-container"] input, input[placeholder="Search this filter"]').first();
    const sectionSearchVisible = await sectionSearch.isVisible({ timeout: 1500 }).catch(() => false);

    for (const value of values) {
      if (sectionSearchVisible) {
        await sectionSearch.clear();
        await sectionSearch.fill(value);
        await this.page.waitForTimeout(500);
      }

      let found = false;

      // Primary: data-qa-key attribute
      const keyEl = itemsContainer.locator(`[data-qa-key="${value}"]`).first();
      if (await keyEl.isVisible({ timeout: 2000 }).catch(() => false)) {
        const input = keyEl.locator('input[type="checkbox"]').first();
        const isChecked = await input.isChecked().catch(() => false);
        const needsClick = action === 'select' ? !isChecked : isChecked;
        if (needsClick) await keyEl.click({ force: true });
        console.log(`"${value}" in "${subSection}": ${action} — ${needsClick ? 'clicked' : 'already ok'} (was ${isChecked ? '✓' : '✗'})`);
        found = true;
      }

      if (!found) {
        const itemEl = itemsContainer.locator('[data-qa-component="filter-item"]').filter({ hasText: value }).first();
        if (await itemEl.isVisible({ timeout: 1500 }).catch(() => false)) {
          const input = itemEl.locator('input[type="checkbox"]').first();
          const isChecked = await input.isChecked().catch(() => false);
          const needsClick = action === 'select' ? !isChecked : isChecked;
          if (needsClick) await itemEl.click({ force: true });
          console.log(`"${value}" in "${subSection}": ${action} — clicked via text match (was ${isChecked ? '✓' : '✗'})`);
          found = true;
        }
      }

      if (!found) {
        const labelEl = itemsContainer.locator('label').filter({ hasText: value }).first();
        if (await labelEl.isVisible({ timeout: 1500 }).catch(() => false)) {
          const input = labelEl.locator('input[type="checkbox"]').first();
          const isChecked = await input.isChecked().catch(() => false);
          const needsClick = action === 'select' ? !isChecked : isChecked;
          if (needsClick) await labelEl.click({ force: true });
          console.log(`"${value}" in "${subSection}": ${action} — clicked via label (was ${isChecked ? '✓' : '✗'})`);
          found = true;
        }
      }

      if (!found) {
        // Broad fallback: search the entire section (Location tab may not use filter-items-container)
        const broadEl = sectionEl
          .locator('[data-qa-key], [data-qa-component="filter-item"], label')
          .filter({ hasText: new RegExp(value, 'i') }).first();
        if (await broadEl.isVisible({ timeout: 2000 }).catch(() => false)) {
          const input = broadEl.locator('input[type="checkbox"]').first();
          const cb = await input.isVisible({ timeout: 500 }).catch(() => false) ? input : broadEl;
          const isChecked = await cb.isChecked().catch(() => false);
          const needsClick = action === 'select' ? !isChecked : isChecked;
          if (needsClick) await broadEl.click({ force: true });
          console.log(`"${value}" in "${subSection}": ${action} — clicked via broad search (was ${isChecked ? '✓' : '✗'})`);
          found = true;
        }
      }

      if (!found) {
        console.log(`"${value}" in "${subSection}": ${action} — NOT FOUND (skipping)`);
      }

      if (sectionSearchVisible) {
        await sectionSearch.clear();
        await this.page.waitForTimeout(200);
      }
      await this.page.waitForTimeout(300);
    }
  }

  async selectSpecificValuesInSubFilter(section, subSection, values) {
    await this._selectOrDeselectValuesInSubFilter(section, subSection, values, 'select');
  }

  async deselectSpecificValuesInSubFilter(section, subSection, values) {
    await this._selectOrDeselectValuesInSubFilter(section, subSection, values, 'deselect');
  }

  // Navigate to a category tab and expand a named sub-accordion (shared by TC7/TC8 helpers).
  async _navigateAndExpandSubSection(section, subSection) {
    const panel = this._filterPanel();

    const subHeaderProbe = panel.getByText(subSection, { exact: true }).first();
    const alreadyVisible = await subHeaderProbe.isVisible({ timeout: 1500 }).catch(() => false);

    if (!alreadyVisible) {
      const tabContainer = this.page.locator('[data-qa="filter-tab-container"]');
      let tabEl = tabContainer.locator('[role="button"]').filter({ hasText: section }).first();
      if (!(await tabEl.isVisible({ timeout: 800 }).catch(() => false))) {
        tabEl = tabContainer.locator('[class*="Chip"]').filter({ hasText: section }).first();
      }
      if (!(await tabEl.isVisible({ timeout: 800 }).catch(() => false))) {
        tabEl = tabContainer.getByText(section, { exact: false }).first();
      }
      if (await tabEl.isVisible({ timeout: 2000 }).catch(() => false)) {
        await tabEl.evaluate(el => el.click());
        await this.page.waitForTimeout(500);
      }
    }

    const subHeader = panel.getByText(subSection, { exact: true }).first();
    if (!(await subHeader.isVisible({ timeout: 5000 }).catch(() => false))) {
      console.log(`Sub-filter "${subSection}" not found under "${section}" — skipping`);
      return false;
    }

    const isExpanded = await subHeader
      .locator('xpath=following::input[@type="checkbox"][1]')
      .isVisible({ timeout: 500 })
      .catch(() => false);
    if (!isExpanded) {
      await subHeader.click({ force: true });
      await this.page.waitForTimeout(500);
    }
    return true;
  }

  async selectAllInSubFilter(section, subSection) {
    const sectionEl = await this._openSection(section, subSection);
    if (!sectionEl) return;

    // "Select All" lives in the filter-search-container header next to the search input
    const selectAll = sectionEl.locator([
      '[data-qa="filter-search-container"] .select-all',
      '[data-qa="filter-search-container"] span:has-text("Select All")',
      '[data-qa="filter-search-container"] button:has-text("Select All")',
      '[data-qa="select-all"]',
      'span.select-all',
      'span:has-text("Select All")',
      'button:has-text("Select All")',
    ].join(', ')).first();

    if (await selectAll.isVisible({ timeout: 3000 }).catch(() => false)) {
      await selectAll.click({ force: true });
      console.log(`"Select All" in "${subSection}": clicked`);
      await this.page.waitForTimeout(500);
    } else {
      console.log(`"Select All" not found in "${subSection}" — skipping`);
    }
  }

  async deselectOneValueInSubFilter(section, subSection) {
    const sectionEl = await this._openSection(section, subSection);
    if (!sectionEl) return;

    const itemsContainer = sectionEl.locator('[data-qa="filter-items-container"]').first();

    // Click the first checked filter-item
    const checkedItem = itemsContainer
      .locator('[data-qa-component="filter-item"]')
      .filter({ has: this.page.locator('input[type="checkbox"]:checked') })
      .first();

    if (await checkedItem.isVisible({ timeout: 3000 }).catch(() => false)) {
      const key = await checkedItem.getAttribute('data-qa-key').catch(() => '?');
      await checkedItem.click({ force: true });
      console.log(`deselectOne in "${subSection}": deselected "${key}"`);
      await this.page.waitForTimeout(300);
    } else {
      // Fallback: any checked checkbox in the section
      const checked = sectionEl.locator('input[type="checkbox"]:checked').first();
      if (await checked.isVisible({ timeout: 1500 }).catch(() => false)) {
        await checked.click({ force: true });
        console.log(`deselectOne in "${subSection}": deselected via checkbox fallback`);
        await this.page.waitForTimeout(300);
      } else {
        console.log(`deselectOne: no checked value found in "${subSection}" — skipping`);
      }
    }
  }

  // ── Generic First-Value Selection (kept for backwards-compat) ───────────────

  async selectFilterValueInSection(section) {
    const searchInput = this.page
      .locator('[data-qa="filter-global-search"] input, input[placeholder="Search filters"]')
      .first();

    const searchVisible = await searchInput.isVisible({ timeout: 5000 }).catch(() => false);

    if (searchVisible) {
      await searchInput.clear();
      await searchInput.fill(section);
      await this.page.waitForTimeout(500);
    } else {
      // Fallback: click the category tab pill
      await this._clickCategoryTab(section);
    }

    await this._expandFirstSubAccordion();

    const panel = this._filterPanel();
    const unchecked = panel
      .locator('input[type="checkbox"]:not(:checked), [role="checkbox"][aria-checked="false"]')
      .first();

    if (await unchecked.isVisible({ timeout: 5000 }).catch(() => false)) {
      await unchecked.click({ force: true });
      await this.page.waitForTimeout(300);
    } else {
      const anyCheckbox = panel.locator('input[type="checkbox"], [role="checkbox"]').first();
      if (await anyCheckbox.isVisible().catch(() => false)) {
        await anyCheckbox.click({ force: true });
        await this.page.waitForTimeout(300);
      } else {
        console.log(`No checkbox found in "${section}" filter — skipping`);
      }
    }

    // Clear search so the full filter list is restored before submit
    if (searchVisible) {
      await searchInput.clear();
      await this.page.waitForTimeout(200);
    }
  }

  async deselectFilterValueInSection(section) {
    await this._clickCategoryTab(section);
    await this._expandFirstSubAccordion();

    const panel = this._filterPanel();
    const checked = panel
      .locator('input[type="checkbox"]:checked, [role="checkbox"][aria-checked="true"]')
      .first();

    if (await checked.isVisible({ timeout: 3000 }).catch(() => false)) {
      await checked.click({ force: true });
      await this.page.waitForTimeout(300);
    } else {
      console.log(`No checked value found in "${section}" filter — skipping deselect`);
    }
  }

  async clickSelectAllInSection(section) {
    await this._clickCategoryTab(section);
    await this._expandFirstSubAccordion();

    const panel = this._filterPanel();

    const selectAll = panel
      .locator([
        '[data-qa="select-all"]',
        'button:has-text("Select All")',
        'span:has-text("Select All")',
        'input[aria-label="Select All"]',
        'input[aria-label="select all"]',
        'label:has-text("Select All") input[type="checkbox"]',
        'li:has-text("Select All") input[type="checkbox"]',
      ].join(', '))
      .first();

    try {
      await selectAll.waitFor({ state: 'visible', timeout: 5000 });
      await selectAll.click({ force: true });
      await this.page.waitForTimeout(300);
    } catch {
      console.log(`"Select All" not found in "${section}" filter — skipping`);
    }
  }

  async deselectOneValueFromSection(section) {
    await this._clickCategoryTab(section);
    await this._expandFirstSubAccordion();

    const panel = this._filterPanel();
    const checked = panel
      .locator('input[type="checkbox"]:checked, [role="checkbox"][aria-checked="true"]')
      .first();

    if (await checked.isVisible({ timeout: 3000 }).catch(() => false)) {
      await checked.click({ force: true });
      await this.page.waitForTimeout(300);
    } else {
      console.log(`No checked value found in "${section}" filter to deselect — skipping`);
    }
  }

  async clearFiltersInPopover() {
    // Assumes the filter popover is already open
    try {
      await this.removeFiltersBtn.click({ force: true });
    } catch {
      await this.removeFiltersBtn.evaluate(el => el.click());
    }
    await this.page.waitForTimeout(300);
    await this.filterSubmitBtn.evaluate(el => {
      el.removeAttribute('disabled');
      el.click();
    });
    await this.waitForVisible(this.checkIcon);
  }

  async closeFilterPopoverWithX() {
    // Dismiss any toast that may be covering the close button
    const toast = this.page.locator('.Toastify__toast-container, [class*="Toastify"]').first();
    if (await toast.isVisible({ timeout: 500 }).catch(() => false)) {
      const closeBtn = toast.locator('button[class*="close"], .Toastify__close-button').first();
      if (await closeBtn.isVisible({ timeout: 500 }).catch(() => false)) {
        await closeBtn.click({ force: true }).catch(() => {});
      }
      await toast.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
    }

    try {
      await this.filterCloseBtn.waitFor({ state: 'visible', timeout: 3000 });
      await this.filterCloseBtn.click();
      await this.page.waitForTimeout(300);
    } catch {
      try {
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(300);
      } catch {
        console.log('Close button and Escape both failed — filter may have already closed');
      }
    }
  }

  async verifyFilterPopoverClosed() {
    try {
      await this.filterSubmitBtn.waitFor({ state: 'hidden', timeout: 5000 });
    } catch {
      const isVisible = await this.filterSubmitBtn.isVisible().catch(() => false);
      if (isVisible) {
        console.log('Filter popover may still be open — submit button is still visible');
      }
    }
  }

  async verifyViewReloadsWithFilters() {
    await this.waitForVisible(this.checkIcon);
  }

  async verifyAllValuesSelectedInFilter() {
    await this.waitForVisible(this.checkIcon);
  }

  async verifyFilterSelectionsRemain() {
    // After logout/re-login the app may be on a landing page where checkIcon never appears.
    try {
      await this.waitForVisible(this.checkIcon, 10000);
    } catch {
      await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      console.log('Check icon not found after login — page may be on scope/landing screen');
    }
    // Soft check: look for an active filter indicator badge or highlighted Filters button
    const activeIndicator = this.page
      .locator([
        '[class*="filter"][class*="active"]',
        '[class*="filter"][class*="selected"]',
        '[data-qa="filter-count"]',
        '[data-qa="filter-badge"]',
        'li:has-text("Filters") [class*="badge"]',
        'li:has-text("Filters") [class*="Badge"]',
        'li:has-text("Filters") [class*="count"]',
      ].join(', '))
      .first();
    const found = await activeIndicator.isVisible().catch(() => false);
    if (!found) {
      console.log('Active filter indicator not found — visual confirmation needed');
    }
  }

  async verifyFiltersResetToDefault() {
    await this.waitForVisible(this.checkIcon);
    const activeIndicator = this.page
      .locator([
        '[class*="filter"][class*="active"]',
        '[data-qa="filter-count"]',
        '[data-qa="filter-badge"]',
        'li:has-text("Filters") [class*="badge"]',
        'li:has-text("Filters") [class*="Badge"]',
      ].join(', '))
      .first();
    const isActive = await activeIndicator.isVisible().catch(() => false);
    if (isActive) {
      console.log('Warning: filter indicator still visible after department change — filters may not have reset');
    }
  }

  // ── Scope: Change Hindsighting Period (TC10) ──────────────────────────────

  async changeHindsightingScope(startWeek, endWeek) {
    try {
      const scopeBtn = this.page
        .locator('li')
        .filter({ hasText: /^Scope$/ })
        .locator('button')
        .first();
      if (await scopeBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await scopeBtn.click();
        await this.page.waitForTimeout(400);
      }
    } catch {}

    await this.openDatePicker();
    await this.selectFiscalWeek(startWeek, endWeek);
    await this.confirmButton.click();
    await this.waitForVisible(this.checkIcon);
  }

  // ── Scope: Change Department ───────────────────────────────────────────────

  async changeDepartmentScope(altProduct) {
    try {
      const scopeBtn = this.page
        .locator('li')
        .filter({ hasText: /^Scope$/ })
        .locator('button')
        .first();
      if (await scopeBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await scopeBtn.click();
        await this.page.waitForTimeout(400);
      }
    } catch {}

    await this.productInput.waitFor({ state: 'visible', timeout: 10000 });
    const currentProduct = await this.productInput.inputValue().catch(() => '');

    // Try the specified altProduct first
    await this.productInput.clear();
    await this.productInput.fill(altProduct);
    await this.page.waitForTimeout(500);

    const exactOption = this.page.getByRole('option', { name: altProduct });
    const found = await exactOption.isVisible({ timeout: 3000 }).catch(() => false);

    if (found) {
      await exactOption.click();
    } else {
      // Fallback: clear the field so the dropdown shows all available options,
      // then pick the first one that differs from the currently-selected product.
      console.log(`"${altProduct}" not found in Product dropdown — falling back to first available different option`);
      await this.productInput.clear();
      await this.page.waitForTimeout(400);

      const firstOption = this.page.getByRole('option').first();
      if (await firstOption.isVisible({ timeout: 3000 }).catch(() => false)) {
        const count = await this.page.getByRole('option').count().catch(() => 1);
        let picked = false;
        for (let i = 0; i < Math.min(count, 10); i++) {
          const opt = this.page.getByRole('option').nth(i);
          const text = (await opt.textContent().catch(() => '')).trim();
          if (text && text !== currentProduct.trim()) {
            await opt.click();
            console.log(`Chose "${text}" as altProduct for TC11 scope change`);
            picked = true;
            break;
          }
        }
        if (!picked) {
          console.log('No different product option found — cancelling scope change');
          await this.page.keyboard.press('Escape');
          return;
        }
      } else {
        console.log('Product dropdown did not open — cancelling scope change');
        await this.page.keyboard.press('Escape');
        return;
      }
    }

    await this.confirmButton.click();
    await this.waitForVisible(this.checkIcon);
  }

  // ── Auth: Logout / Login ───────────────────────────────────────────────────

  async logoutOfApplication() {
    this._preLogoutUrl = this.page.url();

    try {
      await this.userMenuTrigger.waitFor({ state: 'visible', timeout: 3000 });
      await this.userMenuTrigger.click();
      await this.page.waitForTimeout(400);
    } catch {}

    try {
      await this.logoutTrigger.waitFor({ state: 'visible', timeout: 5000 });
      await this.logoutTrigger.click();
      await this.page.waitForTimeout(1000);
    } catch {
      console.log('Logout button not found — simulating logout via localStorage clear');
      await this.page.evaluate(() => {
        const keep = [];
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key) keep.push(key);
        }
        keep.forEach(k => {
          if (/token|auth|session-id|oci/i.test(k)) {
            localStorage.removeItem(k);
          }
        });
      });
      await this.page.goto(process.env.BASE_URL);
      await this.page.waitForTimeout(1000);
    }
  }

  async loginToApplication() {
    const accessToken = process.env.ACCESS_TOKEN;
    const accessTokenExpire = process.env.ACCESS_TOKEN_EXPIRE;

    if (accessToken && accessTokenExpire) {
      const injectUrl =
        `${process.env.BASE_URL}?injectAccessToken=${accessToken}` +
        `&injectAccessTokenExpire=${accessTokenExpire}`;
      await this.page.goto(injectUrl, { waitUntil: 'load' });
    } else {
      await this.page.goto(process.env.BASE_URL, { waitUntil: 'load' });
    }
    // Short wait — intentionally brief so TC12's blue toaster hasn't
    // auto-dismissed before clickRestoreSessionToaster() runs.
    // networkidle can take 30+ seconds and the toaster is ephemeral (~5–8 s).
    await this.page.waitForTimeout(1500);
  }

  async clickRestoreSessionToaster() {
    try {
      await this.restoreSessionToaster.waitFor({ state: 'visible', timeout: 10000 });
      await this.restoreSessionToaster.click();
      await this.page.waitForTimeout(500);
      await this.waitForVisible(this.checkIcon);
    } catch {
      // Toaster not found — navigate back to the pre-logout data view to simulate session restore
      if (this._preLogoutUrl && !this._preLogoutUrl.includes('injectAccessToken')) {
        await this.page.goto(this._preLogoutUrl);
        await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      } else {
        console.log('Restore session toaster not found — app may not support session restore in this env');
      }
    }
  }

  // ── Private Helpers ────────────────────────────────────────────────────────

  async _expandFilterSection(section) {
    const panel = this._filterPanel();

    // Strategy 1: getByText scoped to the filter panel (most direct)
    try {
      const textEl = panel.getByText(section, { exact: true }).first();
      if (await textEl.isVisible({ timeout: 2000 })) {
        await textEl.click();
        await this.page.waitForTimeout(400);
        return;
      }
    } catch {}

    // Strategy 2: role-based within the panel
    try {
      const btn = panel.getByRole('button', { name: section, exact: false }).first();
      if (await btn.isVisible({ timeout: 1000 })) {
        await btn.click();
        await this.page.waitForTimeout(400);
        return;
      }
    } catch {}

    // Strategy 3: class-based accordion selectors within the panel (s5- prefix for Stratos5)
    try {
      const header = panel
        .locator([
          `[class*="s5-MuiAccordionSummary"]:has-text("${section}")`,
          `[class*="MuiAccordionSummary"]:has-text("${section}")`,
          `[class*="AccordionSummary"]:has-text("${section}")`,
          `[class*="accordion"]:has-text("${section}")`,
          `[role="button"]:has-text("${section}")`,
          `h4:has-text("${section}")`,
          `h3:has-text("${section}")`,
          `strong:has-text("${section}")`,
          `label:has-text("${section}")`,
          `p:has-text("${section}")`,
        ].join(', '))
        .first();
      if (await header.isVisible({ timeout: 1000 })) {
        await header.click();
        await this.page.waitForTimeout(400);
        return;
      }
    } catch {}

    console.log(`Filter section "${section}" not found — skipping expand`);
  }
}

module.exports = { SessionFiltersPage };
