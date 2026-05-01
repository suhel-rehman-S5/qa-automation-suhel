const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { performAuthentication, authFile } = require('../../tests/utils/authHelper');

class CustomWorld extends World {
  async init() {
    // Performs token injection login on first call; no-op on subsequent scenarios
    await performAuthentication();

    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext({ storageState: authFile });
    this.page = await this.context.newPage();
  }

  async close() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);
