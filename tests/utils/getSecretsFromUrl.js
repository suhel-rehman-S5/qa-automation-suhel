'use strict';

// CI-only module — auto-discovers FusionAuth credentials from GCP infrastructure.
//
// Required packages (install before using in CI):
//   npm install @google-cloud/compute @google-cloud/secret-manager axios
//
// How it works:
//   1. Lists all GCP load balancers (URL Maps) in the project
//   2. Walks each LB → Backend Service → Instance Group → VM instance
//   3. Reads VM metadata to find the instance serving BASE_URL
//   4. Constructs the Secret Manager secret name from VM metadata fields
//   5. Fetches FusionAuth credentials from Secret Manager
//   6. Calls FusionAuth /oauth2/token to get a bearer token

const projectId = process.env.GCP_PROJECT || 'YOUR_GCP_PROJECT_ID'; // update for your project
const deploymentUrl = (process.env.BASE_URL || '').replace(/\/$/, '');

async function getAccessTokenFromUrl() {
  const { UrlMapsClient, BackendServicesClient, InstanceGroupsClient, InstancesClient } =
    require('@google-cloud/compute');
  const { SecretManagerServiceClient } = require('@google-cloud/secret-manager');
  const axios = require('axios');

  const urlMapsClient = new UrlMapsClient({ projectId });
  const [urlMaps] = await urlMapsClient.list({ project: projectId });

  for (const urlMap of urlMaps) {
    if (!urlMap.name) continue;
    try {
      const meta = await resolveInstanceMetadata(urlMap, {
        BackendServicesClient, InstanceGroupsClient, InstancesClient,
      });
      if (meta && deploymentUrl.includes(meta.config.domain_asst)) {
        return await fetchBearerToken(meta, SecretManagerServiceClient, axios);
      }
    } catch (err) {
      console.error(`Skipping LB "${urlMap.name}":`, err.message);
    }
  }

  throw new Error(`No GCP instance matched deployment URL: ${deploymentUrl}`);
}

async function fetchBearerToken(meta, SecretManagerServiceClient, axios) {
  const secretClient = new SecretManagerServiceClient({ projectId, fallback: true });

  // Secret name convention: {data_layer}-{client}-fa  e.g. "torrid-qa-fa"
  // Confirm this naming with your infra/app team
  const secretName = `${meta.data_layer}-${meta.client}-fa`;

  const [secretRes] = await secretClient.accessSecretVersion({
    name: `projects/${projectId}/secrets/${secretName}/versions/latest`,
  });

  const {
    client_entity_id,
    client_entity_secret,
    api_entity_id,
    host: fusionauthHost,
  } = JSON.parse(secretRes.payload.data.toString('utf-8'));

  const client = new axios.Axios({ baseURL: fusionauthHost });
  const res = await client.post(
    '/oauth2/token',
    `grant_type=client_credentials&scope=target-entity:${api_entity_id}`,
    {
      auth: { username: client_entity_id, password: client_entity_secret },
      responseType: 'json',
    }
  );

  const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
  return data.access_token;
}

async function resolveInstanceMetadata(urlMap, { BackendServicesClient, InstanceGroupsClient, InstancesClient }) {
  const pathMatchers = urlMap.pathMatchers || [];
  if (!pathMatchers.length) return null;

  const backendService = lastSegment(pathMatchers[0].defaultService);
  if (!backendService) return null;

  const bsClient = new BackendServicesClient({ projectId });
  const [bsData] = await bsClient.get({ project: projectId, backendService });
  if (!bsData.backends?.length) return null;

  const instanceGroup = lastSegment(bsData.backends[0].group);
  const zone = lastSegment(bsData.backends[0].group, 3);

  const igClient = new InstanceGroupsClient({ projectId });
  const [instances] = await igClient.listInstances({ zone, instanceGroup, project: projectId });
  const firstInstance = lastSegment(instances[0]?.instance);
  if (!firstInstance) return null;

  const iClient = new InstancesClient({ projectId });
  const [instanceData] = await iClient.get({ project: projectId, instance: firstInstance, zone });
  if (!instanceData.metadata) return null;

  const find = (key) => instanceData.metadata.items?.find(i => i.key === key)?.value;

  return {
    config: JSON.parse(find('config') || '{}'),
    data_layer: find('data_layer') || '',
    client: find('client') || '',
    deployment: find('deployment') || '',
  };
}

function lastSegment(url, fromEnd = 1) {
  if (!url) return '';
  const parts = url.split('/');
  return parts[parts.length - fromEnd] || '';
}

module.exports = { getAccessTokenFromUrl };
