const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { performAuthentication, authFile } = require('../../tests/utils/authHelper');
const environments = require('../../config/environments');

class CustomWorld extends World {
  async init() {
    this.envConfig = environments[process.env.ENV] || {};

    this.browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });

    // Temp context solely for authentication — closed immediately after
    const tempContext = await this.browser.newContext();
    const tempPage = await tempContext.newPage();
    await performAuthentication(tempPage);
    await tempPage.close();
    await tempContext.close();

    // Real context uses the saved session (storageState)
    this.context = await this.browser.newContext({ storageState: authFile, viewport: null });
    this.page = await this.context.newPage();
  }

  async close() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);
