'use strict';
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const authFile = '.auth/loggedIn.json';
exports.authFile = authFile;

async function performAuthentication() {
  if (fs.existsSync(authFile)) {
    console.log('Reusing existing auth session...');
    return;
  }

  const baseUrl = process.env.BASE_URL;
  const accessToken = process.env.ACCESS_TOKEN;
  const accessTokenExpire = process.env.ACCESS_TOKEN_EXPIRE;

  if (!accessToken) {
    throw new Error(
      'ACCESS_TOKEN is not set. Add it to .env for local dev, ' +
      'or ensure globalSetup acquired it from GCP for CI.'
    );
  }
  if (!accessTokenExpire) {
    throw new Error(
      'ACCESS_TOKEN_EXPIRE is not set. Add the token expiry unix timestamp to .env.'
    );
  }

  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // App reads ?injectAccessToken and ?injectAccessTokenExpire on load,
  // stores the token in localStorage as access_token.
  const injectUrl =
    `${baseUrl}?injectAccessToken=${accessToken}` +
    `&injectAccessTokenExpire=${accessTokenExpire}`;

  console.log('Injecting access token via URL...');
  await page.goto(injectUrl);
  await context.storageState({ path: authFile });
  console.log('Auth session saved to:', authFile);

  await browser.close();
}

exports.performAuthentication = performAuthentication;
