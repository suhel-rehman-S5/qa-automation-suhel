const { Before, BeforeAll, After, AfterStep, setDefaultTimeout } = require('@cucumber/cucumber');
const environments = require('../../config/environments');
const globalSetup = require('../../tests/utils/globalSetup');

setDefaultTimeout(50000); // 50 seconds

// Runs once before all scenarios — acquires ACCESS_TOKEN from GCP if not in env
BeforeAll(async function () {
  await globalSetup();
});

async function captureScreenshot(world, label) {
  if (!world.page) return;
  try {
    const screenshot = await world.page.screenshot({ fullPage: true });
    await world.attach(screenshot, 'image/png');
  } catch (err) {
    console.error(`${label}: Failed to capture screenshot:`, err);
  }
}

Before(async function (scenario) {
  const envTag = scenario.pickle.tags
    .map(t => t.name.replace('@', ''))
    .find(t => environments[t]);
  if (envTag) {
    process.env.BASE_URL = environments[envTag].baseUrl;
  }
  await this.init();
});

AfterStep(async function ({ result }) {
  if (result.status === 'FAILED') {
    await captureScreenshot(this, 'AfterStep');
  }
});

After(async function () {
  await captureScreenshot(this, 'After');
  await this.close();
});
