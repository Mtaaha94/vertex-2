# Phase 11.2.1 - Security Verification Discrepancy Resolution

**Date:** 2026-12-15
**Repository:** F:\vertex
**Mode:** Read-only follow-up verification

## Executive result

Phase 11.2 cannot be closed as an entirely accurate verification report.

The Phase 11.2 implementation follow-up does not fully resolve the development-data-exposure finding. The middleware still allows Vite filesystem routes and encoded path variants to serve project-root files. `/@fs/F:/vertex/data/leads.json` and `/%64ata/leads.json` returned HTTP 200 in an isolated development server.

The test-count discrepancy is resolved: the repository has one test file and four test cases. The exact command `node --test tests/security-remediation.test.mjs` ran all four cases and reported four passes.

The dependency audit has a valid offline-cache result but no current successful network-backed audit evidence.

## 1. Development data exposure

### Contradictory report statements

- Phase 11.2 stated that development `/data/leads.json` returned 404.
- It also stated that development middleware blocks `/data/` and `server.ts`.
- The report listed denying `/data/` or moving lead storage outside the Vite root as a remaining blocker.
- The implemented middleware is not sufficient against all Vite and encoded-path routes.

### Actual implementation

[server.ts](/F:/vertex/server.ts) implements a development-only middleware check in the Vite branch:

- `/data` or `/data/`-prefixed paths are blocked.
- `/server.ts` is blocked.
- The Vite middleware is then created with no explicit project-root filesystem restriction shown in this application.

The block uses `req.path` and an exact/prefix check. It does not protect Vite filesystem aliases or all encoded representations.

### HTTP verification

The isolated development server used a temporary lead file and a development passcode:

| Path | Observed response |
|---|---|
| `/data/leads.json` | 404 |
| `/data/` | 301 to `/data`, then 404 |
| `/data/audit-backup.json` | 404 |
| `/server.ts` | 404 |
| `/.env` | 403 |
| `/.env.example` | 403 |
| `/%64ata/leads.json` | 200 |
| `/d%61ta/leads.json` | 200 |
| `/data%5cleads.json` | 200 |
| `/@fs/F:/vertex/data/leads.json` | 200 |
| `/@fs/F:/vertex/.env` | 403 |
| `/@fs/F:/vertex/.env.example` | 403 |
| `/@fs/F:/vertex/package.json` | 200 |
| `/data%2fleads.json` | 404 |
| `/data//leads.json` | 404 |
| `/data/../server.ts` | 404 |

The 200 responses for encoded and `/@fs/` paths served JSON. The test used a temporary two-byte lead file, not real lead data.

### Final status

**NOT FIXED**

The direct `/data/leads.json` check is blocked, but project-root lead storage remains reachable through Vite filesystem routes and encoded paths. The `.env` and `.env.example` direct requests were denied in the tested server, but environment/secret protection should not rely on Vite deny behavior alone.

### Remaining risks

- Real lead records could be exposed by encoded or `/@fs/` paths in development mode.
- Project source/configuration can be exposed through Vite filesystem routes depending on the allowed filesystem root.
- The block is incomplete unless it covers the decoded route, Vite aliases and every sensitive storage location.

## 2. Production startup behavior

### Package scripts

[package.json](/F:/vertex/package.json) defines:

- `dev`: `tsx server.ts`
- `start`: `node server.ts`
- `build`: `vite build`
- `test:security`: `node --test tests/security-remediation.test.mjs`

### Environment detection

[server.ts](/F:/vertex/server.ts) sets:

- `IS_PROD` to true when `NODE_ENV=production`.
- `IS_PROD` also to true when `NODE_ENV` is not `development` and `npm_lifecycle_event=start`.

This means `npm start` normally resolves to production even if `NODE_ENV` is unset. It does not make every launch path production:

- `npm run dev` is development.
- Direct `node server.ts` with `NODE_ENV=development` is development.
- Direct `node server.ts` with no `NODE_ENV` and no `npm_lifecycle_event` is development.
- Direct `node server.ts` with `NODE_ENV=production` enters production and requires the passcode.
- `npm start` with `NODE_ENV=development` explicitly is development because the explicit development condition overrides start-lifecycle production inference.

### Verification

- An isolated direct production startup with `NODE_ENV=production` and no secret was started from a working directory without repository dotenv; it exited with status 1 and a generic configuration error.
- Direct `node server.ts` with no NODE_ENV was previously observed entering Vite development middleware.
- The `test:security` npm-start lifecycle case passes an empty secret and verifies a process exits 1.

### Contradictory report statements

