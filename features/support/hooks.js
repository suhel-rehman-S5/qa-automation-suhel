const { Before, After, AfterStep, setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(50000); // 50 seconds

Before(async function () {
  await this.init();
});

// Capture screenshot on each failed step
AfterStep(async function ({ result }) {
  if (result.status === 'FAILED' && this.page) {
    try {
      const screenshot = await this.page.screenshot({ fullPage: true });
      await this.attach(screenshot, 'image/png');
    } catch (err) {
      console.error('AfterStep: Failed to capture screenshot:', err);
    }
  }
});

// Capture final screenshot if scenario failed, then always close the browser
After(async function ({ result }) {
  if (result.status === 'FAILED' && this.page) {
    try {
      const screenshot = await this.page.screenshot({ fullPage: true });
      await this.attach(screenshot, 'image/png');
    } catch (err) {
      console.error('After: Failed to capture screenshot:', err);
    }
  }

  // Always close — must not be inside the if block
  await this.close();
});
