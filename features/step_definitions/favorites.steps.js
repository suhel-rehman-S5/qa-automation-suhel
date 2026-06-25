const { When, Then } = require('@cucumber/cucumber');
const { FavoritesPage } = require('../../pages/FavoritesPage');

function getPage(world) {
  if (!world.favoritesPage) {
    world.favoritesPage = new FavoritesPage(world.page);
  }
  return world.favoritesPage;
}

// ── Sort By ───────────────────────────────────────────────────────────────────

When('I change the Collection View Sort By to {string}', async function (value) {
  await getPage(this).changeSortBy(value);
});

// ── Pre-test Cleanup ──────────────────────────────────────────────────────────

When('I delete all existing favorites', async function () {
  await getPage(this).deleteAllFavorites();
});

// ── Favorites Menu ────────────────────────────────────────────────────────────

When('I open the Favorites menu', async function () {
  await getPage(this).openFavoritesMenu();
});

When('I close the Favorites menu', async function () {
  await getPage(this).closeFavoritesMenu();
});

When('I select {string} from the Favorites menu', async function (option) {
  await getPage(this).selectFavoritesMenuOption(option);
});

// ── Save New Favorite ─────────────────────────────────────────────────────────

When('I enter the Favorite name {string}', async function (name) {
  await getPage(this).enterFavoriteName(name);
});

When('I save the Favorite', async function () {
  await getPage(this).confirmSaveFavorite();
});

Then('the Save Favorite dialog should appear', async function () {
  await getPage(this).verifySaveDialogAppeared();
});

Then('the Favorite is saved successfully', async function () {
  await getPage(this).verifyFavoriteSaved();
});

// ── Verify Favorites ──────────────────────────────────────────────────────────

Then('{string} is listed in the Favorites menu', async function (name) {
  await getPage(this).verifyFavoriteListedInMenu(name);
});

Then('the {string} Favorite is still selected', async function (name) {
  await getPage(this).verifyFavoriteStillSelected(name);
});

// ── Default View ──────────────────────────────────────────────────────────────

When('I select Default View from the Favorites menu', async function () {
  await getPage(this).selectDefaultView();
});

Then('the view returns to the default configuration', async function () {
  await getPage(this).verifyViewReturnedToDefault();
});

// ── Delete Favorite ───────────────────────────────────────────────────────────

When('I delete the Favorite named {string}', async function (name) {
  await getPage(this).deleteFavoriteNamed(name);
});

Then('a confirmation dialog should appear', async function () {
  await getPage(this).verifyDeleteConfirmationAppeared();
});

When('I confirm the Favorite deletion', async function () {
  await getPage(this).confirmDeletion();
});

Then('{string} is not listed in the Favorites menu', async function (name) {
  await getPage(this).verifyFavoriteNotInMenu(name);
});

// ── Flow Status (1.10.2) ──────────────────────────────────────────────────────

When('I select the Flow Status {string}', async function (flowStatus) {
  await getPage(this).selectFlowStatus(flowStatus);
});

When('I deselect the Flow Status {string}', async function (flowStatus) {
  await getPage(this).deselectFlowStatus(flowStatus);
});

// ── Negative Assertions (1.10.2) ──────────────────────────────────────────────

Then('the Session Filter should not be restored by the Favorite', async function () {
  await getPage(this).verifyFilterNotRestoredByFavorite();
});

Then('the Flow Status {string} should not be restored by the Favorite', async function (flowStatus) {
  await getPage(this).verifyFlowStatusNotRestoredByFavorite(flowStatus);
});

// ── Five-Favorite Limit (1.10.3) ──────────────────────────────────────────────

When('I save a new Favorite named {string}', async function (name) {
  await getPage(this).saveNewFavoriteNamed(name);
});

Then('five Favorites are saved and available for selection', async function () {
  await getPage(this).verifyFiveFavoritesSaved();
});

Then('"Save new Favorite" is not available in the Favorites menu', async function () {
  await getPage(this).verifySaveNewFavoriteNotAvailable();
});

Then('"Save new Favorite" is available again in the Favorites menu', async function () {
  await getPage(this).verifySaveNewFavoriteAvailableAgain();
});
