const { When, Then } = require('@cucumber/cucumber');
const { TDMacroTrendsPage } = require('../../pages/TDMacroTrendsPage');

/**
 * @param {any} world
 * @returns {TDMacroTrendsPage}
 */
function getPage(world) {
  if (!world.tdMacroTrendsPage) {
    world.tdMacroTrendsPage = new TDMacroTrendsPage(world.page);
  }
  return world.tdMacroTrendsPage;
}

// ── Navigation ────────────────────────────────────────────────────────────────

When('I navigate to TD Macro Trends', async function () {
  await getPage(this).navigateToTDMacroTrends();
});

When('I navigate to {string} in TD Macro Trends', async function (viewName) {
  if (viewName === 'Summary View') {
    await getPage(this).navigateToSummaryView();
  } else if (viewName === 'Geo Trends') {
    await getPage(this).navigateToGeoTrendsView();
  } else {
    await getPage(this).navigateViaFastNav(viewName);
  }
});

When('I navigate to {string} via the TD Macro Trends Fast Nav', async function (viewName) {
  await getPage(this).navigateViaFastNav(viewName);
});

// ── Assertions: View Load ─────────────────────────────────────────────────────

Then('the TD Macro Trends Summary View displays data accurately', async function () {
  await getPage(this).verifySummaryViewLoaded();
});

Then('the Geo Trends view loads successfully', async function () {
  await getPage(this).verifyGeoTrendsLoaded();
});

// ── TC1 – Metrics accuracy ────────────────────────────────────────────────────

Then('the Summary View metrics are accurate for the selected scope', async function () {
  await getPage(this).verifyMetricsAccurate();
});

// ── TC2 – Last 12 months ──────────────────────────────────────────────────────

Then('the Summary View displays data for the last 12 months', async function () {
  await getPage(this).verifyLast12MonthsData();
});

// ── TC3 – Timeframe toggles ───────────────────────────────────────────────────

When('I click the {string} timeframe toggle in Summary View', async function (toggleName) {
  await getPage(this).clickTimeframeToggle(toggleName);
});

Then('the Summary View updates for the {string} timeframe', async function (toggleName) {
  await getPage(this).verifyTimeframeUpdated(toggleName);
});

// ── TC4 – Filter insensitive ──────────────────────────────────────────────────

Then('the Summary View is not updated by the Session Filters', async function () {
  await getPage(this).verifyViewNotUpdatedByFilters();
});

// ── TC5 – Graph legend toggle ─────────────────────────────────────────────────

When('I toggle the first metric in the Summary View graph legend', async function () {
  await getPage(this).toggleFirstGraphLegendMetric();
});

Then('the metric is hidden from the Summary View graph', async function () {
  await getPage(this).verifyLegendMetricHidden();
});

Then('the metric is visible in the Summary View graph', async function () {
  await getPage(this).verifyLegendMetricVisible();
});

// ── TC6 – Choice Productivity Donut colors ────────────────────────────────────

Then('the Choice Productivity donuts display the correct color scheme', async function () {
  await getPage(this).verifyDonutColorScheme();
});

// ── TC7 – New, Flow, Living on Floor metrics ──────────────────────────────────

Then('the New Flow and Living on Floor metrics are displayed correctly', async function () {
  await getPage(this).verifyNewFlowLivingMetrics();
});

// ── TC10 / TC11 – Map zoom (shared by Summary View and Geo Trends) ───────────

When('I zoom in on the Global Region Volume and Trend map', async function () {
  await getPage(this).zoomInOnMap();
});

When('I zoom out on the Global Region Volume and Trend map', async function () {
  await getPage(this).zoomOutOnMap();
});

Then('the map zoom is applied successfully', async function () {
  await getPage(this).verifyMapZoomApplied();
});

Then('the map reverts to the original zoom level', async function () {
  await getPage(this).verifyMapZoomReverted();
});

// ── 1.10.2 Geo Trends ────────────────────────────────────────────────────────

Then('the Geo Trends metrics are accurate for the selected scope', async function () {
  await getPage(this).verifyGeoTrendsMetrics();
});

Then('the Geo Trends displays data for the last 12 months', async function () {
  await getPage(this).verifyGeoTrendsLast12Months();
});

When('I click the {string} timeframe toggle in Geo Trends', async function (toggleName) {
  await getPage(this).clickTimeframeToggle(toggleName);
});

Then('the Geo Trends updates for the {string} timeframe', async function (toggleName) {
  await getPage(this).verifyTimeframeUpdated(toggleName);
});

Then('the Geo Trends view is not updated by the Session Filters', async function () {
  await getPage(this).verifyGeoTrendsNotUpdatedByFilters();
});

When('I click a colored circle on the Global Region Volume and Trend map', async function () {
  await getPage(this).clickMapBubble();
});

Then('the line graphs are displayed on the right side of the Geo Trends view', async function () {
  await getPage(this).verifyLineGraphsDisplayed();
});

When('I toggle the first metric in the Geo Trends map legend', async function () {
  await getPage(this).toggleGeoTrendsMapLegend();
});

Then('the metric is hidden from the Geo Trends map', async function () {
  await getPage(this).verifyGeoTrendsMetricHidden();
});

Then('the metric is visible in the Geo Trends map', async function () {
  await getPage(this).verifyGeoTrendsMetricVisible();
});

