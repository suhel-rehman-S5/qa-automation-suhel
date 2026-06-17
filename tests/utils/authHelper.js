const fs = require('fs');
const path = require('path');
require('dotenv').config();

const authFile = `playwright/.auth/${process.env.ENV || 'user'}.json`;
exports.authFile = authFile;

function safeAuthPath() {
  // normalize in case of different separators or relative usage
  return path.join(process.cwd(), authFile);
}

const SESSION_MAX_AGE_MS = 8 * 60 * 60 * 1000; // 8 hours

function isSessionValid(authPath) {
  if (!fs.existsSync(authPath)) return false;
  const { mtimeMs } = fs.statSync(authPath);
  return Date.now() - mtimeMs < SESSION_MAX_AGE_MS;
}

async function performAuthentication(page) {
  const baseUrl  = process.env.BASE_URL;
  const email    = process.env.EMAIL;
  const password = Buffer.from(process.env.PASSWORD || '', 'base64').toString('utf8');

  const missing = [];
  if (!baseUrl)  missing.push('BASE_URL');
  if (!email)    missing.push('EMAIL');
  if (!password) missing.push('PASSWORD');
  if (missing.length > 0) {
    throw new Error(
      `Missing required env vars: ${missing.join(', ')}. ` +
      'Copy .env.example to .env and fill in the values.'
    );
  }

  const authPath = safeAuthPath();

  if (isSessionValid(authPath)) {
    console.log('Using existing auth session (less than 8 hours old)...');
    return authPath;
  }

  if (fs.existsSync(authPath)) {
    console.log('Existing session found but expired — re-authenticating...');
  } else {
    console.log('No session found. Logging in...');
  }

  // Ensure the auth directory exists
  fs.mkdirSync(path.dirname(authPath), { recursive: true });

  // 1. Navigate to the app
  await page.goto(baseUrl);

  // 2. Initial login screen
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('button', { name: 'Next' }).click();

  // 3. Google / Auth.io screen
  const googleEmail = email.split('@')[0]; // use the local part only
  await page.getByLabel('Enter your email').fill(googleEmail);
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByLabel('Enter your password').fill(password);
  await page.getByRole('button', { name: 'Next' }).click();

  // 4. Wait for the app to fully load — allow up to 3 minutes for 2MFA completion
  console.log('⏳ If prompted for 2FA/MFA, please complete it in the browser window now...');
  await page.locator("a[data-id='bottom-up'] label").waitFor({ state: 'visible', timeout: 180000 });

  // 5. Save session to disk
  await page.context().storageState({ path: authPath });
  console.log('Auth session saved successfully to:', authPath);

  return authPath;
}

exports.performAuthentication = performAuthentication;
