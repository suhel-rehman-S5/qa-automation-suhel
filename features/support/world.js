const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { performAuthentication, authFile } = require('../../tests/utils/authHelper');

// Shared across all scenarios in a single run — launched once, closed in AfterAll
let _browser = null;
let _context = null;
let _page    = null;

async function closeSharedResources() {
  if (_page)    { try { await _page.close();    } catch {} _page    = null; }
  if (_context) { try { await _context.close(); } catch {} _context = null; }
  if (_browser) { try { await _browser.close(); } catch {} _browser = null; }
}

class CustomWorld extends World {
  async init() {
    if (!_browser || !_browser.isConnected()) {
      _browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });

      // Auth once per run
      const tempContext = await _browser.newContext();
      const tempPage = await tempContext.newPage();
      await performAuthentication(tempPage);
      await tempPage.close();
      await tempContext.close();

      _context = await _browser.newContext({ storageState: authFile, viewport: null });
      _page    = await _context.newPage();
    }

    this.browser = _browser;
    this.context = _context;
    this.page    = _page;
  }

  async close() {
    // no-op: shared resources are closed once in AfterAll
  }
}

setWorldConstructor(CustomWorld);
module.exports = { closeSharedResources };
