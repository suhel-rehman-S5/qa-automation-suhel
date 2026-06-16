const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { performAuthentication, authFile } = require('../../tests/utils/authHelper');

// Browser is shared across all scenarios in a run — launched + auth once, closed in AfterAll.
// Each scenario gets its own context + page so state never leaks between scenarios.
let _browser = null;

async function closeSharedResources() {
  if (_browser) { try { await _browser.close(); } catch {} _browser = null; }
}

class CustomWorld extends World {
  async init() {
    if (!_browser || !_browser.isConnected()) {
      _browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });

      // Auth once per run
      const tempContext = await _browser.newContext();
      const tempPage = await tempContext.newPage();
      await performAuthentication(tempPage);
      await tempPage.close();
      await tempContext.close();
    }

    // Each scenario gets its own fresh context + page to avoid state pollution,
    // but reuses the shared browser so launch + auth only happen once per run.
    this.browser = _browser;
    this.context = await _browser.newContext({ storageState: authFile, viewport: null });
    this.page    = await this.context.newPage();
  }

  async close() {
    if (this.page)    await this.page.close();
    if (this.context) await this.context.close();
    // Browser stays alive — closed once in AfterAll
  }
}

setWorldConstructor(CustomWorld);
module.exports = { closeSharedResources };
