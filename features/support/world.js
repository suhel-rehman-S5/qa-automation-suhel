const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { performAuthentication, getAuthFile } = require('../../tests/utils/authHelper');

class CustomWorld extends World {
  async init() {
    const clientCode = process.env.CURRENT_CLIENT_CODE || 'session';
    const authFile = getAuthFile(clientCode);

    // Creates the per-client session on first use; reuses it on subsequent scenarios
    await performAuthentication(clientCode);

    const isCI = !!process.env.CI;
    this.browser = await chromium.launch({ headless: isCI, args: isCI ? [] : ['--start-maximized'] });
    this.context = await this.browser.newContext({
      storageState: authFile,
      viewport: isCI ? { width: 1920, height: 1080 } : null,
    });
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
