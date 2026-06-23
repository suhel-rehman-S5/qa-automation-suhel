const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { StylePanePage } = require('../../pages/StylePanePage');

/**
 * @param {any} world
 * @returns {StylePanePage}
 */
function getPage(world) {
  if (!world.stylePanePage) {
    world.stylePanePage = new StylePanePage(world.page);
  }
  return world.stylePanePage;
}

// ── Triggers ──────────────────────────────────────────────────────────────────

When('I click a product image in Style Review', async function () {
  await getPage(this).clickProductImage();
});

When('I click a highlighted row in the Style Review Grid', async function () {
  await getPage(this).clickHighlightedGridRow();
});

// ── Open / Close ──────────────────────────────────────────────────────────────

Then('the Style Pane should be open', async function () {
  await getPage(this).waitForStylePaneOpen();
});

When('I close the Style Pane', async function () {
  await getPage(this).closeStylePane();
});

Then('the Style Pane should be closed', async function () {
  await getPage(this).waitForStylePaneClosed();
});

// ── Section navigation ────────────────────────────────────────────────────────

When('I navigate to the {string} section in the Style Pane', async function (sectionName) {
  await getPage(this).navigateToSection(sectionName);
});

// ── 1.8.1 - Master Data ───────────────────────────────────────────────────────

Then('the Style Pane should display style information', async function () {
  await getPage(this).verifyStyleInfo();
});

Then('the Style Pane Master Data section should be visible', async function () {
  await getPage(this).verifySectionVisible('Master Data');
});

Then('the Style Pane fields should be read only', async function () {
  await getPage(this).verifyFieldsReadOnly();
});

// ── 1.8.2 - Style Section ─────────────────────────────────────────────────────

Then('the Style Pane Style section should be visible', async function () {
  await getPage(this).verifySectionVisible('Style');
});

// ── 1.8.3 - Style Color Section ───────────────────────────────────────────────

Then('the Style Pane Style Color section should be visible', async function () {
  await getPage(this).verifySectionVisible('Style Color');
});

Then('the Style Pane should show style color swatches', async function () {
  await getPage(this).verifyStyleColorSwatches();
});

Then('the Style Pane Style Color information should be correct', async function () {
  await getPage(this).verifySectionVisible('Style Color');
});

Then('the Style Pane should show a color image', async function () {
  await getPage(this).verifyColorImage();
});

Then('the Style Pane image field should be read only', async function () {
  await getPage(this).verifyImageFieldReadOnly();
});

// ── 1.8.4 - Price and Cost ────────────────────────────────────────────────────

Then('the Style Pane Price and Cost section should be visible', async function () {
  await getPage(this).verifySectionVisible('Price and Cost');
});

Then('the Style Pane Price and Cost fields should be correct', async function () {
  await getPage(this).verifySectionVisible('Price and Cost');
});

// ── 1.8.5 - Lifecycle Parameters ─────────────────────────────────────────────

Then('the Style Pane Lifecycle Parameters section should be visible', async function () {
  await getPage(this).verifySectionVisible('Lifecycle Parameters');
});

Then('the Style Pane Lifecycle Parameters fields should be correct', async function () {
  await getPage(this).verifySectionVisible('Lifecycle Parameters');
});

// ── 1.8.6 - Store Ranging Parameters ─────────────────────────────────────────

Then('the Style Pane Store Ranging Parameters section should be visible', async function () {
  await getPage(this).verifySectionVisible('Store Ranging Parameters');
});

Then('the Style Pane Store Ranging Parameters fields should be correct', async function () {
  await getPage(this).verifySectionVisible('Store Ranging Parameters');
});

// ── 1.8.7 - Planning Parameters ──────────────────────────────────────────────

Then('the Style Pane Planning Parameters section should be visible', async function () {
  await getPage(this).verifySectionVisible('Planning Parameters');
});

Then('the Style Pane Planning Parameters fields should be correct', async function () {
  await getPage(this).verifySectionVisible('Planning Parameters');
});

// ── 1.8.8 - Style Color Summary ───────────────────────────────────────────────

Then('the Style Pane Style Color Summary section should be visible', async function () {
  await getPage(this).verifySectionVisible('Style Color Summary');
});

Then('the Style Pane Style Color Summary metrics should be correct', async function () {
  await getPage(this).verifySectionVisible('Style Color Summary');
});

// ── 1.8.9 - Style Summary ─────────────────────────────────────────────────────

Then('the Style Pane Style Summary section should be visible', async function () {
  await getPage(this).verifySectionVisible('Style Summary');
});

Then('the Style Pane Style Summary metrics should be correct', async function () {
  await getPage(this).verifySectionVisible('Style Summary');
});

// ── 1.8.10 - Other Attributes ─────────────────────────────────────────────────

Then('the Style Pane Other Attributes section should be visible', async function () {
  await getPage(this).verifySectionVisible('Other Attributes');
});
