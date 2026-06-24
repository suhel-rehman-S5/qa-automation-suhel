'use strict';

const { CLIENT_ENV_MAP } = require('../environments');

function resolveClientCode(clientCode) {
  // Path 1: clientCode already known from scenario tag
  if (clientCode) return clientCode;

  // Path 2: reverse-lookup BASE_URL in CLIENT_ENV_MAP
  const baseUrl = (process.env.BASE_URL || '').replace(/[/#]+$/, '');
  if (baseUrl) {
    for (const [code, tiers] of Object.entries(CLIENT_ENV_MAP)) {
      for (const url of Object.values(tiers)) {
        if (url.replace(/[/#]+$/, '') === baseUrl) return code;
      }
    }
  }
  return null;
}

function loadEnvData(clientCode) {
  const client = resolveClientCode(clientCode);
  if (!client) {
    console.warn('[data-loader] Could not resolve client from tag or BASE_URL.');
    return {};
  }
  const clients = require('./clients');
  if (!clients[client]) {
    console.warn(`[data-loader] No data entry for client "${client}" in clients.js.`);
    return {};
  }
  return clients[client];
}

module.exports = { loadEnvData };
