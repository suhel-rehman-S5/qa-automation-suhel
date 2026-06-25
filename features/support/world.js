const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { performAuthentication, authFile } = require('../../tests/utils/authHelper');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.testData = {};
  }

  async init() {
    // Performs token injection login on first call; no-op on subsequent scenarios
    await performAuthentication();


    const isCI = !!process.env.CI;
    this.browser = await chromium.launch({ headless: isCI, args: isCI ? [] : ['--start-maximized'] });
    this.context = await this.browser.newContext({ storageState: authFile, viewport: isCI ? { width: 1920, height: 1080 } : null, });
    this.page = await this.context.newPage();
  }

  async close() {
    if (this.page) { try { await this.page.close(); } catch { /* ignore */ } }
    if (this.context) { try { await this.context.close(); } catch { /* ignore */ } }
    if (this.browser) { try { await this.browser.close(); } catch { /* ignore */ } }
    this.page = null;
    this.context = null;
    this.browser = null;
  }
}

setWorldConstructor(CustomWorld);
