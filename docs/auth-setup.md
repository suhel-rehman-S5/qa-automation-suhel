# E2E Authentication Setup

This project uses **FusionAuth M2M (machine-to-machine) OAuth2** — not email/password UI login.
A bearer token is injected into the browser via a URL query parameter, and the resulting
browser storage state is reused across all test scenarios.

---

## How It Works — Overview

```
Local Dev                              CI
─────────────────────                  ──────────────────────────────────────
ACCESS_TOKEN in .env        OR         GCP Secret Manager → FusionAuth token
        │                                        │
        └──────────────┬──────────────────────────┘
                       ▼
           globalSetup sets process.env.ACCESS_TOKEN
                       │
                       ▼
         Browser visits:
         BASE_URL?injectAccessToken=<token>&injectAccessTokenExpire=<expiry>
         App stores token in localStorage
                       │
                       ▼
         Playwright saves .auth/loggedIn.json
                       │
                       ▼
         All scenarios load storageState from .auth/loggedIn.json
```

---

## File Structure

```
Playwright_Automation/
├── .auth/
│   ├── .gitkeep              # Keeps dir in git; loggedIn.json is gitignored
│   └── loggedIn.json         # Generated at runtime — never commit this
├── config/
│   ├── default.json          # Null defaults for deploymentUrl, accessToken, accessTokenExpire
│   ├── custom-environment-variables.json  # Maps env vars → config keys
│   └── environments.js       # Multi-environment base URLs (trd-qa, bdn-qa, etc.)
├── tests/
│   └── utils/
│       ├── globalSetup.js    # Runs once — acquires ACCESS_TOKEN (env or GCP)
│       ├── getSecretsFromUrl.js  # CI only — GCP auto-discovery + FusionAuth call
│       └── authHelper.js     # Performs browser token injection, saves session
└── features/
    └── support/
        ├── hooks.js          # BeforeAll calls globalSetup; Before calls world.init()
        └── world.js          # Loads .auth/loggedIn.json as browser storageState
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `BASE_URL` | Yes | App URL e.g. `https://qa.torrid.oci.s5stratos.com/` |
| `ACCESS_TOKEN` | Local dev | FusionAuth bearer token — skip for CI (auto-discovered) |
| `ACCESS_TOKEN_EXPIRE` | Local dev | Token expiry as unix timestamp in ms |
| `GCP_PROJECT` | CI | GCP project ID where secrets live |

Copy `.env.example` to `.env` and fill in values for local dev. Never commit `.env`.

---

## Local Dev Setup

1. Get `ACCESS_TOKEN` and `ACCESS_TOKEN_EXPIRE` from your infra/app team or the FusionAuth admin UI.

2. Add them to `.env`:
   ```
   BASE_URL=https://qa.torrid.oci.s5stratos.com/
   ACCESS_TOKEN=eyJhbGciOiJSUzI1NiIs...
   ACCESS_TOKEN_EXPIRE=1746000000000
   ```

3. Run tests:
   ```bash
   npm test
   ```

On the first scenario, the browser visits `BASE_URL?injectAccessToken=...`, saves the session,
and all subsequent scenarios reuse it. No re-login happens during the same run.

---

## CI Flow — Detailed

The CI runner has no `ACCESS_TOKEN` in its environment. Instead, it auto-discovers
credentials from GCP infrastructure before any test runs.

### Step-by-step