- The report was correct that `npm start` can resolve to production through `npm_lifecycle_event`.
- It was incomplete to imply every launch path is production-safe.
- It still recommends making production launch fail closed when `NODE_ENV` is not production, which is not the actual behavior for `npm start` with explicit `NODE_ENV=development`.

### Final status

**PARTIALLY FIXED**

Production middleware and secret validation are reliable for:

- `NODE_ENV=production`
- Normal `npm start` without explicit development override
- Direct production startup when secrets are supplied to the process

Ambiguous or unsafe launch paths remain:

- Direct `node server.ts` without `NODE_ENV`
- `npm start` with explicit `NODE_ENV=development`
- Any deployment command that does not set production mode or does not prevent development override

Required next action:

- Make production startup explicitly set production mode in deployment scripts.
- Fail closed when an ambiguous launch mode is used unless a separate explicit development command is in the process.
- Do not use direct `node server.ts` or `npm start` as a development server.

## 3. Test count discrepancy

### Actual test evidence

- Test files: 1
- Test file: [tests/security-remediation.test.mjs](/F:/vertex/tests/security-remediation.test.mjs)
- Exact command: `npm run test:security`
- Underlying command: `node --test tests/security-remediation.test.mjs`
- Executed test cases: 4
- Result: 4 passed, 0 failed

Cases:

1. Production startup fails without an admin passcode.
2. Admin sessions, throttling, logout and concurrent lead writes remain safe.
3. A simulated lead write failure does not report success.
4. `npm start` lifecycle requires production secret and development middleware blocks lead files.

The Phase 11.2 summary saying 4 tests and the detailed report saying 3 tests were both present in the same discrepancy set. The detailed count is stale. The fourth test was added after the initial report/test execution.

## 4. Dependency audit

### Network-backed audit

The latest network-backed `npm audit --omit=dev --json` did not complete because DNS resolution failed for the npm registry. It must be classified as **NOT VERIFIED**, not PASS.

### Offline verification

`npm audit --omit=dev --offline` returned `found 0 vulnerabilities`.

Limitations:

- The result depends on the current local npm cache/advisory metadata.
- It may not contain newly published advisories.
- It does not replace a live registry audit.
- The local result can only be described as offline-cache verification.
- No dependencies or lockfile were modified.

The lockfile is [package-lock.json](/F:/vertex/package-lock.json). It permits normal npm dependency resolution, but it cannot by itself prove current vulnerability status without advisory data.

## 5. Security headers

### Verified through HTTP responses

In isolated production responses:

- `Content-Security-Policy` was present.
- `frame-ancestors 'none'` was present.
- `X-Frame-Options: DENY` was present.
- `X-Content-Type-Options: nosniff` was present.
- `Referrer-Policy: strict-origin-when-cross-origin` was present.
- `Permissions-Policy` was present.
- HSTS was present when enabled and HTTPS/proxy HTTPS was detected.
- HSTS was absent when disabled.
- API responses returned `Cache-Control: no-store` and `X-Robots-Tag: noindex, nofollow`.

### Source-code inspection

The header implementation is in [server.ts](/F:/vertex/server.ts). Source inspection established:

- CSP default source and script/style/font/image/connect allowlists.
- Existing analytics is included.
- Development mode does not emit the production CSP.

### Browser-level CSP testing

**NOT TESTED**

No browser automation or shared browser was available to verify script/style/font loading or consented analytics behavior in a real browser.

The current CSP includes `unsafe-inline` and permits Google Tag Manager/Google Analytics endpoints. Browser execution compatibility requires browser validation.

## 6. Data integrity

- The original lead file hash matched the pre-verification backup.
- Development route probes used temporary lead files.
- No test lead records were added to `data/leads.json`.
- No temporary lead-file artifacts remained in the isolated directories.

## Remaining risks

1. Development Vite routes can expose lead JSON, even though `/data/leads.json` itself returns 404.
2. Direct or explicitly development `npm start` launch paths can remain ambiguous.
3. The in-process write queue and sessions remain process-local.
4. Browser CSP compatibility is untested.
5. Network dependency audit is unverified until registry access returns.

## Required next actions

1. Move lead storage outside the Vite-served project root or bind it to an explicitly non-web filesystem location.
2. Deny Vite filesystem aliases and encoded filesystem variants at the server/deployment boundary.
3. Make production scripts set `NODE_ENV=production` explicitly and reject ambiguous launch modes.
4. Re-run the live dependency audit when registry DNS is available.
5. Test CSP and GA consent in a browser.

## Phase 11.2 closure assessment

**Phase 11.2 remains OPEN.**

The in-process security remediations have test evidence, but the deployment-mode/data-exposure finding is not fully fixed and the report previously overstated the resolution. Phase 11.2 should not be closed until development filesystem exposure and production launch ambiguity are resolved.
