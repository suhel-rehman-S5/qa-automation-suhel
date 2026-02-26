const { setWorldConstructor, Before, After, AfterStep, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { performAuthentication, authFile } = require('../../tests/utils/authHelper');
const fs = require('fs');
const path = require('path');

setDefaultTimeout(50000); // 50 seconds

class CustomWorld {
  async init() {
    this.browser = await chromium.launch({ headless: false });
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

setWorldConstructor(function () {
  const world = new CustomWorld();
  return world;
});

Before(async function () {
  await this.init();
});


// Step-level screenshot on failure
AfterStep(async function ({ result }) {
  if (result.status === 'failed' && this.page) {
  console.log("Step Result: Adding screenshot if failed...");
    const screenshotPath = path.join('reports', `FAILED_STEP_${Date.now()}.png`);
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    if (this.attach) {
      const img = fs.readFileSync(screenshotPath);
      await this.attach(img, 'image/png');
    }
  }
});

// Scenario-level screenshot on failure
After(async function (scenario) {
  if (scenario.result && scenario.result.status === 'failed' && this.page) {
    console.log("Scenario Result: Adding screenshot if failed...");
    const screenshotPath = path.join('reports', `FAILED_SCENARIO_${Date.now()}.png`);
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    if (this.attach) {
      const img = fs.readFileSync(screenshotPath);
      await this.attach(img, 'image/png');
    }
  }
  await this.close();
});