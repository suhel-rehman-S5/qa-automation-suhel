'use strict';
const fs = require('fs');
require('dotenv').config();

const authStatePath = '.auth/loggedIn.json';
exports.authStatePath = authStatePath;

async function globalSetup() {
  process.env.TEST_START_TIME = new Date().toISOString();

  // Always wipe saved browser state so every run starts with a fresh session
  fs.rmSync(authStatePath, { force: true });

  if (!process.env.ACCESS_TOKEN) {
    // CI path: no token in env — auto-discover from GCP Secret Manager
    console.log('ACCESS_TOKEN not set — attempting GCP auto-discovery...');
    try {
      const { getAccessTokenFromUrl } = require('./getSecretsFromUrl');
      const token = await getAccessTokenFromUrl();
      if (!token) throw new Error('GCP discovery returned an empty token');
      process.env.ACCESS_TOKEN = token;
      console.log('Access token acquired from GCP Secret Manager.');
    } catch (err) {
      console.error('Failed to acquire access token from GCP:', err.message);
      process.exit(1);
    }
  } else {
    console.log('Using ACCESS_TOKEN from environment.');
  }
}

module.exports = globalSetup;