```
1. BeforeAll hook fires
        │
        ▼
2. globalSetup() — sees ACCESS_TOKEN is empty → calls getAccessTokenFromUrl()
        │
        ▼
3. Lists all GCP Load Balancers in the project
   (UrlMapsClient.list)
        │
        ▼
4. For each Load Balancer, walks the chain:
   URL Map → Backend Service → Instance Group → VM Instance
        │
        ▼
5. Reads VM instance metadata:
   ┌─────────────────────────────────────────────────┐
   │  config.domain_asst  →  matched against BASE_URL │
   │  data_layer          →  e.g. "torrid"            │
   │  client              →  e.g. "qa"                │
   └─────────────────────────────────────────────────┘
        │
        ▼
6. Constructs GCP secret name:
   "{data_layer}-{client}-fa"   →   e.g. "torrid-qa-fa"
        │
        ▼
7. Fetches secret from GCP Secret Manager
   Returns JSON:
   {
     "client_entity_id":     "...",
     "client_entity_secret": "...",
     "api_entity_id":        "...",
     "host":                 "https://your-fusionauth-host.com"
   }
        │
        ▼
8. Calls FusionAuth token endpoint:
   POST {host}/oauth2/token
   Authorization: Basic {client_entity_id}:{client_entity_secret}
   Body: grant_type=client_credentials
         &scope=target-entity:{api_entity_id}

   Returns: { "access_token": "eyJ..." }
        │
        ▼
9. Sets process.env.ACCESS_TOKEN = "eyJ..."
        │
        ▼
10. First scenario runs performAuthentication():
    Browser visits BASE_URL?injectAccessToken=eyJ...&injectAccessTokenExpire=...
    Session saved to .auth/loggedIn.json
        │
        ▼
11. All scenarios reuse .auth/loggedIn.json
```

### What GCP Secret Manager Is

GCP Secret Manager is a Google Cloud service that stores sensitive credentials
(tokens, passwords, certificates) encrypted at rest. At runtime, your code fetches
them using the GCP SDK — nothing sensitive lives in code or CI environment variables.

The secret for this project is a JSON object stored under the name `{data_layer}-{client}-fa`.

---

## CI Prerequisites

### 1. Install CI-only packages
```bash
npm install @google-cloud/compute @google-cloud/secret-manager axios
```

### 2. Update GCP project ID
In `tests/utils/getSecretsFromUrl.js`, line 12:
```js
const projectId = process.env.GCP_PROJECT || 'YOUR_GCP_PROJECT_ID';
```
Set `GCP_PROJECT` in your CI environment variables, or update the fallback directly.

### 3. Confirm with your infra/app team
| Item | What to Confirm |
|---|---|
| VM metadata key | Is it `domain_asst` or something else? |
| Secret name pattern | Is it `{data_layer}-{client}-fa`? |
| Token injection URL param | Does the app support `?injectAccessToken=`? |

### 4. CI runner IAM permissions required
The service account running CI tests needs these GCP roles:
- `roles/secretmanager.secretAccessor` — to read secrets
- `roles/compute.viewer` — to list load balancers and VM metadata

---

## Why This Pattern (vs. UI Login)

| UI Login (old approach) | Token Injection (this approach) |
|---|---|
| Fragile — breaks when login UI changes | No dependency on login UI |
| Slow — full browser interaction per auth | Fast — single page.goto() |
| Credentials in `.env` / CI secrets | Credentials fetched from Secret Manager |
| Password rotation breaks tests | Rotation handled by Secret Manager |
| Re-auth needed per session expiry | Token expiry explicit and controllable |

---

## Execution Flow Per Test Run

```
npm test
  │
  ├─ BeforeAll: globalSetup()
  │     Wipes .auth/loggedIn.json
  │     Sets ACCESS_TOKEN (from env or GCP)
  │
  ├─ Scenario 1: Before hook → world.init()
  │     performAuthentication() → creates .auth/loggedIn.json
  │     browser.newContext({ storageState: '.auth/loggedIn.json' })
  │
  ├─ Scenario 2: Before hook → world.init()
  │     performAuthentication() → skips (file exists)
  │     browser.newContext({ storageState: '.auth/loggedIn.json' })
  │
  └─ ... all remaining scenarios reuse the same session
```

---

## Troubleshooting

**`ACCESS_TOKEN is not set`**
→ Add `ACCESS_TOKEN` to your `.env` file (local dev) or check CI GCP discovery logs.

**`ACCESS_TOKEN_EXPIRE is not set`**
→ Add `ACCESS_TOKEN_EXPIRE` (unix timestamp in ms) to your `.env` file.

**`GCP discovery returned an empty token`**
→ `BASE_URL` didn't match any VM's `domain_asst` metadata. Verify the metadata key
with your infra team and check `GCP_PROJECT` is set correctly.

**`Secret Manager permission denied`**
→ The CI service account is missing `roles/secretmanager.secretAccessor` on the GCP project.

**Auth session not persisting between scenarios**
→ Check that `.auth/loggedIn.json` is being written. The `performAuthentication()`
function logs `Auth session saved to: .auth/loggedIn.json` on success.
