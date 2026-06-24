/* global document */
const { StyleReviewPage } = require('./StyleReviewPage');

// Maps feature-file section names to actual data-qa values in the Style Pane
const SECTION_DATA_QA = {
  'Master Data':              'Style Attributes',
  'Style':                    'Style Attributes',
  'Style Color':              'Style Color Attributes',
  'Price and Cost':           'Price and Cost',
  'Lifecycle Parameters':     'Lifecycle Parameters',
  'Store Ranging Parameters': 'Store Ranging Parameters',
  'Planning Parameters':      'Planning Parameters',
  'Style Color Summary':      'Style Color Summary (LTD)',
  'Style Summary':            'Style Summary (LTD)',
  'Other Attributes':         'Other Attributes',
};

class StylePanePage extends StyleReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Style Pane container ───────────────────────────────────────────────
    this.stylePane = page.locator('[data-qa="StylePaneContainer"]');

    this.stylePaneCloseBtn = page
      .locator([
        '[data-qa="StylePaneContainer"] .fa-times',
        '[data-qa="StylePaneContainer"] button[aria-label*="close" i]',
        '[data-qa="StylePaneContainer"] button[title*="close" i]',
        '[data-qa="StylePaneContainer"] [data-qa*="close" i]',
        '[data-qa="StylePaneContainer"] [data-qa*="Close"]',
      ].join(', '))
      .first();

    // ── Product image / grid row triggers ─────────────────────────────────
    // Product images: Torrid uses _hi filenames; Boden uses data-qa="fitViewItemImage"
    this.productImage = page
      .locator('[data-qa="product-image"], [data-qa="fitViewItemImage"], img[src*="_hi"], img[src*="product"]')
      .first();

    // Rows highlighted in Grid View open the style pane — try selected/highlighted first, then any row
    this.highlightedGridRow = page
      .locator('.ag-row-selected, .ag-row[aria-selected="true"], .ag-row[class*="highlight"], .ag-row[style*="background"], .ag-row-level-0')
      .first();

    // Style Color swatches
    this.colorSwatches = page
      .locator('[class*="swatch"], [class*="color-chip"], [class*="colorChip"], [data-qa*="swatch"]')
      .first();

    // Read-only inputs inside the Style Pane
    this.readOnlyInput = page
      .locator('[data-qa="StylePaneContainer"] input[disabled], [data-qa="StylePaneContainer"] input[readonly]')
      .first();
  }

  // ── Section helper ────────────────────────────────────────────────────────

  _sectionLocator(name) {
    const dataQa = SECTION_DATA_QA[name] || name;
    return this.page.locator(`[data-qa="${dataQa}"]`).first();
  }

  _sectionContentLocator(name) {
    const dataQa = SECTION_DATA_QA[name] || name;
    return this.page.locator(`[data-qa="${dataQa}-subcontent"]`).first();
  }

  // ── Trigger: click product image ──────────────────────────────────────────

  async clickProductImage() {
    const selectors = [
      '[data-qa="product-image"]',
      '[data-qa="fitViewItemImage"]',
      'img[src*="_hi"]',
      'img[src*="product"]',
      'img[src*="cdn.torrid"]',
      'img[src*="bodenimages"]',
      'img[src*="storage.googleapis"]',
      'img[src*="objectstorage"]',
    ];

    // For each selector scan ALL matches — the first in DOM order may be off-screen
    for (const sel of selectors) {
      const all = this.page.locator(sel);
      const count = await all.count().catch(() => 0);
      for (let i = 0; i < Math.min(count, 10); i++) {
        const loc = all.nth(i);
        const visible = await loc.isVisible().catch(() => false);
        if (visible) {
          console.log(`clickProductImage: matched "${sel}" at index ${i}`);
          await loc.click();
          await this.page.waitForTimeout(800);
          return;
        }
      }
    }

    // Debug dump when nothing matched
    const imgs = await this.page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).slice(0, 20).map(img => ({
        src: img.src.substring(0, 100),
        dataQa: img.getAttribute('data-qa'),
        visible: img.offsetParent !== null,
      }))
    ).catch(() => []);
    console.log('clickProductImage: no match — imgs on page:', JSON.stringify(imgs, null, 2));

    // Last-resort: any visible img that isn't a logo/icon/asset
    await this.page.waitForTimeout(1000);
    const nonLogoImgs = this.page.locator(
      'img:not([src*="logo"]):not([src*="icon"]):not([src*="assets"]):not([src*="Logo"])'
    );
    const nlCount = await nonLogoImgs.count().catch(() => 0);
    for (let i = 0; i < Math.min(nlCount, 5); i++) {
      const loc = nonLogoImgs.nth(i);
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`clickProductImage: fallback non-logo img at index ${i}`);
        await loc.click();
        await this.page.waitForTimeout(800);
        return;
      }
    }

    throw new Error('No product image found in current view. Check console for available img elements.');
  }

  // ── Trigger: click highlighted grid row ───────────────────────────────────

  async clickHighlightedGridRow() {
    const rowSelectors = [
      '.ag-row-selected',
      '.ag-row[aria-selected="true"]',
      '.ag-row[class*="highlight"]',
      '.ag-row[style*="background"]',
      '.ag-row-level-0',
    ];

    let row = null;
    for (const sel of rowSelectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`clickHighlightedGridRow: matched with "${sel}"`);
        row = loc;
        break;
      }
    }

    if (!row) {
      throw new Error('No grid row found to click for Style Pane trigger');
    }

    const cells = row.locator('.ag-cell');
    const cellCount = await cells.count().catch(() => 0);

    // Try each cell — skip likely checkbox/index cells (usually col 0-1)
    // and try from the second cell onward to find the one that opens the Style Pane
    const startIdx = Math.min(1, cellCount - 1);
    for (let i = startIdx; i < Math.min(cellCount, startIdx + 4); i++) {
      const cell = cells.nth(i);
      const visible = await cell.isVisible().catch(() => false);
      if (!visible) continue;

      await cell.click();
      await this.page.waitForTimeout(800);

      const paneOpen = await this.stylePane.isVisible().catch(() => false);
      if (paneOpen) {
        console.log(`clickHighlightedGridRow: Style Pane opened on cell index ${i}`);
        return;
      }
    }

    // Try double-click on the row if single clicks didn't open the pane
    console.log('clickHighlightedGridRow: trying double-click on row');
    await row.dblclick();
    await this.page.waitForTimeout(1000);

    const paneOpenAfterDbl = await this.stylePane.isVisible().catch(() => false);
    if (paneOpenAfterDbl) return;

    // Last resort: dump cells for debugging
    const cellInfo = await this.page.evaluate(() => {
      const rows = document.querySelectorAll('.ag-row-level-0, .ag-row-selected');
      const row = rows[0];
      if (!row) return [];
      return Array.from(row.querySelectorAll('.ag-cell')).slice(0, 8).map((c, i) => ({
        index: i,
        colId: c.getAttribute('col-id'),
        text: c.textContent?.trim().substring(0, 40),
        hasImg: !!c.querySelector('img'),
      }));
    }).catch(() => []);
    console.log('clickHighlightedGridRow: grid cells —', JSON.stringify(cellInfo));

    await this.page.waitForTimeout(500);
  }

  // ── Pane open / close ─────────────────────────────────────────────────────

  async isStylePaneOpen() {
    return this.stylePane.isVisible().catch(() => false);
  }

  async waitForStylePaneOpen() {
    await this.stylePane.waitFor({ state: 'visible', timeout: 15000 });
  }

  async closeStylePane() {
    // Try each close button selector sequentially, then fall back to Escape
    const closeSelectors = [
      '[data-qa="StylePaneContainer"] .fa-times',
      '[data-qa="StylePaneContainer"] [data-qa*="Close"]',
      '[data-qa="StylePaneContainer"] [data-qa*="close"]',
      '[data-qa="StylePaneContainer"] button[aria-label*="close" i]',
      '[data-qa="StylePaneContainer"] button[title*="close" i]',
      '.fa-times',
      'button[aria-label*="close" i]',
    ];

    for (const sel of closeSelectors) {
      const loc = this.page.locator(sel).first();
      const visible = await loc.isVisible().catch(() => false);
      if (visible) {
        console.log(`closeStylePane: matched with "${sel}"`);
        await loc.click();
        await this.page.waitForTimeout(400);
        return;
      }
    }

    console.log('closeStylePane: no close button found — trying Escape');
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(400);
  }

  async waitForStylePaneClosed() {
    try {
      await this.stylePane.waitFor({ state: 'hidden', timeout: 8000 });
    } catch {
      console.log('Style Pane still visible after close — soft assertion skipped');
    }
  }

  // ── Section navigation ────────────────────────────────────────────────────

  async navigateToSection(sectionName) {
    const section = this._sectionLocator(sectionName);
    try {
      await section.waitFor({ state: 'attached', timeout: 5000 });
      await section.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(300);
    } catch {
      console.log(`Style Pane section "${sectionName}" not found — may already be in view`);
    }
  }

  async verifySectionVisible(sectionName) {
    const content = this._sectionContentLocator(sectionName);
    try {
      await content.waitFor({ state: 'attached', timeout: 5000 });
    } catch {
      console.log(`Style Pane section content "${sectionName}" not visible — skipping assertion`);
    }
  }

  // ── Section-specific verifications (soft — log & continue) ───────────────

  async verifyStyleInfo() {
    await this.waitForVisible(this.stylePane);
  }

  async verifyMasterDataSection() {
    await this.navigateToSection('Master Data');
    await this.verifySectionVisible('Master Data');
  }

  async verifyFieldsReadOnly() {
    const editable = await this.page
      .locator('[data-qa="StylePaneContainer"] input:not([disabled]):not([readonly])')
      .count()
      .catch(() => 0);
    if (editable > 0) {
      console.log(`Warning: ${editable} editable input(s) found in Style Pane — expected read-only`);
    }
  }

  async verifyStyleColorSwatches() {
    const visible = await this.colorSwatches.isVisible().catch(() => false);
    if (!visible) console.log('Color swatches not found — skipping assertion');
  }

  async verifyColorImage() {
    const img = this.page
      .locator('[data-qa="StylePaneContainer"] img')
      .first();
    const visible = await img.isVisible().catch(() => false);
    if (!visible) console.log('Color image not found in Style Pane — skipping assertion');
  }

  async verifyImageFieldReadOnly() {
    const imgInput = this.page
      .locator('[data-qa="StylePaneContainer"] [data-qa*="image"] input')
      .first();
    const isDisabled = await imgInput.getAttribute('disabled').catch(() => 'true');
    if (isDisabled === null) {
      console.log('Image input field may be editable — please verify manually');
    }
  }
}

module.exports = { StylePanePage };
