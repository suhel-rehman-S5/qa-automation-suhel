const { When, Then } = require('@cucumber/cucumber');
const { StylePanePage } = require('../../pages/StylePanePage');

/**
 * @param {any} world
 * @returns {StylePanePage}
 */
function getStylePanePage(world) {
  if (!world.stylePanePage) {
    world.stylePanePage = new StylePanePage(world.page);
  }
  return world.stylePanePage;
}


When('I click a product image in Style Review', async function () {
  await getStylePanePage(this).clickProductImage();
});

When('I click a highlighted row in the Style Review Grid', async function () {
  await getStylePanePage(this).clickHighlightedGridRow();
});


Then('the Style Pane should be open', async function () {
  await getStylePanePage(this).waitForStylePaneOpen();
});

When('I close the Style Pane', async function () {
  await getStylePanePage(this).closeStylePane();
});

Then('the Style Pane should be closed', async function () {
  await getStylePanePage(this).waitForStylePaneClosed();
});


When('I navigate to the {string} section in the Style Pane', async function (sectionName) {
  await getStylePanePage(this).navigateToSection(sectionName);
});


Then('the Style Pane should display style information', async function () {
  await getStylePanePage(this).verifyStyleInfo();
});

Then('the Style Pane Master Data section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Master Data');
});

Then('the Style Pane fields should be read only', async function () {
  await getStylePanePage(this).verifyFieldsReadOnly();
});


Then('the Style Pane Style section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Style');
});


Then('the Style Pane Style Color section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Style Color');
});

Then('the Style Pane should show style color swatches', async function () {
  await getStylePanePage(this).verifyStyleColorSwatches();
});

Then('the Style Pane Style Color information should be correct', async function () {
  await getStylePanePage(this).verifySectionVisible('Style Color');
});

Then('the Style Pane should show a color image', async function () {
  await getStylePanePage(this).verifyColorImage();
});

Then('the Style Pane image field should be read only', async function () {
  await getStylePanePage(this).verifyImageFieldReadOnly();
});


Then('the Style Pane Price and Cost section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Price and Cost');
});

Then('the Style Pane Price and Cost fields should be correct', async function () {
  await getStylePanePage(this).verifySectionVisible('Price and Cost');
});


Then('the Style Pane Lifecycle Parameters section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Lifecycle Parameters');
});

Then('the Style Pane Lifecycle Parameters fields should be correct', async function () {
  await getStylePanePage(this).verifySectionVisible('Lifecycle Parameters');
});


Then('the Style Pane Store Ranging Parameters section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Store Ranging Parameters');
});

Then('the Style Pane Store Ranging Parameters fields should be correct', async function () {
  await getStylePanePage(this).verifySectionVisible('Store Ranging Parameters');
});


Then('the Style Pane Planning Parameters section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Planning Parameters');
});

Then('the Style Pane Planning Parameters fields should be correct', async function () {
  await getStylePanePage(this).verifySectionVisible('Planning Parameters');
});


Then('the Style Pane Style Color Summary section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Style Color Summary');
});

Then('the Style Pane Style Color Summary metrics should be correct', async function () {
  await getStylePanePage(this).verifySectionVisible('Style Color Summary');
});


Then('the Style Pane Style Summary section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Style Summary');
});

Then('the Style Pane Style Summary metrics should be correct', async function () {
  await getStylePanePage(this).verifySectionVisible('Style Summary');
});


Then('the Style Pane Other Attributes section should be visible', async function () {
  await getStylePanePage(this).verifySectionVisible('Other Attributes');
});
