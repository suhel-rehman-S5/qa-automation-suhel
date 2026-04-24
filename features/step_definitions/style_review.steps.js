const { When, Then } = require('@cucumber/cucumber');
const { StyleReviewPage } = require('../../pages/StyleReviewPage');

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

Then('the data threshold warning should be {string}', async function (expected) {
  const page = getStyleReviewPage(this);
  if (expected === 'visible') {
    await page.verifyThresholdWarningVisible();
  } else {
    await page.verifyThresholdWarningNotVisible();
  }
});
