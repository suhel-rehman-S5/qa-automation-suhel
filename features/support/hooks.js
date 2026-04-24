const { Before, After, AfterStep, setDefaultTimeout } = require('@cucumber/cucumber');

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

Before(async function () {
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
