'use strict';

// Per-client auth session management.
//
// Sessions are saved to .auth/{clientCode}.json once and reused until
// the token expires. Run `node save-sessions.js` to create/refresh them.

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const AUTH_DIR = '.auth';

function getAuthFile(clientCode) {
  return path.join(AUTH_DIR, `${clientCode || 'session'}.json`);
}
exports.getAuthFile = getAuthFile;

function isSessionValid(clientCode) {
  const filePath = getAuthFile(clientCode);
  if (!fs.existsSync(filePath)) return false;

  const expire = parseInt(process.env.ACCESS_TOKEN_EXPIRE || '0', 10);
  if (!expire) return false;

  const remainingSec = expire - Math.floor(Date.now() / 1000);
  if (remainingSec <= 60) {
    console.log(`  [auth] Session for "${clientCode}" expires in ${remainingSec}s — will refresh`);
    return false;
  }

  console.log(`  [auth] Reusing saved session for "${clientCode}" (${Math.round(remainingSec / 60)} min remaining)`);
  return true;
}
exports.isSessionValid = isSessionValid;

async function saveSession(clientCode, baseUrl, accessToken, accessTokenExpire) {
  fs.mkdirSync(AUTH_DIR, { recursive: true });
  const authFile = getAuthFile(clientCode);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // URL class ensures query params land before the # in hash-routed apps (e.g. Boden)
  const urlObj = new URL(baseUrl);
  urlObj.searchParams.set('injectAccessToken', accessToken);
  urlObj.searchParams.set('injectAccessTokenExpire', accessTokenExpire);

  console.log(`[${clientCode}] Injecting token and saving session...`);
  await page.goto(urlObj.href);
  await page.waitForTimeout(2000);
  await context.storageState({ path: authFile });
  console.log(`[${clientCode}] Session saved → ${authFile}`);

  await browser.close();
}
exports.saveSession = saveSession;

async function performAuthentication(clientCode) {
  if (isSessionValid(clientCode)) return;

  const baseUrl = process.env.BASE_URL;
  const accessToken = process.env.ACCESS_TOKEN;
  const accessTokenExpire = process.env.ACCESS_TOKEN_EXPIRE;

  if (!accessToken) throw new Error('ACCESS_TOKEN is not set in .env');
  if (!accessTokenExpire) throw new Error('ACCESS_TOKEN_EXPIRE is not set in .env');

  await saveSession(clientCode, baseUrl, accessToken, accessTokenExpire);
}
exports.performAuthentication = performAuthentication;