Then('the New Flow and Living on Floor metrics are displayed in Geo Trends', async function () {
  await getPage(this).verifyNewFlowLivingInGeoTrends();
});

When('I select a different Geo Level from the Geo Trends dropdown', async function () {
  await getPage(this).selectGeoLevel();
});

Then('the Geo Trends view is updated with the new Geo Level', async function () {
  await getPage(this).verifyGeoLevelUpdated();
});

Then('the line graphs are not shown until a map circle is selected', async function () {
  await getPage(this).verifyLineGraphsNotVisible();
});

// ── 1.10.3 Macro Mix ─────────────────────────────────────────────────────────

Then('the Macro Mix view loads successfully', async function () {
  await getPage(this).verifyMacroMixLoaded();
});

Then('the Macro Mix metrics are accurate for the selected scope', async function () {
  await getPage(this).verifyMacroMixMetrics();
});

Then('the Macro Mix displays data for the last 12 months', async function () {
  await getPage(this).verifyMacroMixLast12Months();
});

When('I click the {string} timeframe toggle in Macro Mix', async function (toggleName) {
  await getPage(this).clickTimeframeToggle(toggleName);
});

Then('the Macro Mix updates for the {string} timeframe', async function (toggleName) {
  await getPage(this).verifyTimeframeUpdated(toggleName);
});

Then('the Macro Mix is not updated by the Session Filters', async function () {
  await getPage(this).verifyMacroMixNotUpdatedByFilters();
});

When('I hover over a section of the Macro Mix heatmap', async function () {
  await getPage(this).hoverMacroMixHeatmap();
});

Then('the heatmap cell tooltip is displayed with the value', async function () {
  await getPage(this).verifyMacroMixCellTooltip();
});

When('I click a section of the Macro Mix heatmap', async function () {
  await getPage(this).clickMacroMixHeatmap();
});

Then('the line graphs are displayed on the right side of the Macro Mix view', async function () {
  await getPage(this).verifyMacroMixLineGraphsDisplayed();
});

When('I select a metric using "Select Metric" in the Macro Mix line graphs', async function () {
  await getPage(this).selectMetricInMacroMixLineGraphs();
});

Then('the Macro Mix line graphs update with the selected metric', async function () {
  await getPage(this).verifyMacroMixLineGraphsUpdated();
});

Then('the New Flow and Living on Floor metrics are displayed in Macro Mix', async function () {
  await getPage(this).verifyNewFlowLivingInMacroMix();
});

When('I select a different Level from the Macro Mix dropdown', async function () {
  await getPage(this).selectMacroMixLevel();
});

Then('the Macro Mix view is updated with the new Level', async function () {
  await getPage(this).verifyMacroMixLevelUpdated();
});

Then('the Macro Mix line graphs are not shown until a heatmap section is selected', async function () {
  await getPage(this).verifyMacroMixLineGraphsHidden();
});

// ── 1.10.4 Top Performers ─────────────────────────────────────────────────────

Then('the Top Performers view loads successfully', async function () {
  await getPage(this).verifyTopPerformersLoaded();
});

Then('the Top Performers metrics are accurate for the selected scope', async function () {
  await getPage(this).verifyTopPerformersMetrics();
});

Then('the Top Performers displays data for the last 12 months', async function () {
  await getPage(this).verifyTopPerformersLast12Months();
});

When('I click the {string} timeframe toggle in Top Performers', async function (toggleName) {
  await getPage(this).clickTimeframeToggle(toggleName);
});

Then('the Top Performers updates for the {string} timeframe', async function (toggleName) {
  await getPage(this).verifyTimeframeUpdated(toggleName);
});

Then('the New Flow and Living on Floor metrics are displayed in Top Performers', async function () {
  await getPage(this).verifyNewFlowLivingInTopPerformers();
});

When('I enter a search term in the Top Performers local search', async function () {
  await getPage(this).enterTopPerformersSearchTerm();
});

Then('the Top Performers displays items matching the search criteria', async function () {
  await getPage(this).verifyTopPerformersSearchResults();
});

When('I clear the Top Performers local search', async function () {
  await getPage(this).clearTopPerformersSearch();
});

Then('the Top Performers displays all items', async function () {
  await getPage(this).verifyTopPerformersAllItems();
});

When('I search for multiple values using ";" in the Top Performers local search', async function () {
  await getPage(this).searchMultipleValuesInTopPerformers();
});

Then('the Top Performers displays items matching all search values', async function () {
  await getPage(this).verifyTopPerformersMultiSearchResults();
});

When('I select a sort metric from the Top Performers Sort dropdown', async function () {
  await getPage(this).selectTopPerformersSortMetric();
});

Then('the Top Performers images are sorted by the selected metric', async function () {
  await getPage(this).verifyTopPerformersSorted();
});

When('I toggle the sort direction in Top Performers', async function () {
  await getPage(this).toggleTopPerformersSortDirection();
});

Then('the Top Performers images are sorted in the toggled direction', async function () {
  await getPage(this).verifyTopPerformersSortDirectionToggled();
});

Then('the Top Performers view is not updated by the Session Filters', async function () {
  await getPage(this).verifyTopPerformersNotUpdatedByFilters();
});

When('I select a limit from the Top Performers Limit dropdown', async function () {
  await getPage(this).selectTopPerformersLimit();
});

Then('the Top Performers displays the limited number of results', async function () {
  await getPage(this).verifyTopPerformersLimitedResults();
});
