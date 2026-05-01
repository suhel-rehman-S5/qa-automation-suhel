# E2E Authentication Blueprint (S5 / FusionAuth + GCP Pattern)

This file captures the complete authentication implementation from the `assortmentui` e2e-test project.
Share this file with Claude in the target project and say:
**"Implement the same e2e auth pattern described in this blueprint file."**

---

## Overview

Authentication uses **FusionAuth OAuth2 client_credentials (M2M)** flow.
The bearer token is injected into the browser via a special URL query parameter (`?injectAccessToken=`).
Playwright then saves the resulting browser storage state to `.auth/loggedIn.json` and all test projects reuse it.

---

## Token Acquisition — Two Paths

### Path A: Manual (local dev)
Set env vars or a `config/local.json` file:
```
ACCESS_TOKEN=<bearer token>
ACCESS_TOKEN_EXPIRE=<unix timestamp>
DEPLOYMENT_URL=https://your-app-url.com
```

### Path B: Auto-discovery via GCP (CI / no local config)
When `accessToken` is empty in config, `getAccessTokenFromUrl()` runs:
1. Lists GCP load balancers via `UrlMapsClient` in the GCP project
2. Matches `deploymentUrl` to the right instance by reading `domain_asst` from VM metadata
3. Traverses: **URL Map → Backend Service → Instance Group → VM Instance**
4. Reads VM instance metadata fields: `config` (JSON), `data_layer`, `client`, `deployment`
5. Constructs secret name: `{data_layer}-{client}-fa`
6. Fetches credentials from **GCP Secret Manager** (fields: `client_entity_id`, `client_entity_secret`, `api_entity_id`, optionally `host`)
7. Calls FusionAuth: `POST /oauth2/token` with `grant_type=client_credentials&scope=target-entity:{apiEntityId}`
   - Basic Auth: `username=client_entity_id`, `password=client_entity_secret`
8. Returns `access_token` from the response

### CI Shell Script (`e2e.sh`) Token Path
In CI the shell script calls `access_token.js` directly:
```bash
ACCESS_TOKEN=$(SECRET_PROJECT="${DEPLOYMENT_PROJECT}" SECRET_NAME="${DEPLOYMENT_ID}-fa" node ./access_token.js)
```
Required args: `--deployment-url`, `--deployment-id`, `--deployment-project`

---

## File Structure to Create

```
e2e-test/
├── .auth/
│   └── .gitkeep                        # Playwright saves loggedIn.json here (gitignored)
├── .store/
│   └── .gitkeep                        # Runtime store for environment config
├── config/
│   ├── default.json                    # Default config (all nulls)
│   ├── custom-environment-variables.json  # Maps env vars to config keys
│   └── test.config.ts                  # App-specific URL config
├── src/
│   ├── login.setup.ts                  # Playwright setup project — performs browser login
│   ├── log.ts                          # Logger (bunyan)
│   ├── fixtures/
│   │   └── defaultFixture.ts           # Custom Playwright fixtures (authdPage, etc.)
│   ├── utils/
│   │   ├── globalSetup.ts              # Runs before all tests — gets access token
│   │   ├── getSecretsFromUrl.ts        # GCP auto-discovery + FusionAuth token fetch
│   │   ├── getEnvironmentConfig.ts     # Fetches isClientFacing from app API
│   │   ├── appTypes.ts                 # AppType definitions + scope cookie map
│   │   └── service.ts                  # Axios instance with cookie jar
│   └── e2e/features/login/
│       └── login.ts                    # ensureLoggedIn + ensureAsstHasScope + LoginManager
├── access_token.js                     # Standalone Node script for CI token fetch
├── playwright.config.ts                # Playwright config with projects + storageState
├── package.json
└── e2e.sh                              # CI entrypoint shell script
```

---

## Key Source Files (full content)

### `config/default.json`
```json
{
  "deploymentUrl": null,
  "accessToken": null,
  "accessTokenExpire": null,
  "paths": {
    "confDefn": "/asst/api/uidefn/uiconfig",
    "scope": "/asst/api/assortment/Assortment/scope",
    "configApi": "/asst/api/uidefn/config/Assortment/"
  },
  "audience": null,
  "targetApi": null,
  "compareSnapshots": false
}
```
> **Adapt for your project**: update the `paths` values to match your app's API routes.

