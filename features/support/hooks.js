const { setWorldConstructor, World, Before, After, AfterStep, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { performAuthentication, authFile } = require('../../tests/utils/authHelper');

setDefaultTimeout(50000); // 50 seconds

// ✅ Extend Cucumber's World class so `this.attach` is properly inherited
class CustomWorld extends World {
  async init() {
    this.browser = await chromium.launch({ headless: true });
    // Create a temporary context and page for authentication
    const tempContext = await this.browser.newContext();
    const tempPage = await tempContext.newPage();
    // Ensure authentication is performed and user.json is created if needed
    await performAuthentication(tempPage);
    await tempPage.close();
    await tempContext.close();
    // Now create a context using the storage state
    this.context = await this.browser.newContext({ storageState: authFile });
    this.page = await this.context.newPage();
  }

  async close() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }
}

// ✅ Pass the class directly — not wrapped in a factory function
setWorldConstructor(CustomWorld);

Before(async function () {
  await this.init();
});

// ✅ Step-level screenshot on failure — uses buffer directly (no disk I/O needed)
AfterStep(async function ({ result }) {
  if (result.status === 'FAILED') {
    if (this.page) {
      console.log('AfterStep: Capturing screenshot for failed step...');
      try {
        const screenshot = await this.page.screenshot({ fullPage: true });
        await this.attach(screenshot, 'image/png');
        console.log('AfterStep: Screenshot attached successfully.');
      } catch (err) {
        console.error('AfterStep: Failed to capture screenshot:', err);
      }
    } else {
      console.warn('AfterStep: this.page is undefined, skipping screenshot.');
    }
  }
});

// ✅ Scenario-level screenshot on failure
After(async function ({ result }) {
  if (this.page) {
    console.log('After: Capturing screenshot for scenario...');
    try {
      const screenshot = await this.page.screenshot({ fullPage: true });
      await this.attach(screenshot, 'image/png');
      console.log('After: Screenshot attached successfully.');
    } catch (err) {
      console.error('After: Failed to capture screenshot:', err);
    }
  await this.close();
  } else {
    console.warn('After: this.page is undefined, skipping screenshot.');
  }
});