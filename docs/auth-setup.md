# E2E Authentication Setup

This project uses **FusionAuth M2M (machine-to-machine) OAuth2** — not email/password UI login.
A bearer token is injected into the browser via a URL query parameter, and the resulting
browser storage state is reused across all test scenarios.

---

## How It Works — Overview

```
Local Dev                                  CI
─────────────────────────────              ──────────────────────────────────────
If ACCESS_TOKEN in .env → use it           Docker cred-helper sets ACCESS_TOKEN
If not → auto-discover from OCI Vault      before tests run (OCI SDK never called)
         using ~/.oci/config
        │                                            │
        └──────────────────┬──────────────────────────┘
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
│       ├── globalSetup.js    # Runs once — acquires ACCESS_TOKEN (env or OCI Vault)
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
| `OCI_COMPARTMENT_ID` | Yes (if no token) | OCI compartment OCID — get from infra team |
| `CLIENT_ENV` | Yes (if no token) | Client short code: `trd`, `bdn`, `aeo`, `ann`, etc. |
| `ACCESS_TOKEN` | Optional | Skip OCI; use this token directly |
| `ACCESS_TOKEN_EXPIRE` | Optional | Token expiry as Unix timestamp in **seconds** |

Copy `.env.example` to `.env` and fill in values for local dev. Never commit `.env`.

---

## Local Dev Setup

**Option A — Use OCI auto-discovery (recommended):**

1. Ensure `~/.oci/config` is set up with your OCI credentials (ask your infra team).

2. Add to `.env`:
   ```
   BASE_URL=https://qa.torrid.oci.s5stratos.com/
   OCI_COMPARTMENT_ID=ocid1.compartment.oc1..xxxxx
   CLIENT_ENV=trd
   ```

3. Run tests — `globalSetup` will call OCI Vault automatically:
   ```bash
   npm test
   ```

**Option B — Use a token directly:**

1. Obtain `ACCESS_TOKEN` and `ACCESS_TOKEN_EXPIRE` from FusionAuth or your infra team.

2. Add them to `.env`:
   ```
   BASE_URL=https://qa.torrid.oci.s5stratos.com/
   ACCESS_TOKEN=eyJhbGciOiJSUzI1NiIs...
   ACCESS_TOKEN_EXPIRE=1746000000
   ```
   > Note: `ACCESS_TOKEN_EXPIRE` is a Unix timestamp in **seconds** (not milliseconds).

3. Run tests — `globalSetup` detects the token and skips OCI:
   ```bash
   npm test
   ```

On the first scenario, the browser visits `BASE_URL?injectAccessToken=...`, saves the session,
and all subsequent scenarios reuse it. No re-login happens during the same run.

---

## OCI Vault Auto-Discovery Flow (Local Dev — Option A)

When `ACCESS_TOKEN` is not set, `globalSetup.js` calls `getTokenFromOci()`:

```
1. Read OCI_COMPARTMENT_ID and CLIENT_ENV from env

2. Load ~/.oci/config via ConfigFileAuthenticationDetailsProvider

3. List secrets in compartment (VaultsClient.listSecrets)
   Filter: name = "{CLIENT_ENV}-fusionauth", lifecycleState = ACTIVE
   Example secret name: "trd-fusionauth"

4. Fetch secret content (SecretsClient.getSecretBundle)
   Decode Base64 → parse JSON:
   {
     "api_entity_id":        "...",
     "client_entity_id":     "...",
     "client_entity_secret": "..."
   }

5. GET {BASE_URL}/asst/api/config/frontend
   → Extract response.data.auth.fusionauthUrl

6. POST {fusionauthUrl}/oauth2/token
   Body (FormData):
     client_id     = client_entity_id
     client_secret = client_entity_secret
     grant_type    = client_credentials
     audience      = api_entity_id
     scope         = target-entity:{api_entity_id}

   Returns: { "access_token": "eyJ...", "expires_in": 3600 }

7. Set process.env.ACCESS_TOKEN = access_token
   Set process.env.ACCESS_TOKEN_EXPIRE = Math.floor(Date.now()/1000) + expires_in
```

---

## CI Flow — Docker Cred-Helper

In CI, the GitHub Actions workflow writes OCI credentials to disk and runs the private
`assortment-e2e-cred-helper` Docker image to obtain the token **before** tests start.
By the time `globalSetup()` runs, `ACCESS_TOKEN` is already in the environment.

### Step-by-step

```
1. Write OCI config file to disk
   (user, fingerprint, tenancy, region, key_file path from workflow)