### `config/custom-environment-variables.json`
```json
{
  "deploymentUrl": "DEPLOYMENT_URL",
  "accessToken": "ACCESS_TOKEN",
  "accessTokenExpire": "ACCESS_TOKEN_EXPIRE",
  "compareSnapshots": "COMPARE_SNAPSHOTS"
}
```

---

### `access_token.js` (CI standalone script)
```js
'use strict';
const { SecretManagerServiceClient } = require('@google-cloud/secret-manager').v1;
const axios = require('axios');

async function main() {
  try {
    const secretProject = process.env['SECRET_PROJECT'];
    const secretName = process.env['SECRET_NAME'];

    const secretmanagerClient = new SecretManagerServiceClient();
    const secretRes = await secretmanagerClient.accessSecretVersion({
      name: `projects/${secretProject}/secrets/${secretName}/versions/latest`
    });
    const {
      client_entity_id: clientEntityId,
      client_entity_secret: clientEntitySecret,
      api_entity_id: apiEntityId,
      host: fusionauthHost
    } = JSON.parse(secretRes[0].payload.data.toString('utf-8'));

    const client = new axios.Axios({ baseURL: fusionauthHost });
    const tokenRes = await client.post(
      '/oauth2/token',
      `grant_type=client_credentials&scope=target-entity:${apiEntityId}`,
      {
        auth: { username: clientEntityId, password: clientEntitySecret },
        responseType: 'json',
      }
    );
    const json = JSON.parse(tokenRes.data);
    process.stdout.write(json.access_token);
  } catch (e) {
    process.stderr.write(e.toString());
    process.stderr.write('\n');
    process.exitCode = 1;
  }
}
main();
```

---

### `src/utils/getSecretsFromUrl.ts` (GCP auto-discovery)
```ts
import { BackendServicesClient, InstanceGroupsClient, InstancesClient, UrlMapsClient } from '@google-cloud/compute';
import { SecretManagerServiceClient } from '@google-cloud/secret-manager';
import { google } from '@google-cloud/compute/build/protos/protos';
import { head, isEmpty } from 'lodash';
import nodeConfig from 'config';
import axios from 'axios';

const rootUrl = `${nodeConfig.get('deploymentUrl')}/`;
const projectId = process.env.PROJECT || 's5-uber-uberdev-31765cb8'; // CHANGE THIS for your GCP project

interface S5InstanceConfig {
  domain_asst: string;
  psql_instance: string;
  fa: { api_entity_id: string; client_id: string; host: string };
}
interface S5InstanceMetadata {
  data_layer: string;
  client: string;
  deployment: string;
  config: S5InstanceConfig;
}

export async function getAccessTokenFromUrl() {
  const urlMapsClient = new UrlMapsClient({ projectId });
  urlMapsClient.initialize();
  const [healthChecks] = await urlMapsClient.list({ project: projectId });
  const results: S5InstanceMetadata[] = [];
  for (const check of healthChecks) {
    const lbName = check.name;
    try {
      if (lbName && typeof lbName === 'string') {
        const info = await getS5MetadataFromUrlMap(check);
        if (info) {
          if (rootUrl.includes(info.config.domain_asst)) {
            return await getBearerToken(info);
          }
          results.push(info);
        }
      }
    } catch (error) {
      console.error(`Error processing load balancer ${lbName}:`, error);
    }
  }
}

const getBearerToken = async (meta: S5InstanceMetadata) => {
  const secretmanagerClient = new SecretManagerServiceClient({ projectId, fallback: true });
  const secretName = `${meta.data_layer}-${meta.client}-fa`;
  const secretRes = await secretmanagerClient.accessSecretVersion({
    name: `projects/${projectId}/secrets/${secretName}/versions/latest`,
  });
  const { client_entity_id: clientEntityId, client_entity_secret: clientEntitySecret, api_entity_id: apiEntityId } =
    // @ts-ignore
    JSON.parse(secretRes[0].payload.data.toString('utf-8'));

  const client = new axios.Axios({ baseURL: meta.config.fa.host });
  const tokenRes = await client.post(
    '/oauth2/token',
    `grant_type=client_credentials&scope=target-entity:${apiEntityId}`,
    { auth: { username: clientEntityId, password: clientEntitySecret }, responseType: 'json' }
  );
  const accessToken: string = typeof tokenRes.data === 'string'
    ? JSON.parse(tokenRes.data).access_token
    : tokenRes.data.access_token;
  return accessToken;
};

function getRouteElement(url: string | undefined | null, negativeIndex: number = 1): string {
  if (!url) return '';
  const pathSegments = url.split('/');
  if (pathSegments.length === 0 || (pathSegments.length === 1 && pathSegments[0] === '')) return '';
  return pathSegments[pathSegments.length - negativeIndex];
}

async function getS5MetadataFromUrlMap(urlMap: google.cloud.compute.v1.IUrlMap): Promise<S5InstanceMetadata | undefined> {
  const pathMatchers = urlMap.pathMatchers || [];
  if (!isEmpty(pathMatchers)) {
    const firstPathMatcher = pathMatchers[0].defaultService || 'No default service';
    const backendService = getRouteElement(firstPathMatcher);
    if (backendService) {
      const backendServiceClient = new BackendServicesClient({ projectId });
      const [backendServiceData] = await backendServiceClient.get({ project: projectId, backendService });
      if (!backendServiceData.backends || isEmpty(backendServiceData.backends)) return;
      const instanceGroup = getRouteElement(backendServiceData.backends[0].group);
      const zone = getRouteElement(backendServiceData.backends[0].group, 3);
      const instanceGroupClient = new InstanceGroupsClient({ projectId });
      const [instanceGroupData] = await instanceGroupClient.listInstances({ zone, instanceGroup, project: projectId });
      const firstInstance = getRouteElement(head(instanceGroupData)?.instance);
      if (firstInstance) {
        const instanceClient = new InstancesClient({ projectId });
        const [instanceData] = await instanceClient.get({ project: projectId, instance: firstInstance, zone });
        if (instanceData.metadata) {
          const s5InstanceConfig = JSON.parse(findMetadataValue(instanceData.metadata, 'config') || '{}');
          return {
            config: s5InstanceConfig,
            data_layer: findMetadataValue(instanceData.metadata, 'data_layer') || '',
            client: findMetadataValue(instanceData.metadata, 'client') || '',
            deployment: findMetadataValue(instanceData.metadata, 'deployment') || '',
          };
        }
      }
    }
  }
}

const findMetadataValue = (md: google.cloud.compute.v1.IMetadata, key: string): string | undefined =>
  md.items?.find((i) => i.key === key)?.value || undefined;
```

