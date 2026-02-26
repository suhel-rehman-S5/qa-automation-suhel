import { setWorldConstructor, Before, After } from '@cucumber/cucumber';
import { chromium } from 'playwright';

class CustomWorld {
  async init() {
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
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

After(async function () {
  await this.close();
});