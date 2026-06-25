const { Before, BeforeAll, After, AfterStep, setDefaultTimeout } = require('@cucumber/cucumber');
const { CLIENT_ENV_MAP } = require('../../config/environments');
const { globalSetup, fetchToken } = require('../../tests/utils/globalSetup');
const { loadEnvData } = require('../../config/data/index');

setDefaultTimeout(50000); // 50 seconds

BeforeAll(async function () {
  console.log('\n========================================');
  console.log('  TEST RUN STARTING');
  console.log('========================================');
  await globalSetup();
});

// Lazy token init — fetches OCI token only once per run, on the first scenario
let tokenInitialized = false;
let activeClientCode = null;

async function initToken(clientCode) {
  if (tokenInitialized) {
    console.log(`  [token] Reusing token for "${clientCode}"`);
    return;
  }
  console.log(`  [token] Initialising for client "${clientCode}"...`);
  await fetchToken(clientCode);
  activeClientCode = clientCode;
  tokenInitialized = true;
}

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
  const scenarioName = scenario.pickle.name;
  const tags = scenario.pickle.tags.map(t => t.name.replace('@', ''));

  console.log('\n----------------------------------------');
  console.log(`  Scenario : ${scenarioName}`);
  console.log(`  Tags     : ${tags.map(t => '@' + t).join(' ') || '(none)'}`);

  // Find the client env tag — the one that matches a key in CLIENT_ENV_MAP
  const clientCode = tags.find(t => CLIENT_ENV_MAP[t]);
  const tier = process.env.ENV_TIER || 'qa';

  if (clientCode) {
    // Guard: catch accidental client mismatch mid-run
    if (activeClientCode && activeClientCode !== clientCode) {
      throw new Error(
        `Client mismatch: run started with "@${activeClientCode}" but scenario has "@${clientCode}". Run one client per execution.`
      );
    }

    const url = CLIENT_ENV_MAP[clientCode][tier];
    if (!url) throw new Error(`Unknown tier "${tier}" for client "${clientCode}". Valid tiers: qa, stage`);

    process.env.BASE_URL = url;
    console.log(`  Client   : ${clientCode}  |  Tier: ${tier}  |  URL: ${url}`);

    await initToken(clientCode);
  } else {
    if (!process.env.BASE_URL) {
      console.log('  [env] No client tag found — BASE_URL unchanged');
    }else {
      console.log(`Using existing BASE_URL: ${process.env.BASE_URL}`);
    }
  }

  console.log('----------------------------------------');
  this.testData = { ...loadEnvData(clientCode || null) };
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
