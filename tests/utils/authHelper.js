'use strict';

// Handles browser session creation via access token injection.
//
// The app reads ?injectAccessToken and ?injectAccessTokenExpire from the URL
// on load and stores the token in localStorage. We capture that browser state
// (localStorage + cookies) and save it to .auth/loggedIn.json so all scenarios
// can reuse the same authenticated session without re-injecting every time.

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const authFile = '.auth/loggedIn.json';
exports.authFile = authFile;

async function performAuthentication() {
  // Session already exists — reuse it (created once per run in BeforeAll)
  if (fs.existsSync(authFile)) {
    return;
  }

  const baseUrl = process.env.BASE_URL;
  const accessToken = process.env.ACCESS_TOKEN;
  const accessTokenExpire = process.env.ACCESS_TOKEN_EXPIRE;

  if (!accessToken) {
    throw new Error(
      'ACCESS_TOKEN is not set.\n' +
      '  Local dev: add ACCESS_TOKEN to your .env file\n' +
      '  CI: ensure GCP discovery succeeded in globalSetup'
    );
  }

  if (!accessTokenExpire) {
    throw new Error(
      'ACCESS_TOKEN_EXPIRE is not set.\n' +
      '  Local dev: add ACCESS_TOKEN_EXPIRE (unix seconds timestamp) to your .env file\n' +
      '  CI: ensure GCP discovery succeeded in globalSetup'
    );
  }

  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // App reads these query params on load and stores the token in localStorage
  const injectUrl =
    `${baseUrl}?injectAccessToken=${accessToken}` +
    `&injectAccessTokenExpire=${accessTokenExpire}`;

  console.log('Injecting access token via URL...');
  await page.goto(injectUrl);
  // await page.goto(injectUrl, { waitUntil: 'networkidle' });
  await context.storageState({ path: authFile });
  console.log('Auth session saved to', authFile);

  await browser.close();
}

exports.performAuthentication = performAuthentication;
