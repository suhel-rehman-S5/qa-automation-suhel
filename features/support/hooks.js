const { Before, After, AfterAll, AfterStep, setDefaultTimeout } = require('@cucumber/cucumber');
const environments = require('../../config/environments');
const { closeSharedResources } = require('./world');

setDefaultTimeout(50000); // 50 seconds

async function captureScreenshot(world, label) {
  if (!world.page) return;
  try {
    const screenshot = await world.page.screenshot({ fullPage: true });
    await world.attach(screenshot, 'image/png');
  } catch (err) {
    console.error(`${label}: Failed to capture screenshot:`, err);
  }
}

Before({ timeout: 210000 }, async function (scenario) {
  const envTag = scenario.pickle.tags
    .map(t => t.name.replace('@', ''))
    .find(t => environments[t]);
  if (envTag) {
    process.env.BASE_URL = environments[envTag].baseUrl;
  }
  await this.init();
});

AfterStep(async function ({ pickleStep, result }) {
  if (result.status === 'FAILED') {
    await captureScreenshot(this, pickleStep.text);
  }

  // Uncomment below to capture screenshots for every step (all pass + fail).
  // Note: this embeds large base64 images in the JSON report and will cause
  // "Invalid string length" when generating the HTML report for large runs.
  // Only enable for short/targeted debugging sessions.
  // await captureScreenshot(this, pickleStep.text);
});

After(async function ({ result }) {
  if (result.status === 'FAILED') {
    await captureScreenshot(this, 'After - Failure');
  }
  // Close the per-scenario context + page; browser stays alive for the next scenario
  await this.close();
});

AfterAll(async function () {
  await closeSharedResources();
});