---

### `src/utils/globalSetup.ts`
```ts
import { FullConfig } from '@playwright/test';
import fs from 'fs';
import { getAccessTokenFromUrl } from './getSecretsFromUrl';
import nodeConfig from 'config';
import { isEmpty } from 'lodash';
import { isAxiosError } from 'axios';

export const accessToken: string = nodeConfig.get('accessToken');
export const accessTokenExpire: string = nodeConfig.get('accessTokenExpire');
export const browserStatePath = '.auth/loggedIn.json';

async function globalSetup(_config: FullConfig) {
  try {
    process.env.TEST_START_TIME = new Date().toISOString();
    // wipe state so we always get a fresh one at test run start
    fs.rmSync(browserStatePath, { force: true });

    if (isEmpty(accessToken)) {
      // Auto-discover token from GCP
      const maybeNewAccessToken = await getAccessTokenFromUrl();
      if (maybeNewAccessToken) {
        process.env.ACCESS_TOKEN = maybeNewAccessToken;
      }
    } else {
      process.env.ACCESS_TOKEN = accessToken;
      process.env.ACCESS_TOKEN_EXPIRE = accessTokenExpire;
    }
  } catch (error: any) {
    if (isAxiosError(error) || isAxiosError(error?.cause)) {
      const responseStatus = error?.response?.status ?? error?.cause.response?.status;
      if (responseStatus === 401) {
        console.error('💀 401 Getting resources, your bearer token may be stale');
        process.exit(1);
      }
    } else {
      console.error(error);
    }
    throw error;
  }
}

export default globalSetup;
```

---