2. Write OCI private key from secrets.OCI_AUTOMATION_USER_KEY → oci.pem

3. Authenticate to GCR (Google Container Registry)
   credentials_json: secrets.GCR_SA_KEY

4. docker run gcr.io/s5s-big-hot-k8s/assortment-e2e-cred-helper:latest \
     --oci-config-path  <path>/oci.config \
     --compartment      secrets.OCI_COMPARTMENT_ID \
     --environment      CLIENT_ENV (e.g. trd) \
     --deployment       BASE_URL
   → Outputs: ACCESS_TOKEN=eyJ... ACCESS_TOKEN_EXPIRE=1234567890
   → Appended to $GITHUB_ENV

5. npm run test-only
   → globalSetup sees ACCESS_TOKEN already set → skips OCI → uses token directly

6. npm run report → Upload reports/ artifact
```

### GitHub Secrets Required

| Secret | Purpose |
|--------|---------|
| `OCI_AUTOMATION_USER_KEY` | OCI API signing private key (PEM format) |
| `GCR_SA_KEY` | GCP service account JSON for pulling Docker image from GCR |
| `OCI_COMPARTMENT_ID` | OCI compartment OCID where Vault secrets live |

---

## Why This Pattern (vs. UI Login)

| UI Login | Token Injection (this approach) |
|---|---|
| Fragile — breaks when login UI changes | No dependency on login UI |
| Slow — full browser interaction per auth | Fast — single `page.goto()` |
| Credentials in `.env` / CI secrets | Credentials fetched from OCI Vault |
| Password rotation breaks tests | Rotation handled by OCI Vault |
| Re-auth needed per session expiry | Token expiry explicit and controllable |

---

## Execution Flow Per Test Run

```
npm test
  │
  ├─ BeforeAll: globalSetup()
  │     Wipes .auth/loggedIn.json
  │     ACCESS_TOKEN present → use it
  │     ACCESS_TOKEN absent  → OCI Vault discovery → set in env
  │
  ├─ Scenario 1: Before hook → world.init()
  │     performAuthentication() → .auth/loggedIn.json does not exist
  │       → browser visits BASE_URL?injectAccessToken=...&injectAccessTokenExpire=...
  │       → saves storageState → .auth/loggedIn.json
  │     browser.newContext({ storageState: '.auth/loggedIn.json' })
  │
  ├─ Scenario 2: Before hook → world.init()
  │     performAuthentication() → .auth/loggedIn.json exists → skip
  │     browser.newContext({ storageState: '.auth/loggedIn.json' })
  │
  └─ ... all remaining scenarios reuse the same session
```

---

## Troubleshooting

**`ACCESS_TOKEN is not set`**
→ Add `ACCESS_TOKEN` to your `.env` or check that OCI auto-discovery ran successfully (look for `Access token acquired from OCI Vault` in console output).

**`OCI_COMPARTMENT_ID is not set`**
→ Add `OCI_COMPARTMENT_ID` to your `.env`. Get the OCID from your infra team or the OCI Console.

**`CLIENT_ENV is not set`**
→ Add `CLIENT_ENV` to your `.env` (e.g. `trd` for Torrid, `bdn` for Boden).

**`Secret "trd-fusionauth" not found in compartment`**
→ The secret name is `{CLIENT_ENV}-fusionauth`. Verify `CLIENT_ENV` matches the prefix of an ACTIVE secret in the compartment.

**`~/.oci/config` auth errors**
→ Your OCI config or private key may be missing/misconfigured. Run `oci iam user get --user-id <your-user-ocid>` to verify OCI CLI works.

**`GET /asst/api/config/frontend` fails**
→ `BASE_URL` is unreachable or incorrect. Verify the URL and your network access to the QA environment.

**Auth session not persisting between scenarios**
→ Check that `.auth/loggedIn.json` is being written. `authHelper.js` logs `Auth session saved to: .auth/loggedIn.json` on success.

**`ACCESS_TOKEN_EXPIRE` format**
→ The value must be a Unix timestamp in **seconds** (not milliseconds). Example: `Math.floor(Date.now() / 1000) + 3600`.
