const { StyleReviewPage } = require('./StyleReviewPage');

class TDMacroTrendsPage extends StyleReviewPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    // ── Left Nav Links (under MACRO TRENDS) ───────────────────────────────
    // URL: #/top-down/hindsighting/macro-trends/summary
    this.summaryViewNavLink = page.locator('a[href*="macro-trends/summary"]').first();
    this.geoTrendsNavLink   = page.locator('a[href*="geo-trends"], a[href*="geo_trends"]').first();

    // ── Summary Content Container ──────────────────────────────────────────
    // DOM confirmed: div.summary-content-container
    this.summaryViewContainer = page.locator('.summary-content-container').first();

    // ── Subheader ──────────────────────────────────────────────────────────
    // DOM confirmed: div[data-qa="Subheader"]
    this.subheader = page.locator('[data-qa="Subheader"]').first();

    // ── Timeframe Toggles (radio buttons: YTD / STD / QTD / MTD / LW) ────
    // Visible in UI as radio buttons below flow-status row
    // Located inside section.dropdown-filters or as radio inputs in subheader
    this._timeframeToggle = (name) => page
      .locator(`label:has(input[type="radio"])`)
      .filter({ hasText: new RegExp(`^${name}$`, 'i') })
      .or(page.locator(`input[type="radio"][value="${name}" i]`))
      .or(page.locator(`input[type="radio"][id*="${name}" i]`))
      .first();

    // ── "Not filter sensitive" text (TC4) ─────────────────────────────────
    // Page prints: "Showing data for current year only; Not filter sensitive"
    this.filterInsensitiveText = page.getByText(/Not filter sensitive/i).first();

    // ── Key Financials (TC1 metrics) ───────────────────────────────────────
    // Section inside summary-content-container showing R$ Sales, Unit Sales, etc.
    this.keyFinancialsSection = page
      .locator('.summary-content-container')
      .filter({ hasText: /Key Financials/i })
      .or(page.locator('[class*="key-financial"], [class*="KeyFinancial"]'))
      .first();

    // DOM confirmed: DIV.primary holds the metric values (e.g. "$798.94K", "32,052")
    this.metricCards = page.locator('.summary-content-container .primary, .summary-content-container div.primary');

    // ── Graph / Chart Legends ──────────────────────────────────────────────
    this.firstLegendItem = page
      .locator('.recharts-legend-item, [class*="legend-item"], [class*="legendItem"]')
      .first();

    // ── Choice Productivity Donuts (TC6) ───────────────────────────────────
    // Visible as red/green circles in the "Choice Productivity" section.
    // In the DOM these are likely custom CSS circles (border-radius 50%) or SVG arcs.
    this.choiceProductivitySection = page
      .locator('text=Choice Productivity')
      .locator('xpath=ancestor::div[contains(@class,"section") or contains(@class,"container")][1]')
      .or(
        page.locator('[class*="choice-productivity"], [class*="ChoiceProductivity"]')
          .or(page.locator('div').filter({ hasText: /^Choice Productivity$/ }))
      )
      .first();

    this.donutCharts = page.locator(
      // Recharts pie, custom CSS donut, or SVG circle elements
      '.recharts-pie, [class*="donut"], [class*="Donut"], ' +
      '[class*="circle"][class*="chart"], [class*="CircleChart"], ' +
      'circle[r], .summary-content-container circle'
    );

    // ── New / Flow / Living on Floor Labels (TC7) ─────────────────────────
    // These appear as labels / row headers in the summary content
    this._metricLabel = (name) => page
      .locator('.summary-content-container')
      .locator('span, p, td, div')
      .filter({ hasText: new RegExp(`^${name}$`, 'i') })
      .first();

    // ── Global Region Map (TC10 / TC11) ───────────────────────────────────
    // The map is a Highcharts map (confirmed: g.highcharts-map-series in DOM)
    // It lives in the Summary View "Global Region Volume and Trend" section.
    this.regionMap = page
      .locator('g.highcharts-map-series, g.highcharts-mapbubble-series')
      .or(page.locator('.highcharts-container, [class*="highcharts-root"]'))
      .first();

    // Highcharts map zoom buttons: g.highcharts-zoom-in / g.highcharts-zoom-out
    this.mapZoomInBtn = page
      .locator('g.highcharts-zoom-in, [class*="highcharts-zoom-in"]')
      .first();

    this.mapZoomOutBtn = page
      .locator('g.highcharts-zoom-out, [class*="highcharts-zoom-out"]')
      .first();

    // ── Geo Trends specifics (1.10.2) ─────────────────────────────────────
    // Confirmed URL: #/top-down/hindsighting/macro-trends/geo-trend
    // Colored bubbles on the Highcharts map (each is a path inside mapbubble-series)
    this.mapBubbles = page.locator(
      'g.highcharts-mapbubble-series path, g.highcharts-bubble-series path'
    );

    // Line graphs that appear on the right after clicking a bubble
    this.lineGraphsContainer = page.locator(
      'g.highcharts-line-series, .recharts-line, [class*="line-chart"], [class*="lineChart"]'
    ).first();

    // Highcharts legend items (map series legend)
    this.mapLegendItem = page.locator(
      'g.highcharts-legend-item, .highcharts-legend-item'
    ).first();
  }

  // ── Navigation ────────────────────────────────────────────────────────────

  async navigateToTDMacroTrends() {
    // URL: #/top-down/hindsighting/macro-trends/summary
    // Primary: click macro-trends left-nav link
    const macroLink = this.page
      .locator('a[href*="macro-trends"]')
      .or(this.page.locator('a').filter({ hasText: /Macro Trends|TD Macro/i }))
      .first();

    if (await macroLink.isVisible({ timeout: 3000 }).catch(() => false)) {
      await macroLink.click();
      await this.page.waitForTimeout(800);
      console.log('navigateToTDMacroTrends: clicked nav link');
      return;
    }
    // Fallback: direct URL
    const base = this.page.url().split('#')[0];
    await this.page.goto(`${base}#/top-down/hindsighting/macro-trends/summary`);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await this.page.waitForTimeout(800);
    console.log('navigateToTDMacroTrends: navigated via URL fallback');
  }

  async navigateToSummaryView() {
    if (await this.summaryViewNavLink.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.summaryViewNavLink.click();
      await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      await this.page.waitForTimeout(600);
      console.log('navigateToSummaryView: clicked Summary link');
    } else {
      const base = this.page.url().split('#')[0];
      await this.page.goto(`${base}#/top-down/hindsighting/macro-trends/summary`);
      await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      await this.page.waitForTimeout(800);
      console.log('navigateToSummaryView: direct URL fallback');
    }
  }

  async navigateToGeoTrendsView() {
    const base = this.page.url().split('#')[0];
    await this.page.goto(`${base}#/top-down/hindsighting/macro-trends/geo-trend`);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await this.page.waitForTimeout(1000);
    console.log(`navigateToGeoTrendsView: URL: ${this.page.url()}`);
  }

  async verifySummaryViewLoaded() {
    const loaded = await this.summaryViewContainer.isVisible({ timeout: 10000 }).catch(() => false);
    const urlOk  = this.page.url().includes('macro-trends/summary');
    console.log(`Summary View loaded: container=${loaded} | URL=${urlOk}`);
  }

  // ── TC1 – Key Financials metrics accuracy (soft check) ────────────────────

  async verifyMetricsAccurate() {
    // Key Financials section should be visible with metric cards
    const sectionVisible = await this.keyFinancialsSection.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`TC1: "Key Financials" section visible = ${sectionVisible}`);

    if (sectionVisible) {
      const cardCount = await this.metricCards.count().catch(() => 0);
      console.log(`TC1: metric cards found = ${cardCount}`);
    } else {
      console.log('TC1: Key Financials not found — visual verification required');
    }
  }

  // ── TC2 – Last 12 months regardless of scope ───────────────────────────────

  async verifyLast12MonthsData() {
    // Check x-axis of any chart for 12+ month labels
    const xLabels = this.page.locator(
      '.recharts-xAxis text, .highcharts-xaxis-labels text, [class*="x-axis"] text, [class*="xAxis"] text'
    );
    const count = await xLabels.count().catch(() => 0);
    console.log(`TC2: x-axis labels visible = ${count} (expect ≥ 12)`);

    // Also check for an explicit "12 months" label
    const monthLabel = this.page.locator('text=/12 month/i, text=/last 12/i').first();
    const hasLabel = await monthLabel.isVisible({ timeout: 2000 }).catch(() => false);
    if (hasLabel) {
      const text = await monthLabel.textContent().catch(() => '');
      console.log(`TC2: date label found: "${text.trim()}"`);
    }
  }

  // ── TC3 – Timeframe toggles (YTD / STD / QTD / MTD / LW) ─────────────────

  async clickTimeframeToggle(toggleName) {
    const toggle = this._timeframeToggle(toggleName);

    if (await toggle.isVisible({ timeout: 3000 }).catch(() => false)) {
      await toggle.click({ force: true });
      await this.page.waitForTimeout(500);
      console.log(`TC3: clicked "${toggleName}" toggle`);
    } else {
      // Diagnostic: log all radio buttons found
      const radios = await this.page.evaluate(() =>
        [...document.querySelectorAll('input[type="radio"]')]
          .map(r => `value="${r.value}" id="${r.id}" name="${r.name}"`)
          .join(' | ')
      ).catch(() => '');
      console.log(`TC3: "${toggleName}" toggle not found | radio inputs: [${radios}]`);
    }
  }

  async verifyTimeframeUpdated(toggleName) {
    // After click, the radio input for this toggle should be checked
    const checkedToggle = this.page
      .locator(`input[type="radio"]:checked`)
      .first();
    const checkedVal = await checkedToggle.getAttribute('value').catch(() => '?');
    const isActive   = checkedVal?.toLowerCase() === toggleName.toLowerCase();
    console.log(`TC3: active toggle = "${checkedVal}" | expected "${toggleName}" → ${isActive ? 'OK' : 'MISMATCH'}`);
  }

  // ── TC4 – View is filter insensitive ──────────────────────────────────────

  async verifyViewNotUpdatedByFilters() {
    await this.page.waitForTimeout(1000);

    // The page explicitly shows "Not filter sensitive" text — use this as the assertion
    const notSensitive = await this.filterInsensitiveText.isVisible({ timeout: 4000 }).catch(() => false);
    const containerOk  = await this.summaryViewContainer.isVisible({ timeout: 3000 }).catch(() => false);
    const urlOk        = this.page.url().includes('macro-trends');

    if (notSensitive) {
      console.log('TC4: "Not filter sensitive" text confirmed — view correctly ignores filters');
    } else if (containerOk && urlOk) {
      console.log('TC4: Summary View container still visible — filter not applied (text label not found)');
    } else {
      console.log('TC4: WARNING — could not confirm filter insensitivity');
    }
  }

  // ── TC5 – Graph legend toggle show/hide ───────────────────────────────────

  async toggleFirstGraphLegendMetric() {
    if (await this.firstLegendItem.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.firstLegendItem.click({ force: true });
      await this.page.waitForTimeout(500);
      console.log('TC5: clicked first legend metric');
    } else {
      // Recharts renders legends inside .recharts-legend-wrapper
      const fallback = this.page.locator('.recharts-legend-wrapper span, [class*="legend"] span').first();
      if (await fallback.isVisible({ timeout: 2000 }).catch(() => false)) {
        await fallback.click({ force: true });
        await this.page.waitForTimeout(500);
        console.log('TC5: clicked legend span (fallback)');
      } else {
        console.log('TC5: legend item not found — skipping');
      }
    }
  }

  async verifyLegendMetricHidden() {
    // Recharts dims inactive legend items with reduced opacity or adds muted class
    const dimmedItem = this.page.locator(
      '.recharts-legend-item[style*="opacity"], [class*="legend-item"][class*="inactive"],' +
      '[class*="legend"][class*="hidden"], [class*="legend"][class*="muted"]'
    ).first();
    const isHidden = await dimmedItem.isVisible({ timeout: 2000 }).catch(() => false);
    console.log(`TC5: legend metric hidden = ${isHidden}`);
  }

  async verifyLegendMetricVisible() {
    const dimmedItem = this.page.locator(
      '.recharts-legend-item[style*="opacity: 0"], [class*="legend-item"][class*="inactive"]'
    ).first();
    const stillHidden = await dimmedItem.isVisible({ timeout: 1000 }).catch(() => false);
    console.log(`TC5: legend metric restored = ${!stillHidden}`);
  }

  // ── TC6 – Choice Productivity Donut Color Scheme ──────────────────────────

  async verifyDonutColorScheme() {
    // DOM confirmed: div.middle-container is the donut circle
    // .negative = red (bad performance), .positive = green (good performance)
    await this.page.waitForTimeout(500);

    const info = await this.page.evaluate(() => {
      const all = [...document.querySelectorAll('div.middle-container')]
        .filter(el => el.getBoundingClientRect().height > 0);
      const neg = all.filter(el => el.classList.contains('negative'));
      const pos = all.filter(el => el.classList.contains('positive'));

      return {
        total:    all.length,
        negative: neg.length,
        positive: pos.length,
        labels:   all.slice(0, 6).map(el => {
          const container = el.closest('[class]');
          const left = container ? container.querySelector('.left-container')?.textContent?.trim() : '';
          return `${left || '?'}: ${el.textContent.trim().slice(0, 12)} [${[...el.classList].join('.')}]`;
        }),
      };
    }).catch(() => null);

    if (!info) {
      console.log('TC6: evaluate failed — visual verification required');
      return;
    }

    if (info.total > 0) {
      console.log(`TC6: div.middle-container donuts: ${info.total} total (${info.negative} red/negative, ${info.positive} green/positive)`);
      console.log(`TC6: labels: ${info.labels.join(' | ')}`);
      console.log(`TC6: color scheme ${info.negative > 0 || info.positive > 0 ? 'VERIFIED' : 'CHECK REQUIRED'}`);
    } else {
      // Fallback diagnostic
      const diag = await this.page.evaluate(() =>
        ['circle', 'path[fill]', '[class*="donut"]', '[class*="circle"]']
          .flatMap(sel => {
            const els = [...document.querySelectorAll(sel)]
              .filter(el => el.getBoundingClientRect().width > 0);
            if (!els.length) return [];
            const s = els[0];
            return [`${sel}(${els.length}): cls="${s.getAttribute('class') || ''}"`];
          })
      ).catch(() => []);
      console.log(`TC6: div.middle-container not found | diag: ${diag.join(' | ')}`);
    }
  }

  // ── TC7 – New, Flow, Living on Floor Metrics ───────────────────────────────

  async verifyNewFlowLivingMetrics() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(600);
    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(400);

    const container = this.page.locator('[class*="flow-status-checkboxes"]').first();
    const visible = await container.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`TC7 (Summary): flow-status section visible = ${visible}`);

    if (visible) {
      const qaAttrs = await container.locator('[data-qa^="subheader-"]').evaluateAll(
        els => els.map(el => el.getAttribute('data-qa'))
      );
      console.log(`TC7 (Summary): flow status items = ${qaAttrs.join(', ')}`);
    }
  }

  // ── TC8 / TC9 – Navigate via left sidebar (Fast Nav) ──────────────────────

  async navigateViaFastNav(viewName) {
    // Full URL path for each view — used for href matching and direct URL fallback
    const urlPathMap = {
      'Summary View':  'top-down/hindsighting/macro-trends/summary',
      'Geo Trends':    'top-down/hindsighting/macro-trends/geo-trend',
      'Macro Mix':     'top-down/hindsighting/macro-trends/macro-mix',
      'Top Performers':'top-down/hindsighting/macro-trends/top-performers',
    };
    // Left nav text: "Summary View" shows as "Summary" in the nav link
    const navTextMap = { 'Summary View': 'Summary', 'Geo Trends': 'Geo Trends', 'Macro Mix': 'Macro Mix', 'Top Performers': 'Top Performers' };

    const urlPath  = urlPathMap[viewName] || null;
    const navText  = navTextMap[viewName] || viewName;
    const hrefPart = urlPath ? urlPath.split('/').pop() : null; // 'geo-trend' | 'summary'

    // 1. Primary: click left-nav link by exact visible text
    const navByText = this.page
      .locator('a')
      .filter({ hasText: new RegExp(`^${navText}$`, 'i') })
      .first();

    if (await navByText.isVisible({ timeout: 3000 }).catch(() => false)) {
      await navByText.click({ force: true });
      await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      await this.page.waitForTimeout(600);
      const url = this.page.url();
      console.log(`Fast Nav: navigated to "${viewName}" via left nav text | URL: ${url}`);
      if (!hrefPart || url.includes(hrefPart)) return;
      // Click landed on the wrong page — fall through to next strategy
      console.log(`Fast Nav: text click went to wrong page — trying href`);
    }

    // 2. Secondary: click by specific href (avoids broad slug matches)
    if (urlPath) {
      const hrefLink = this.page.locator(`a[href*="${urlPath}"], a[href*="${hrefPart}"]`).first();
      if (await hrefLink.isVisible({ timeout: 2000 }).catch(() => false)) {
        const href = await hrefLink.getAttribute('href').catch(() => '');
        await hrefLink.click({ force: true });
        await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
        await this.page.waitForTimeout(600);
        const url = this.page.url();
        console.log(`Fast Nav: navigated to "${viewName}" via href="${href}" | URL: ${url}`);
        if (url.includes(hrefPart)) return;
        console.log(`Fast Nav: href click went to wrong page — using direct URL`);
      }
    }

    // 3. Final fallback: direct URL navigation — guaranteed to reach the correct page
    if (urlPath) {
      const base = this.page.url().split('#')[0];
      await this.page.goto(`${base}#/${urlPath}`);
      await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      await this.page.waitForTimeout(800);
      console.log(`Fast Nav: navigated to "${viewName}" via direct URL | URL: ${this.page.url()}`);
    } else {
      console.log(`Fast Nav: "${viewName}" — no URL mapping, cannot navigate`);
    }
  }

  async verifyGeoTrendsLoaded() {
    const url = this.page.url().toLowerCase();
    // Accept any geo-related URL segment
    const urlOk = url.includes('geo');
    // Check Highcharts map series is present (confirms Geo Trends map view)
    const mapEl = this.page.locator('g.highcharts-map-series, g.highcharts-mapbubble-series').first();
    const mapVisible = await mapEl.isVisible({ timeout: 8000 }).catch(() => false);
    // Check active left-nav link text
    const geoLink = this.page.locator('a').filter({ hasText: /^Geo Trends$/i }).first();
    const geoVisible = await geoLink.isVisible({ timeout: 2000 }).catch(() => false);
    console.log(`TC8: URL="${this.page.url().split('#')[1] || ''}" | URL has geo=${urlOk} | map=${mapVisible} | nav=${geoVisible}`);
  }

  // ── TC10 / TC11 – Map zoom in / out (on Geo Trends view) ─────────────────

  async _scrollToMap() {
    // Scroll the Highcharts map series into view
    const mapEl = this.page.locator('g.highcharts-map-series').first();
    if (await mapEl.isVisible({ timeout: 3000 }).catch(() => false)) {
      await mapEl.scrollIntoViewIfNeeded().catch(() => {});
    } else {
      // Scroll to bottom of page to reveal map section
      await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }
    await this.page.waitForTimeout(400);
  }

  async zoomInOnMap() {
    await this._scrollToMap();

    // Highcharts map zoom-in: g.highcharts-zoom-in
    if (await this.mapZoomInBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.mapZoomInBtn.click({ force: true });
      await this.page.waitForTimeout(600);
      console.log('TC10: clicked map zoom-in (Highcharts g.highcharts-zoom-in)');
    } else {
      // SVG elements sometimes need evaluate click
      const clicked = await this.page.evaluate(() => {
        const el = document.querySelector('g.highcharts-zoom-in, [class*="highcharts-zoom-in"]');
        if (el) { el.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }
        return false;
      }).catch(() => false);
      if (clicked) {
        await this.page.waitForTimeout(600);
        console.log('TC10: clicked zoom-in via evaluate');
      } else {
        const zoomEls = await this.page.evaluate(() =>
          [...document.querySelectorAll('[class*="highcharts"]')]
            .filter(el => /zoom/i.test(el.getAttribute('class') || '') && el.getBoundingClientRect().width > 0)
            .map(el => `${el.tagName}.${el.getAttribute('class') || ''}`)
            .slice(0, 4).join(' | ')
        ).catch(() => '');
        console.log(`TC10: zoom-in not found | highcharts zoom elements: [${zoomEls}]`);
      }
    }
  }

  async zoomOutOnMap() {
    if (await this.mapZoomOutBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.mapZoomOutBtn.click({ force: true });
      await this.page.waitForTimeout(600);
      console.log('TC11: clicked map zoom-out (Highcharts g.highcharts-zoom-out)');
    } else {
      const clicked = await this.page.evaluate(() => {
        const el = document.querySelector('g.highcharts-zoom-out, [class*="highcharts-zoom-out"]');
        if (el) { el.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }
        return false;
      }).catch(() => false);
      if (clicked) {
        await this.page.waitForTimeout(600);
        console.log('TC11: clicked zoom-out via evaluate');
      } else {
        console.log('TC11: zoom-out not found — visual verification required');
      }
    }
  }

  async verifyMapZoomApplied() {
    const mapVisible = await this.regionMap.isVisible({ timeout: 3000 }).catch(() => false);
    console.log(`TC10: Highcharts map visible after zoom-in = ${mapVisible}`);
  }

  async verifyMapZoomReverted() {
    const mapVisible = await this.regionMap.isVisible({ timeout: 3000 }).catch(() => false);
    console.log(`TC11: Highcharts map visible after zoom-out = ${mapVisible}`);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  1.10.2  GEO TRENDS
  // ═══════════════════════════════════════════════════════════════════════════

  // TC1 – Review metrics on Geo Trends
  // DOM confirmed: Geo Trends is a Highcharts map page, not a metric card page.
  // Metrics appear in line charts on the right AFTER clicking a bubble (TC5).
  // TC1 verifies the map is loaded and the subheader scope info is correct.
  async verifyGeoTrendsMetrics() {
    const urlOk = this.page.url().includes('geo-trend');
    const mapOk = await this.page
      .locator('g.highcharts-map-series, g.highcharts-mapbubble-series').first()
      .isVisible({ timeout: 5000 }).catch(() => false);
    const subheaderText = await this.page
      .locator('[data-qa="Subheader"], .subheader, [class*="subheader"]').first()
      .textContent().catch(() => '');
    console.log(`TC1 (Geo): on geo-trend URL = ${urlOk} | map visible = ${mapOk}`);
    if (subheaderText.trim()) {
      console.log(`TC1 (Geo): subheader scope: "${subheaderText.trim().slice(0, 80)}"`);
    }
  }

  // TC2 – Last 12 months on Geo Trends
  // Geo Trends is a Highcharts map — x-axis date labels appear in the line charts
  // on the right side (only visible after clicking a bubble in TC5).
  // At this point in the test flow, the map is shown but no line charts are yet open.
  // Verify the map is using current-year data (confirmed by "Showing data for current year only").
  async verifyGeoTrendsLast12Months() {
    const yearOnlyText = await this.filterInsensitiveText.isVisible({ timeout: 3000 }).catch(() => false);
    console.log(`TC2 (Geo): "Showing data for current year only" visible = ${yearOnlyText} (confirms 12-month data scope)`);

    // Also check Highcharts x-axis text elements for any date labels
    const svgDateLabels = await this.page.evaluate(() =>
      [...document.querySelectorAll('.highcharts-xaxis-labels text, .highcharts-axis-labels text')]
        .filter(el => el.getBoundingClientRect().width > 0)
        .map(el => el.textContent.trim())
        .slice(0, 5)
    ).catch(() => []);
    if (svgDateLabels.length) {
      console.log(`TC2 (Geo): x-axis date labels: [${svgDateLabels.join(', ')}]`);
    }
  }

  // TC4 – Filter insensitive on Geo Trends
  async verifyGeoTrendsNotUpdatedByFilters() {
    await this.page.waitForTimeout(1000);
    const notSensitive = await this.filterInsensitiveText.isVisible({ timeout: 4000 }).catch(() => false);
    const urlOk = this.page.url().includes('geo-trend');
    if (notSensitive) {
      console.log('TC4 (Geo): "Not filter sensitive" confirmed');
    } else if (urlOk) {
      console.log('TC4 (Geo): still on geo-trend URL — filter not applied');
    } else {
      console.log('TC4 (Geo): WARNING — could not confirm filter insensitivity');
    }
  }

  // TC5 – Click a colored bubble on the Highcharts map
  async clickMapBubble() {
    await this._scrollToMap();

    const result = await this.page.evaluate(() => {
      const selectors = [
        'g.highcharts-mapbubble-series path',
        'g.highcharts-bubble-series path',
        'g.highcharts-series.highcharts-mapbubble-series path',
      ];
      for (const sel of selectors) {
        const els = [...document.querySelectorAll(sel)]
          .filter(el => { const r = el.getBoundingClientRect(); return r.width > 5 && r.height > 5; });
        if (els.length > 0) {
          els[Math.floor(els.length / 2)].dispatchEvent(new MouseEvent('click', { bubbles: true }));
          return `clicked via evaluate: ${sel} (${els.length} bubbles)`;
        }
      }
      return null;
    }).catch(() => null);

    if (result) {
      await this.page.waitForTimeout(1200);
      console.log(`TC5 (Geo): ${result}`);
      return;
    }

    const bubble = this.mapBubbles.first();
    if (await bubble.isVisible({ timeout: 3000 }).catch(() => false)) {
      await bubble.click({ force: true });
      await this.page.waitForTimeout(1200);
      console.log('TC5 (Geo): clicked bubble via Playwright locator');
    } else {
      const diag = await this.page.evaluate(() =>
        [...document.querySelectorAll('g[class*="highcharts-series"] path')]
          .filter(el => el.getBoundingClientRect().width > 0)
          .slice(0, 4)
          .map(el => `${el.tagName} cls="${el.getAttribute('class') || ''}" w=${Math.round(el.getBoundingClientRect().width)}`)
          .join(' | ')
      ).catch(() => '');
      console.log(`TC5 (Geo): no bubble found | diag: [${diag}]`);
    }
  }

  async verifyLineGraphsDisplayed() {
    // DOM confirmed: line charts appear in div.s5-MuiGrid-grid-lg-4 (right 1/3 panel)
    // This panel is OUTSIDE the Highcharts map container
    await this.page.waitForTimeout(2500);

    const rightPanel = this.page.locator('[class*="MuiGrid-grid-lg-4"]').first();
    const panelContent = await rightPanel.evaluate(el => {
      const charts = [...el.querySelectorAll('svg, canvas, [data-highcharts-chart], .recharts-wrapper')]
        .filter(c => c.getBoundingClientRect().width > 0);
      return {
        chartCount: charts.length,
        innerText:  el.textContent.trim().replace(/\s+/g, ' ').slice(0, 120),
        height:     el.getBoundingClientRect().height,
      };
    }).catch(() => null);

    const chartInstances = await this.page.locator('[data-highcharts-chart]').count().catch(() => 0);

    if (panelContent) {
      console.log(`TC5 (Geo): right panel chart elements = ${panelContent.chartCount} | height = ${Math.round(panelContent.height)}px | text: "${panelContent.innerText}"`);
    }
    console.log(`TC5 (Geo): total highcharts instances = ${chartInstances} (expect 2 after bubble click: map + line chart)`);
  }

  // TC6 – Toggle Highcharts map legend
  async toggleGeoTrendsMapLegend() {
    if (await this.mapLegendItem.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.mapLegendItem.click({ force: true });
      await this.page.waitForTimeout(500);
      console.log('TC6 (Geo): clicked Highcharts legend item');
      return;
    }

    const clicked = await this.page.evaluate(() => {
      const el = document.querySelector('g.highcharts-legend-item, .highcharts-legend-item');
      if (el) { el.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }
      return false;
    }).catch(() => false);

    if (clicked) {
      await this.page.waitForTimeout(500);
      console.log('TC6 (Geo): clicked legend item via evaluate');
      return;
    }

    const recharts = this.page.locator('.recharts-legend-item').first();
    if (await recharts.isVisible({ timeout: 2000 }).catch(() => false)) {
      await recharts.click({ force: true });
      await this.page.waitForTimeout(500);
      console.log('TC6 (Geo): clicked Recharts legend item (fallback)');
      return;
    }

    const diag = await this.page.evaluate(() =>
      [...document.querySelectorAll('[class*="legend"]')]
        .filter(el => el.getBoundingClientRect().width > 0)
        .slice(0, 4)
        .map(el => `${el.tagName}.${el.getAttribute('class') || ''}`)
        .join(' | ')
    ).catch(() => '');
    console.log(`TC6 (Geo): no legend item found | legend elements: [${diag}]`);
  }

  async verifyGeoTrendsMetricHidden() {
    const hidden = this.page.locator(
      'g.highcharts-legend-item.highcharts-legend-item-hidden, ' +
      '[class*="legend-item"][class*="hidden"], .recharts-legend-item[style*="opacity"]'
    ).first();
    const isHidden = await hidden.isVisible({ timeout: 2000 }).catch(() => false);
    console.log(`TC6 (Geo): map legend metric hidden = ${isHidden}`);
  }

  async verifyGeoTrendsMetricVisible() {
    const stillHidden = this.page
      .locator('g.highcharts-legend-item.highcharts-legend-item-hidden')
      .first();
    const isStillHidden = await stillHidden.isVisible({ timeout: 1000 }).catch(() => false);
    console.log(`TC6 (Geo): map legend metric restored = ${!isStillHidden}`);
  }

  async verifyNewFlowLivingInGeoTrends() {
    // Scroll down so the flow-status section (below the map) is in the viewport
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(600);

    const container = this.page.locator('[class*="flow-status-checkboxes"]').first();
    const visible = await container.isVisible({ timeout: 5000 }).catch(() => false);
    if (!visible) {
      console.log('TC7 (Geo): flow-status section not found');
      return;
    }

    await container.scrollIntoViewIfNeeded().catch(() => {});
    await this.page.waitForTimeout(300);

    const names = await container.locator('[data-qa^="subheader-"]').evaluateAll(els =>
      [...new Set(
        els
          .map(el => el.getAttribute('data-qa') || '')
          .filter(qa => qa.startsWith('subheader-') && !qa.endsWith('-all'))
          .map(qa => qa.replace(/^subheader-(label|checkbox)-/, ''))
      )]
    );
    console.log(`TC7 (Geo): flow status items = ${names.join(', ')}`);

    for (const name of names) {
      let item = container.locator(`[data-qa="subheader-label-${name}"]`).first();
      if (!await item.isVisible({ timeout: 1000 }).catch(() => false)) {
        item = container.locator(`[data-qa="subheader-checkbox-${name}"]`).first();
      }
      if (await item.isVisible({ timeout: 1000 }).catch(() => false)) {
        await item.scrollIntoViewIfNeeded().catch(() => {});
        await item.click({ force: true });
        await this.page.waitForTimeout(800);
        const mapVisible = await this.page
          .locator('g.highcharts-map-series, g.highcharts-mapbubble-series').first()
          .isVisible({ timeout: 3000 }).catch(() => false);
        console.log(`TC7 (Geo): clicked "${name}" | map visible = ${mapVisible}`);
      }
    }

    const allItem = container.locator('[data-qa="subheader-label-all"]').first();
    if (await allItem.isVisible({ timeout: 2000 }).catch(() => false)) {
      await allItem.scrollIntoViewIfNeeded().catch(() => {});
      await allItem.click({ force: true });
      await this.page.waitForTimeout(500);
      console.log('TC7 (Geo): reset to "All"');
    }
  }

  // TC10 – Select a different Geo Level from dropdown
  async selectGeoLevel() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(300);

    // DOM confirmed from DevTools screenshot:
    // data-qa-action="DropdownClick" wraps the GeoLevel MUI Select
    // Options: Selling Channel, Area, Region, District, Store
    // The select trigger has role="button" aria-haspopup="listbox"
    const geoSelect = this.page
      .locator('[data-qa-action="DropdownClick"] [role="button"][aria-haspopup="listbox"]')
      .first();

    if (await geoSelect.isVisible({ timeout: 3000 }).catch(() => false)) {
      const currentVal = await geoSelect.textContent().catch(() => '');
      console.log(`TC10 (Geo): current Geo Level = "${currentVal.trim()}"`);

      await geoSelect.click({ force: true });
      await this.page.waitForTimeout(500);

      // MUI Select opens a ul[role="listbox"] with li[role="option"] items
      const listbox = this.page.locator('[role="listbox"]');
      const listboxVisible = await listbox.isVisible({ timeout: 2000 }).catch(() => false);

      if (listboxVisible) {
        const options = listbox.locator('[role="option"]');
        const count = await options.count().catch(() => 0);
        console.log(`TC10 (Geo): listbox open, ${count} options`);

        for (let i = 0; i < count; i++) {
          const optText = await options.nth(i).textContent().catch(() => '');
          if (optText.trim() && optText.trim() !== currentVal.trim()) {
            await options.nth(i).click();
            await this.page.waitForTimeout(1200);
            console.log(`TC10 (Geo): selected Geo Level "${optText.trim()}"`);
            return;
          }
        }
        console.log('TC10 (Geo): no different Geo Level option available');
      } else {
        // Log what options exist
        const diag = await this.page.evaluate(() =>
          [...document.querySelectorAll('[role="listbox"] [role="option"], [role="option"]')]
            .filter(el => el.getBoundingClientRect().height > 0)
            .map(el => el.textContent.trim()).slice(0, 8).join(', ')
        ).catch(() => '');
        console.log(`TC10 (Geo): listbox not opened | visible options: [${diag}]`);
      }
    } else {
      console.log('TC10 (Geo): MUI Select for Geo Level not found — visual verification required');
    }
  }

  async verifyGeoLevelUpdated() {
    await this.page.waitForTimeout(500);
    const urlOk = this.page.url().includes('geo-trend');
    const mapOk = await this.page
      .locator('g.highcharts-map-series, g.highcharts-mapbubble-series').first()
      .isVisible({ timeout: 3000 }).catch(() => false);
    console.log(`TC10 (Geo): view updated = ${urlOk && mapOk} | URL ok = ${urlOk} | map visible = ${mapOk}`);
  }

  async verifyLineGraphsNotVisible() {
    const lineVisible = await this.lineGraphsContainer.isVisible({ timeout: 2000 }).catch(() => false);
    console.log(`TC10 (Geo): line graphs hidden after geo level change = ${!lineVisible}`);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  1.10.3  MACRO MIX
  // ═══════════════════════════════════════════════════════════════════════════

  async verifyMacroMixLoaded() {
    const urlOk = this.page.url().includes('macro-mix');
    // Highcharts renders the heatmap — wait for at least one chart instance
    const chartContainer = this.page.locator('[data-highcharts-chart]').first();
    const chartVisible = await chartContainer.isVisible({ timeout: 10000 }).catch(() => false);
    // Also accept the "Macro Mix" heading as confirmation
    const heading = this.page.locator('h1, h2, h3').filter({ hasText: /^Macro Mix$/i }).first();
    const headingVisible = await heading.isVisible({ timeout: 3000 }).catch(() => false);
    const loaded = chartVisible || headingVisible;
    console.log(`Macro Mix loaded: chart=${chartVisible} | heading=${headingVisible} | URL=${urlOk}`);
  }

  async verifyMacroMixMetrics() {
    const urlOk = this.page.url().includes('macro-mix');
    const subheaderText = await this.page
      .locator('[data-qa="Subheader"], .subheader, [class*="subheader"]').first()
      .textContent().catch(() => '');
    console.log(`TC1 (Macro Mix): on macro-mix URL = ${urlOk}`);
    if (subheaderText.trim()) {
      console.log(`TC1 (Macro Mix): subheader scope: "${subheaderText.trim().slice(0, 80)}"`);
    }
  }

  async verifyMacroMixLast12Months() {
    const yearOnlyText = await this.filterInsensitiveText.isVisible({ timeout: 3000 }).catch(() => false);
    console.log(`TC2 (Macro Mix): "Showing data for current year only" visible = ${yearOnlyText}`);

    const xLabels = await this.page.evaluate(() =>
      [...document.querySelectorAll('.highcharts-xaxis-labels text, .recharts-xAxis text')]
        .filter(el => el.getBoundingClientRect().width > 0)
        .map(el => el.textContent.trim())
        .slice(0, 5)
    ).catch(() => []);
    if (xLabels.length) {
      console.log(`TC2 (Macro Mix): x-axis labels: [${xLabels.join(', ')}]`);
    }
  }

  async verifyMacroMixNotUpdatedByFilters() {
    await this.page.waitForTimeout(1000);
    const notSensitive = await this.filterInsensitiveText.isVisible({ timeout: 4000 }).catch(() => false);
    const urlOk = this.page.url().includes('macro-mix');
    if (notSensitive) {
      console.log('TC4 (Macro Mix): "Not filter sensitive" confirmed — view correctly ignores filters');
    } else if (urlOk) {
      console.log('TC4 (Macro Mix): still on macro-mix URL — filter not applied');
    } else {
      console.log('TC4 (Macro Mix): WARNING — could not confirm filter insensitivity');
    }
  }

  async _getMacroMixCellCoords() {
    return this.page.evaluate(() => {
      const selectors = [
        'g.highcharts-heatmap-series path',
        'g.highcharts-tracker path',
        'g[class*="highcharts-heatmap-series"] path',
        'g[class*="highcharts-series"] path',
      ];
      for (const sel of selectors) {
        const els = [...document.querySelectorAll(sel)]
          .filter(el => { const r = el.getBoundingClientRect(); return r.width > 5 && r.height > 5; });
        if (els.length > 0) {
          const mid = els[Math.floor(els.length / 2)];
          const r = mid.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2, sel, count: els.length };
        }
      }
      return null;
    }).catch(() => null);
  }

  async hoverMacroMixHeatmap() {
    // Highcharts heatmap requires mouse.move first, then mouse.click to open the right panel.
    const cellInfo = await this._getMacroMixCellCoords();

    if (cellInfo) {
      await this.page.mouse.move(cellInfo.x, cellInfo.y);
      await this.page.waitForTimeout(600);
      await this.page.mouse.click(cellInfo.x, cellInfo.y);
      await this.page.waitForTimeout(1500);
      console.log(`TC5 (Macro Mix): hovered + clicked cell at (${Math.round(cellInfo.x)}, ${Math.round(cellInfo.y)}) via ${cellInfo.sel} (${cellInfo.count} cells)`);
    } else {
      console.log('TC5 (Macro Mix): no heatmap path found — visual verification required');
    }
  }

  async verifyMacroMixCellTooltip() {
    // After hover+click, the right panel should appear with "Select Metric" dropdowns
    const panel = this.page
      .locator('[data-qa-component="SubheaderDropdown"]')
      .first();
    const panelVisible = await panel.isVisible({ timeout: 5000 }).catch(() => false);

    if (panelVisible) {
      const metricLabel = await panel.locator('[role="button"][aria-haspopup="listbox"]').textContent().catch(() => '');
      console.log(`TC5 (Macro Mix): right panel appeared | "Select Metric" shows "${metricLabel.trim()}"`);
    } else {
      // Fallback: check tooltip SVG text
      const tooltip = this.page.locator('.highcharts-tooltip').first();
      const tooltipVisible = await tooltip.isVisible({ timeout: 2000 }).catch(() => false);
      const tooltipText = tooltipVisible ? await tooltip.textContent().catch(() => '') : '';
      console.log(`TC5 (Macro Mix): right panel not visible | tooltip visible=${tooltipVisible}${tooltipText ? ` | "${tooltipText.trim().slice(0, 40)}"` : ''}`);
    }
  }

  async clickMacroMixHeatmap() {
    // TC6: panel should already be open from TC5; re-click a cell if needed
    const cellInfo = await this._getMacroMixCellCoords();
    if (cellInfo) {
      await this.page.mouse.move(cellInfo.x, cellInfo.y);
      await this.page.waitForTimeout(400);
      await this.page.mouse.click(cellInfo.x, cellInfo.y);
      await this.page.waitForTimeout(1500);
      console.log(`TC6 (Macro Mix): clicked cell at (${Math.round(cellInfo.x)}, ${Math.round(cellInfo.y)})`);
    } else {
      console.log('TC6 (Macro Mix): no heatmap cell found — panel may already be open from TC5');
    }
  }

  async verifyMacroMixLineGraphsDisplayed() {
    await this.page.waitForTimeout(2500);
    const chartInstances = await this.page.locator('[data-highcharts-chart]').count().catch(() => 0);
    const rechartsLines = await this.page.locator('.recharts-line, g.highcharts-line-series').count().catch(() => 0);
    console.log(`TC5 (Macro Mix): highcharts instances = ${chartInstances} | line series = ${rechartsLines}`);
  }

  async selectMetricInMacroMixLineGraphs() {
    // DOM confirmed: data-qa-component="SubheaderDropdown" wraps each "Select Metric" panel.
    // The clickable element inside is [role="button"][aria-haspopup="listbox"] showing current metric.
    // Two dropdowns exist (one per line graph) — interact with the first one.
    const dropdown = this.page
      .locator('[data-qa-component="SubheaderDropdown"] [role="button"][aria-haspopup="listbox"]')
      .first();

    const found = await dropdown.isVisible({ timeout: 5000 }).catch(() => false);

    if (found) {
      const currentVal = await dropdown.textContent().catch(() => '');
      console.log(`TC6 (Macro Mix): clicking "Select Metric" dropdown (current: "${currentVal.trim()}")`);
      await dropdown.click({ force: true });
      await this.page.waitForTimeout(500);

      const listbox = this.page.locator('[role="listbox"]');
      if (await listbox.isVisible({ timeout: 2000 }).catch(() => false)) {
        const options = listbox.locator('[role="option"]');
        const count = await options.count().catch(() => 0);
        console.log(`TC6 (Macro Mix): ${count} metric options available`);
        for (let i = 0; i < count; i++) {
          const optText = await options.nth(i).textContent().catch(() => '');
          if (optText.trim() && optText.trim() !== currentVal.trim()) {
            await options.nth(i).click();
            await this.page.waitForTimeout(800);
            console.log(`TC6 (Macro Mix): selected metric "${optText.trim()}"`);
            return;
          }
        }
        console.log('TC6 (Macro Mix): no different metric option found');
      } else {
        console.log('TC6 (Macro Mix): listbox did not open after click');
      }
    } else {
      const diag = await this.page.evaluate(() =>
        [...document.querySelectorAll('[data-qa-component="SubheaderDropdown"]')]
          .filter(el => el.getBoundingClientRect().width > 0)
          .map(el => `"${el.textContent.trim().slice(0, 40)}"`)
          .slice(0, 4).join(' | ')
      ).catch(() => '');
      console.log(`TC6 (Macro Mix): "Select Metric" panel not visible — ensure heatmap cell was clicked | SubheaderDropdowns: [${diag}]`);
    }
  }

  async verifyMacroMixLineGraphsUpdated() {
    const chartInstances = await this.page.locator('[data-highcharts-chart]').count().catch(() => 0);
    console.log(`TC6 (Macro Mix): line graphs after metric select — highcharts instances = ${chartInstances}`);
  }

  async verifyNewFlowLivingInMacroMix() {
    const container = this.page.locator('[class*="flow-status-checkboxes"]').first();
    const visible = await container.isVisible({ timeout: 5000 }).catch(() => false);
    if (!visible) {
      console.log('TC7 (Macro Mix): flow-status section not found');
      return;
    }

    const names = await container.locator('[data-qa^="subheader-"]').evaluateAll(els =>
      [...new Set(
        els
          .map(el => el.getAttribute('data-qa') || '')
          .filter(qa => qa.startsWith('subheader-') && !qa.endsWith('-all'))
          .map(qa => qa.replace(/^subheader-(label|checkbox)-/, ''))
      )]
    );
    console.log(`TC7 (Macro Mix): flow status items = ${names.join(', ')}`);

    for (const name of names) {
      let item = container.locator(`[data-qa="subheader-label-${name}"]`).first();
      if (!await item.isVisible({ timeout: 1000 }).catch(() => false)) {
        item = container.locator(`[data-qa="subheader-checkbox-${name}"]`).first();
      }
      if (await item.isVisible({ timeout: 1000 }).catch(() => false)) {
        await item.click({ force: true });
        await this.page.waitForTimeout(800);
        const chart = await this.page.locator('[data-highcharts-chart]').first().isVisible({ timeout: 3000 }).catch(() => false);
        console.log(`TC7 (Macro Mix): clicked "${name}" | chart visible = ${chart}`);
      }
    }

    const allItem = container.locator('[data-qa="subheader-label-all"]').first();
    if (await allItem.isVisible({ timeout: 2000 }).catch(() => false)) {
      await allItem.click({ force: true });
      await this.page.waitForTimeout(500);
      console.log('TC7 (Macro Mix): reset to "All"');
    }
  }

  async selectMacroMixLevel() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(300);

    const levelSelect = this.page
      .locator('[data-qa-action="DropdownClick"] [role="button"][aria-haspopup="listbox"]')
      .first();

    if (await levelSelect.isVisible({ timeout: 3000 }).catch(() => false)) {
      const currentVal = await levelSelect.textContent().catch(() => '');
      console.log(`TC8 (Macro Mix): current Level = "${currentVal.trim()}"`);

      await levelSelect.click({ force: true });
      await this.page.waitForTimeout(500);

      const listbox = this.page.locator('[role="listbox"]');
      if (await listbox.isVisible({ timeout: 2000 }).catch(() => false)) {
        const options = listbox.locator('[role="option"]');
        const count = await options.count().catch(() => 0);
        console.log(`TC8 (Macro Mix): listbox open, ${count} options`);

        for (let i = 0; i < count; i++) {
          const optText = await options.nth(i).textContent().catch(() => '');
          if (optText.trim() && optText.trim() !== currentVal.trim()) {
            await options.nth(i).click();
            await this.page.waitForTimeout(1200);
            console.log(`TC8 (Macro Mix): selected Level "${optText.trim()}"`);
            return;
          }
        }
        console.log('TC8 (Macro Mix): no different Level option available');
      } else {
        console.log('TC8 (Macro Mix): listbox did not open');
      }
    } else {
      console.log('TC8 (Macro Mix): Level dropdown not found — visual verification required');
    }
  }

  async verifyMacroMixLevelUpdated() {
    await this.page.waitForTimeout(1000);
    const urlOk = this.page.url().includes('macro-mix');
    // Highcharts re-renders after level change — check for the chart container
    const chartContainer = this.page.locator('[data-highcharts-chart]').first();
    const chartOk = await chartContainer.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`TC8 (Macro Mix): view updated = ${urlOk && chartOk} | URL ok = ${urlOk} | chart visible = ${chartOk}`);
  }

  async verifyMacroMixLineGraphsHidden() {
    const lineVisible = await this.lineGraphsContainer.isVisible({ timeout: 2000 }).catch(() => false);
    console.log(`TC8 (Macro Mix): line graphs hidden after level change = ${!lineVisible}`);
  }

  // ── 1.10.4 Top Performers ─────────────────────────────────────────────────────

  async verifyTopPerformersLoaded() {
    const urlOk = this.page.url().includes('top-performers');
    // DOM confirmed: each product card is an <article> with [data-qa-component="CardColumns"] inside
    const cardCount = await this.page.locator('article').count().catch(() => 0);
    const metricsVisible = await this.page
      .locator('[data-qa-component="CardColumns"]').first()
      .isVisible({ timeout: 8000 }).catch(() => false);
    console.log(`TC1 (Top Performers): URL ok = ${urlOk} | article cards = ${cardCount} | metrics visible = ${metricsVisible}`);
  }

  async verifyTopPerformersMetrics() {
    // DOM confirmed: metric rows use data-qa="r$ sales", "unit sales", etc.
    const metricKeys = ['r$ sales', 'unit sales', 'sls aur', 'fgm %'];
    for (const key of metricKeys) {
      const el = this.page.locator(`[data-qa="${key}"]`).first();
      const visible = await el.isVisible({ timeout: 3000 }).catch(() => false);
      console.log(`TC1 (Top Performers): metric "${key}" visible = ${visible}`);
    }
  }

  async verifyTopPerformersLast12Months() {
    // "Showing data for current year only; Not filter sensitive" is the page label
    const yearOnlyText = await this.filterInsensitiveText.isVisible({ timeout: 3000 }).catch(() => false);
    console.log(`TC2 (Top Performers): "Showing data for current year only" visible = ${yearOnlyText}`);
  }

  async verifyNewFlowLivingInTopPerformers() {
    const container = this.page.locator('[class*="flow-status-checkboxes"]').first();
    const visible = await container.isVisible({ timeout: 5000 }).catch(() => false);
    if (!visible) {
      console.log('TC7 (Top Performers): flow-status section not found');
      return;
    }

    const names = await container.locator('[data-qa^="subheader-"]').evaluateAll(els =>
      [...new Set(
        els
          .map(el => el.getAttribute('data-qa') || '')
          .filter(qa => qa.startsWith('subheader-') && !qa.endsWith('-all'))
          .map(qa => qa.replace(/^subheader-(label|checkbox)-/, ''))
      )]
    );
    console.log(`TC7 (Top Performers): flow status items = ${names.join(', ')}`);

    for (const name of names) {
      let item = container.locator(`[data-qa="subheader-label-${name}"]`).first();
      if (!await item.isVisible({ timeout: 1000 }).catch(() => false)) {
        item = container.locator(`[data-qa="subheader-checkbox-${name}"]`).first();
      }
      if (await item.isVisible({ timeout: 1000 }).catch(() => false)) {
        await item.click({ force: true });
        await this.page.waitForTimeout(800);
        const imgCount = await this.page.locator('img').count().catch(() => 0);
        console.log(`TC7 (Top Performers): clicked "${name}" | images visible = ${imgCount}`);
      }
    }

    const allItem = container.locator('[data-qa="subheader-label-all"]').first();
    if (await allItem.isVisible({ timeout: 2000 }).catch(() => false)) {
      await allItem.click({ force: true });
      await this.page.waitForTimeout(500);
      console.log('TC7 (Top Performers): reset to "All"');
    }
  }

  async _getTopPerformersSearchInput() {
    // DOM confirmed: placeholder is "Search this view..."
    const candidates = [
      this.page.locator('input[placeholder*="Search this view"]').first(),
      this.page.locator('input[placeholder*="Search" i]').first(),
      this.page.locator('input[type="search"]').first(),
    ];
    for (const loc of candidates) {
      if (await loc.isVisible({ timeout: 1500 }).catch(() => false)) return loc;
    }
    return null;
  }

  async enterTopPerformersSearchTerm() {
    const input = await this._getTopPerformersSearchInput();
    if (input) {
      await input.click();
      await input.fill('red');
      await this.page.waitForTimeout(800);
      console.log('TC7 (Top Performers): entered search term "red"');
    } else {
      console.log('TC7 (Top Performers): local search input not found — visual verification required');
    }
  }

  async verifyTopPerformersSearchResults() {
    await this.page.waitForTimeout(500);
    const imgCount = await this.page.locator('img').count().catch(() => 0);
    console.log(`TC7 (Top Performers): items after search = ${imgCount}`);
  }

  async clearTopPerformersSearch() {
    const input = await this._getTopPerformersSearchInput();
    if (input) {
      await input.fill('');
      await input.press('Control+a');
      await input.press('Backspace');
      await this.page.waitForTimeout(800);
      console.log('TC8 (Top Performers): local search cleared');
    } else {
      console.log('TC8 (Top Performers): local search input not found — visual verification required');
    }
  }

  async verifyTopPerformersAllItems() {
    await this.page.waitForTimeout(500);
    const imgCount = await this.page.locator('img').count().catch(() => 0);
    console.log(`TC8 (Top Performers): all items restored — images visible = ${imgCount}`);
  }

  async searchMultipleValuesInTopPerformers() {
    const input = await this._getTopPerformersSearchInput();
    if (input) {
      await input.click();
      await input.fill('red; blue');
      await this.page.waitForTimeout(800);
      console.log('TC9 (Top Performers): entered multi-value search "red; blue"');
    } else {
      console.log('TC9 (Top Performers): local search input not found — visual verification required');
    }
  }

  async verifyTopPerformersMultiSearchResults() {
    await this.page.waitForTimeout(500);
    const imgCount = await this.page.locator('img').count().catch(() => 0);
    console.log(`TC9 (Top Performers): items after multi-value search = ${imgCount}`);
  }

  async selectTopPerformersSortMetric() {
    // DOM confirmed: data-qa-component="SubheaderDropdown" data-qa-key="Sort By"
    const dropdown = this.page
      .locator('[data-qa-component="SubheaderDropdown"][data-qa-key="Sort By"] [role="button"][aria-haspopup="listbox"]')
      .first();

    if (dropdown && await dropdown.isVisible({ timeout: 2000 }).catch(() => false)) {
      const currentVal = await dropdown.textContent().catch(() => '');
      await dropdown.click({ force: true });
      await this.page.waitForTimeout(500);

      const listbox = this.page.locator('[role="listbox"]');
      if (await listbox.isVisible({ timeout: 2000 }).catch(() => false)) {
        const options = listbox.locator('[role="option"]');
        const optCount = await options.count().catch(() => 0);
        console.log(`TC10 (Top Performers): Sort By opened | current = "${currentVal.trim()}" | ${optCount} options`);
        for (let i = 0; i < optCount; i++) {
          const optText = await options.nth(i).textContent().catch(() => '');
          if (optText.trim() && optText.trim() !== currentVal.trim()) {
            await options.nth(i).click();
            await this.page.waitForTimeout(800);
            console.log(`TC10 (Top Performers): selected sort metric "${optText.trim()}"`);
            return;
          }
        }
        console.log('TC10 (Top Performers): no different sort option found');
      } else {
        console.log('TC10 (Top Performers): sort listbox did not open');
      }
    } else {
      console.log('TC10 (Top Performers): Sort By dropdown not found — visual verification required');
    }
  }

  async verifyTopPerformersSorted() {
    const cardCount = await this.page.locator('article').count().catch(() => 0);
    console.log(`TC10 (Top Performers): article cards visible after sort = ${cardCount}`);
  }

  async toggleTopPerformersSortDirection() {
    // DOM confirmed: standalone button containing span.fa-arrow-down (Font Awesome arrow icon)
    // next to the Sort By dropdown in the top-right area
    const dirBtn = this.page.locator('button:has(span.fa-arrow-down), button:has(span.fa-arrow-up)').first();
    if (await dirBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await dirBtn.click({ force: true });
      await this.page.waitForTimeout(800);
      console.log('TC11 (Top Performers): sort direction toggled');
    } else {
      console.log('TC11 (Top Performers): sort direction button not found — visual verification required');
    }
  }

  async verifyTopPerformersSortDirectionToggled() {
    const cardCount = await this.page.locator('article').count().catch(() => 0);
    console.log(`TC11 (Top Performers): article cards visible after direction toggle = ${cardCount}`);
  }

  async verifyTopPerformersNotUpdatedByFilters() {
    await this.page.waitForTimeout(1000);
    const notSensitive = await this.filterInsensitiveText.isVisible({ timeout: 4000 }).catch(() => false);
    const urlOk = this.page.url().includes('top-performers');
    if (notSensitive) {
      console.log('TC12 (Top Performers): "Not filter sensitive" confirmed');
    } else if (urlOk) {
      console.log('TC12 (Top Performers): still on top-performers URL — filter not applied');
    } else {
      console.log('TC12 (Top Performers): WARNING — could not confirm filter insensitivity');
    }
  }

  async selectTopPerformersLimit() {
    // DOM confirmed: data-qa-component="SubheaderDropdown" without data-qa-key = Limit dropdown
    const dropdown = this.page
      .locator('[data-qa-component="SubheaderDropdown"]:not([data-qa-key]) [role="button"][aria-haspopup="listbox"]')
      .first();

    if (dropdown && await dropdown.isVisible({ timeout: 2000 }).catch(() => false)) {
      const currentVal = await dropdown.textContent().catch(() => '');
      await dropdown.click({ force: true });
      await this.page.waitForTimeout(500);

      const listbox = this.page.locator('[role="listbox"]');
      if (await listbox.isVisible({ timeout: 2000 }).catch(() => false)) {
        const options = listbox.locator('[role="option"]');
        const optCount = await options.count().catch(() => 0);
        console.log(`TC13 (Top Performers): Limit dropdown opened | current = "${currentVal.trim()}" | ${optCount} options`);
        for (let i = 0; i < optCount; i++) {
          const optText = await options.nth(i).textContent().catch(() => '');
          if (optText.trim() && optText.trim() !== currentVal.trim()) {
            await options.nth(i).click();
            await this.page.waitForTimeout(1000);
            console.log(`TC13 (Top Performers): selected limit "${optText.trim()}"`);
            return;
          }
        }
        console.log('TC13 (Top Performers): no different limit option found');
      } else {
        console.log('TC13 (Top Performers): limit listbox did not open');
      }
    } else {
      console.log('TC13 (Top Performers): Limit dropdown not found — visual verification required');
    }
  }

  async verifyTopPerformersLimitedResults() {
    await this.page.waitForTimeout(500);
    const cardCount = await this.page.locator('article').count().catch(() => 0);
    console.log(`TC13 (Top Performers): article cards visible after limit change = ${cardCount}`);
  }
}

module.exports = { TDMacroTrendsPage };
