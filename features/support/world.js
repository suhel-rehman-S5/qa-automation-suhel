const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { performAuthentication, authFile } = require('../../tests/utils/authHelper');

class CustomWorld extends World {
  async init() {
    // Performs token injection login on first call; no-op on subsequent scenarios
    await performAuthentication();


    this.browser = await chromium.launch({ headless: !!process.env.CI, args: ['--start-maximized'] });
        this.context = await this.browser.newContext({ storageState: authFile, viewport: null });
    this.page = await this.context.newPage();
  }

  async close() {
    if (this.page) { try { await this.page.close(); } catch (_) {} }
    if (this.context) { try { await this.context.close(); } catch (_) {} }
    if (this.browser) { try { await this.browser.close(); } catch (_) {} }
    this.page = null;
    this.context = null;
    this.browser = null;
  }
}

setWorldConstructor(CustomWorld);
