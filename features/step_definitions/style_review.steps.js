const { When, Then, And } = require('@cucumber/cucumber');
const { StyleReviewPage } = require('../../pages/StyleReviewPage');

/**
 * @param {any} world
 * @returns {StyleReviewPage}
 */
function getStyleReviewPage(world) {
  if (!world.styleReviewPage) {
    world.styleReviewPage = new StyleReviewPage(world.page);
  }
  return world.styleReviewPage;
}

When('I navigate to Style Review', async function () {
  const page = getStyleReviewPage(this);
  await page.navigateToStyleReview();
});

When('I navigate to Collection View', async function () {
  const page = getStyleReviewPage(this);
  await page.navigateToCollectionView();
});

When('I navigate to {string} in Style Review', async function (viewName) {
  const page = getStyleReviewPage(this);
  await page.navigateToView(viewName);
});

When('I select {string} from the Group By dropdown', async function (value) {
  const page = getStyleReviewPage(this);
  await page.selectGroupByValue(value);
});

When('I click the {string} Flow Status Toggle', async function (name) {
  const page = getStyleReviewPage(this);
  await page.clickFlowStatusToggle(name);
});

Then('the data should refresh with a spinner and check icon', async function () {
  const page = getStyleReviewPage(this);
  await page.verifyDataRefresh();
});

Then('the data threshold warning should be {string}', async function (expected) {
  const page = getStyleReviewPage(this);
  if (expected === 'visible') {
    await page.verifyThresholdWarningVisible();
  } else {
    await page.verifyThresholdWarningNotVisible();
  }
});
