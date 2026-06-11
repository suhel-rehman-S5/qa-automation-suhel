'use strict';

// Runs once before all tests (called from BeforeAll hook).
//
// Token acquisition flow:
//   Local dev:  if ACCESS_TOKEN is in .env → use it directly
//               if not → auto-discover from OCI Vault using ~/.oci/config
//   CI:         cred-helper Docker step sets ACCESS_TOKEN before tests run
//               globalSetup sees it in env and uses it directly

const fs = require('fs');
require('dotenv').config();

const authStatePath = '.auth/loggedIn.json';
exports.authStatePath = authStatePath;

async function getTokenFromOci() {
  const { ConfigFileAuthenticationDetailsProvider } = require('oci-common');
  const { SecretsClient } = require('oci-secrets');
  const { VaultsClient } = require('oci-vault');
  const { GetSecretBundleRequest } = require('oci-secrets/lib/request');
  const axios = require('axios');

  const compartmentId = process.env.OCI_COMPARTMENT_ID;
  const clientEnv = process.env.CLIENT_ENV;
  const baseUrl = (process.env.BASE_URL || '').replace(/\/$/, '');

  if (!compartmentId) throw new Error('OCI_COMPARTMENT_ID is not set in .env');
  if (!clientEnv) throw new Error('CLIENT_ENV is not set in .env (e.g. trd, bdn)');
  if (!baseUrl) throw new Error('BASE_URL is not set in .env');

  // Uses ~/.oci/config for authentication
  const authProvider = new ConfigFileAuthenticationDetailsProvider();
  const vaultsClient = new VaultsClient({ authenticationDetailsProvider: authProvider });
  const secretsClient = new SecretsClient({ authenticationDetailsProvider: authProvider });

  // Step 1 — find secret "{clientEnv}-fusionauth" in OCI Vault
  const secretName = `${clientEnv}-fusionauth`;
  console.log(`Fetching OCI secret: ${secretName}`);

  const vaultsRes = await vaultsClient.listSecrets({
    compartmentId,
    lifecycleState: 'ACTIVE',
    name: secretName,
  });

  if (!vaultsRes.items.length) {
    throw new Error(`Secret "${secretName}" not found in compartment ${compartmentId}`);
  }

  // Step 2 — get the secret contents
  const secretsRes = await secretsClient.getSecretBundle({
    secretId: vaultsRes.items[0].id,
    stage: GetSecretBundleRequest.Stage.Latest,
  });

  const content = Buffer.from(
    secretsRes.secretBundle.secretBundleContent.content, 'base64'
  ).toString('utf-8');

  const { api_entity_id, client_entity_id, client_entity_secret } = JSON.parse(content);

  // Step 3 — get FusionAuth URL from the app itself
  const frontendRes = await axios.get(`${baseUrl}/asst/api/config/frontend`);
  const fusionauthUrl = frontendRes.data.auth.fusionauthUrl;

  // Step 4 — call FusionAuth to get the access token
  const form = new FormData();
  form.append('client_id', client_entity_id);
  form.append('client_secret', client_entity_secret);
  form.append('grant_type', 'client_credentials');
  form.append('audience', api_entity_id);
  form.append('scope', `target-entity:${api_entity_id}`);

  const tokenRes = await axios.post(`${fusionauthUrl}/oauth2/token`, form);

  const accessToken = tokenRes.data.access_token;
  // expires_in is in seconds — convert to unix ms timestamp
  const accessTokenExpire = String(Math.floor(Date.now() / 1000) + tokenRes.data.expires_in);

  return { accessToken, accessTokenExpire };
}

async function globalSetup() {
  process.env.TEST_START_TIME = new Date().toISOString();

  // Wipe saved browser state — forces a fresh login on every run
  fs.rmSync(authStatePath, { force: true });

  if (process.env.ACCESS_TOKEN) {
    // Token already set — either from .env (local) or CI cred-helper step
    console.log('Using ACCESS_TOKEN from environment');
    return;
  }

  // Token not set — auto-discover from OCI Vault (local dev without .env token)
  console.log('ACCESS_TOKEN not set — fetching from OCI Vault...');
  try {
    const { accessToken, accessTokenExpire } = await getTokenFromOci();
    process.env.ACCESS_TOKEN = accessToken;
    process.env.ACCESS_TOKEN_EXPIRE = accessTokenExpire;
    console.log('Access token acquired from OCI Vault');
  } catch (err) {
    console.error('Failed to acquire access token from OCI:', err.message);
    process.exit(1);
  }
}

module.exports = globalSetup;
