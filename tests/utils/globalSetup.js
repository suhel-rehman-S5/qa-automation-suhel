'use strict';

// Token acquisition flow:
//   Local:  if ACCESS_TOKEN in .env → use it directly (skip OCI)
//           if not → auto-fetch from OCI Vault using ~/.oci/config
//           clientCode is derived from the scenario tag (@trd, @bd etc.) by the Before hook
//   CI:     cred-helper Docker step sets ACCESS_TOKEN before tests run → fetchToken is a no-op

const fs = require('fs');
require('dotenv').config();


async function fetchToken(clientCode) {
  const source = process.env.CI ? '[CI]' : '[local]';
  const clientKey = clientCode ? clientCode.toUpperCase() : '';

  // Per-client token takes priority: TRD_ACCESS_TOKEN, BD_ACCESS_TOKEN, etc.
  const clientToken = clientKey && process.env[`${clientKey}_ACCESS_TOKEN`];
  const clientExpire = clientKey && process.env[`${clientKey}_ACCESS_TOKEN_EXPIRE`];

  if (clientToken) {
    process.env.ACCESS_TOKEN = clientToken;
    if (clientExpire) process.env.ACCESS_TOKEN_EXPIRE = clientExpire;
    console.log(`  [token] ${source} ${clientKey}_ACCESS_TOKEN loaded — skipping OCI fetch`);
    return;
  }

  if (process.env.ACCESS_TOKEN) {
    console.log(`  [token] ${source} ACCESS_TOKEN already set — skipping OCI fetch`);
    return;
  }

  const compartmentId = process.env.OCI_COMPARTMENT_ID;
  if (!compartmentId) throw new Error('OCI_COMPARTMENT_ID is not set in .env');
  if (!clientCode) throw new Error('Client code is required to fetch token (derived from scenario tag e.g. @trd)');

  const baseUrl = (process.env.BASE_URL || '').replace(/\/$/, '');
  if (!baseUrl) throw new Error('BASE_URL must be set before fetchToken is called');

  console.log(`  [token] ${source} Fetching from OCI Vault — client: "${clientCode}", url: ${baseUrl}`);

  try {
    const { ConfigFileAuthenticationDetailsProvider } = require('oci-common');
    const { SecretsClient } = require('oci-secrets');
    const { VaultsClient } = require('oci-vault');
    const { GetSecretBundleRequest } = require('oci-secrets/lib/request');
    const axios = require('axios');

    const authProvider = new ConfigFileAuthenticationDetailsProvider();
    const vaultsClient = new VaultsClient({ authenticationDetailsProvider: authProvider });
    const secretsClient = new SecretsClient({ authenticationDetailsProvider: authProvider });

    // Step 1 — find secret "{clientCode}-fusionauth" in OCI Vault
    const secretName = `${clientCode}-fusionauth`;
    console.log(`  [token] Looking up OCI secret: "${secretName}"`);

    const vaultsRes = await vaultsClient.listSecrets({
      compartmentId,
      lifecycleState: 'ACTIVE',
      name: secretName,
    });

    if (!vaultsRes.items.length) {
      throw new Error(`Secret "${secretName}" not found in compartment ${compartmentId}`);
    }

    // Step 2 — get secret contents
    const secretsRes = await secretsClient.getSecretBundle({
      secretId: vaultsRes.items[0].id,
      stage: GetSecretBundleRequest.Stage.Latest,
    });

    const content = Buffer.from(
      secretsRes.secretBundle.secretBundleContent.content, 'base64'
    ).toString('utf-8');

    const { api_entity_id, client_entity_id, client_entity_secret } = JSON.parse(content);
    console.log('  [token] OCI secret retrieved');

    // Step 3 — get FusionAuth URL from the app
    console.log(`  [token] Fetching FusionAuth URL from ${baseUrl}/asst/api/config/frontend`);
    const frontendRes = await axios.get(`${baseUrl}/asst/api/config/frontend`);
    const fusionauthUrl = frontendRes.data.auth.fusionauthUrl;
    console.log(`  [token] FusionAuth URL: ${fusionauthUrl}`);

    // Step 4 — exchange client credentials for access token
    const form = new FormData();
    form.append('client_id', client_entity_id);
    form.append('client_secret', client_entity_secret);
    form.append('grant_type', 'client_credentials');
    form.append('audience', api_entity_id);
    form.append('scope', `target-entity:${api_entity_id}`);

    const tokenRes = await axios.post(`${fusionauthUrl}/oauth2/token`, form);

    process.env.ACCESS_TOKEN = tokenRes.data.access_token;
    process.env.ACCESS_TOKEN_EXPIRE = String(Math.floor(Date.now() / 1000) + tokenRes.data.expires_in);

    console.log('  [token] Access token acquired successfully');
  } catch (err) {
    console.error('  [token] ERROR: Failed to acquire access token from OCI:', err.message);
    process.exit(1);
  }
}

async function globalSetup() {
  process.env.TEST_START_TIME = new Date().toISOString();
  console.log(`  [setup] Start time: ${process.env.TEST_START_TIME}`);
  console.log(`  [setup] ENV_TIER: ${process.env.ENV_TIER || 'qa (default)'}`);
  console.log(`  [setup] Running in: ${process.env.CI ? 'CI' : 'local'}`);
}

module.exports = { globalSetup, fetchToken };