### `src/login.setup.ts`
```ts
import { test as setup } from '@playwright/test';
import fs from 'fs';
import nodeConfig from 'config';
import { isEmpty, isNil } from 'lodash';
import test from './fixtures/defaultFixture';
import { browserStatePath } from './utils/globalSetup';

setup('ensure logged in', async ({ page }) => {
  const accessToken = process.env.ACCESS_TOKEN;
  const accessTokenExpire = process.env.ACCESS_TOKEN_EXPIRE;

  if (fs.existsSync(browserStatePath)) {
    return; // already have a valid state
  }

  if (isNil(accessToken) || isEmpty(accessToken)) {
    console.error('💀 Missing access token, cannot continue test run');
    test.fail(true, '💀 Missing access token, cannot continue test run');
    process.kill(process.ppid, 'SIGINT');
    process.exit(1);
  }

  if (isNil(accessTokenExpire) || isEmpty(accessTokenExpire)) {
    console.error('💀 Missing access token expiration, cannot continue test run');
    test.fail(true, '💀 Missing access token expiration, cannot continue test run');
    process.kill(process.ppid, 'SIGINT');
    process.exit(1);
  }

  const deploymentUrl = nodeConfig.get<string>('deploymentUrl');
  // The app reads this URL param and stores the token in localStorage as `access_token`
  const injectUrl = `${deploymentUrl}?injectAccessToken=${accessToken}&injectAccessTokenExpire=${accessTokenExpire}`;
  console.log('logging in to:', injectUrl);
  await page.goto(injectUrl);
  await page.context().storageState({ path: browserStatePath });
});
```

---

### `src/e2e/features/login/login.ts` (LoginManager + scope setup)
```ts
import nodeConfig from 'config';
import { isEmpty, isNil, merge } from 'lodash';
import axiosInstance from '../../../../src/utils/service';
import { Page } from 'playwright';
import fs from 'fs';
import { browserStatePath } from '../../../utils/globalSetup';
import test from '../../../fixtures/defaultFixture';
import { AppType, scopeToCookieMap } from '../../../utils/appTypes';

type PwOrigin = {
  origin: string;
  localStorage: Array<{ name: string; value: string }>;
};

type PwCookie = {
  name: string; value: string; domain: string; path: string;
  expires: number; httpOnly: boolean; secure: boolean; sameSite: 'Strict' | 'Lax' | 'None';
};

async function ensureLoggedIn(page: Page, origins: Array<PwOrigin>): Promise<void> {
  const accessToken = process.env.ACCESS_TOKEN!;
  if (fs.existsSync(browserStatePath)) return;

  const deploymentUrl = nodeConfig.get<string>('deploymentUrl');
  for (const origin of origins) {
    if (origin.origin === deploymentUrl) {
      for (const field of origin.localStorage) {
        if (field.name === 'access_token') return; // already logged in
      }
    }
  }

  if (isNil(accessToken) || isEmpty(accessToken)) {
    test.fail(true, '💀 Missing access token');
    process.kill(process.ppid, 'SIGINT');
    process.exit(1);
  }

  const injectUrl = `${deploymentUrl}?injectAccessToken=${accessToken}`;
  await page.goto(injectUrl);
  await page.context().storageState({ path: browserStatePath });
}

export async function ensureAsstHasScope(page: Page, appType: AppType | undefined): Promise<void> {
  if (!appType) return;
  const context = page.context();
  const storageState = await context.storageState();
  const cookies: Array<PwCookie> = storageState.cookies;
  const deploymentUrl = nodeConfig.get<string>('deploymentUrl');

  for (const cookie of cookies) {
    const scopeCookiePresent = scopeToCookieMap[appType] === cookie.name;
    if (deploymentUrl.includes(cookie.domain) && scopeCookiePresent) return;
  }

  const scopeUrl = `${nodeConfig.get('deploymentUrl')}/asst/api/assortment/${appType}/scope`;
  const accessToken = process.env.ACCESS_TOKEN!;

  const stubResponse = await axiosInstance
    .get(`${scopeUrl}/stub`, { headers: { Authorization: `Bearer ${accessToken}` } })
    .catch((err) => {
      test.fail(true, '💀 Failed getting stubs');
      process.kill(process.ppid, 'SIGINT');
      process.exit(1);
    });

  const stubParams = stubResponse?.data.data.scope.params;
  const stub = merge(stubParams, { appName: appType });

  const response = await axiosInstance
    .post(scopeUrl, stub, {
      headers: { 'content-type': 'application/json;charset=UTF-8', authorization: `Bearer ${accessToken}` },
    })
    .catch((err) => {
      test.fail(true, '💀 Failed making a scope');
      process.kill(process.ppid, 'SIGINT');
      process.exit(1);
    });

  const parsedUrl = new URL(nodeConfig.get<string>('deploymentUrl')); // adapt appUrl if needed
  const domain = parsedUrl.hostname;
  const cookieJar = response?.config?.jar;

  if (!isNil(cookieJar)) {
    const resCookies = (cookieJar as any).store.idx[domain]['/'];
    const scopeKey = appType === 'Assortment' ? 'assortment_scope_id' : 'tdanalysis_scope_id';
    const scopeIdCookie = resCookies[scopeKey].value;
    await context.addCookies([{ name: scopeKey, value: scopeIdCookie, domain, path: '/' }]);
  }

  await context.storageState({ path: browserStatePath });
}

async function initializePage(page: Page): Promise<void> {
  const storageState = await page.context().storageState();
  await ensureLoggedIn(page, storageState.origins);
}

export abstract class LoginManager {
  public static async loginOnce(page: Page): Promise<void> {
    try {
      await initializePage(page);
    } catch (error) {
      console.error('An issue occurred during M2M login:', error);
      throw error;
    }
  }
}
```

---

### `src/fixtures/defaultFixture.ts` (custom Playwright fixtures)
```ts
import base from '@playwright/test';
import type { Page } from 'playwright';
import { LoginManager } from '../e2e/features/login/login';
import { browserStatePath } from '../utils/globalSetup';

interface WorkerFixtures {
  authdPage: Page;
}

const testWithCustomFixtures = base.extend<{}, WorkerFixtures>({
  authdPage: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ storageState: browserStatePath });
      const page = await context.newPage();
      await LoginManager.loginOnce(page);
      await use(page);
      await context.close();
    },
    { scope: 'worker' },
  ],
});

export const { expect, describe } = testWithCustomFixtures;
export default testWithCustomFixtures;
```

---

### `playwright.config.ts` (core structure)
```ts
import type { PlaywrightTestConfig } from '@playwright/test';

process.env['NODE_CONFIG_DIR'] = `${__dirname}/config`;

const config: PlaywrightTestConfig = {
  workers: 1,
  globalSetup: require.resolve('./src/utils/globalSetup'),
  use: {
    headless: process.env.CI ? true : false,
    viewport: { width: 1366, height: 768 },
    video: 'on-first-retry',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'login',
      testMatch: '**/*.setup.ts',
    },
    {
      name: 'your-project-name',         // CHANGE THIS
      use: {
        browserName: 'chromium',
        storageState: '.auth/loggedIn.json',
      },
      dependencies: ['login'],
      retries: 2,
    },
  ],
};

export default config;
```

---

## NPM Dependencies Required

```json
{
  "dependencies": {
    "@google-cloud/compute": "4.4.0",
    "@google-cloud/secret-manager": "5.4.0",
    "axios": "^1.12.2",
    "axios-cookiejar-support": "4.0.7",
    "bunyan": "1.8.15",
    "@types/bunyan": "1.8.7",
    "config": "4.4.1",
    "lodash": "^4.17.21",
    "tough-cookie": "4.0.0",
    "@types/tough-cookie": "4.0.1",
    "ts-node": "9.1.1"
  },
  "devDependencies": {
    "@playwright/test": "1.55.1",
    "playwright": "1.55.1",
    "@types/node": "20.17.10"
  },
  "engines": {
    "node": ">=24",
    "pnpm": ">=10"
  }
}
```

---

## `.gitignore` entries needed
```
.auth/loggedIn.json
.store/store.json
config/local.json
```

---

## How the Token Injection Works (App-side requirement)

The S5 application reads `?injectAccessToken=` and `?injectAccessTokenExpire=` from the URL on page load and stores them as `access_token` in `localStorage`. **Your target app must implement the same URL param injection logic** for this auth pattern to work. Confirm this with the app team before implementing.

---

## GCP Secret Manager Secret Format

The secret (e.g. `{data_layer}-{client}-fa`) must be a JSON object with these fields:
```json
{
  "client_entity_id": "...",
  "client_entity_secret": "...",
  "api_entity_id": "...",
  "host": "https://your-fusionauth-host.com"
}
```

---

## Things to Adapt for the Target Project

| Item | Current value | Action |
|------|--------------|--------|
| `projectId` in `getSecretsFromUrl.ts` | `s5-uber-uberdev-31765cb8` | Change to target GCP project |
| `domain_asst` field in VM metadata | S5-specific | Confirm the metadata key used by target app |
| Secret naming convention | `{data_layer}-{client}-fa` | Confirm with target app team |
| Token injection URL param | `?injectAccessToken=` | Confirm target app supports this |
| API paths in `default.json` | `/asst/api/...` | Update to target app API routes |
| Scope cookie names | `assortment_scope_id`, `tdanalysis_scope_id` | Update or remove if not needed |
| AppType values | Assortment, TDAnalysis, etc. | Update to match target app |
