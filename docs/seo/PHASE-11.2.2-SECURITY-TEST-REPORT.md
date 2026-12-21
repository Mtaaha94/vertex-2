# Phase 11.2.2 - Security Test Report

**Date:** 2026-12-15
**Scope:** Isolated lead files, development server and production server

## Regression commands

| Check | Result |
|---|---|
| `npm run lint` | PASS |
| `npm run build` | PASS |
| `npm run test:security` | PASS: 5 test cases |
| `npm audit --omit=dev` | PASS: zero production vulnerabilities |
| `npm audit --omit=dev --offline` | PASS: local cache reported zero vulnerabilities |

The network-backed audit completed successfully after registry connectivity returned.

## Development filesystem HTTP results

| Path | Result |
|---|---|
| `/data/leads.json` | 404 |
| `/%64ata/leads.json` | 404 |
| `/d%61ta/leads.json` | 404 |
| `/data%5cleads.json` | 404 |
| `/@fs/F:/vertex/data/leads.json` | 404 |
| `/@fs/F:/vertex/package.json` | 404 |
| `/@fs/F:/vertex/.env` | 404 |
| `/@fs/F:/vertex/server.ts` | 404 |
| `/data/../server.ts` | 404 |
| `/%2e%2e/server.ts` | 404 |
| `/@vite/client` | 200 |
| `/` | 200 |
| `/services/web-development` | 200 |

## Startup command results

| Launch | Result |
|---|---|
| `npm run dev` | PASS: development server and Vite HMR started |
| Direct `node server.ts` with no mode | PASS: failed closed |
| `npm start` with missing secret | PASS: exited 1 |
| `npm start` with `NODE_ENV=development` and missing secret | PASS: production startup and secret validation |
| `npm start` with valid isolated secret | PASS: production server started |

## Production route results

| Route | Result |
|---|---|
| `/` | 200 |
| `/about` | 200 |
| `/services/web-development` | 200 |
| `/industries/healthcare` | 200 |
| `/404` | 404 |
| `/robots.txt` | 200 |
| `/sitemap.xml` | 200 |
| `/api/health` | 200 |
| `/@fs/F:/vertex/server.ts` | 404 |
| `/data/leads.json` | 404 |
| `/%64ata/leads.json` | 404 |

## Lead data integrity

- Legacy lead source hash and destination hash matched.
- Legacy and migrated record counts matched.
- The original lead file was not deleted or overwritten.
- No test lead records were added to the configured lead store.
- No temporary lead files remained.

## Existing API security tests

The suite tested:

- Missing, malformed and unauthorized CRM access.
- Valid, expired and revoked sessions.
- Login throttling.
- Server logout.
- Concurrent contact and RFP submissions.
- Concurrent CRM status updates.
- Simulated write failure.
- Public homepage and route rendering.

## Security header verification

Previously verified by HTTP response:

- `X-Content-Type-Options`
- `X-Frame-Options`
- `Referrer-Policy`
- `Permissions-Policy`
- Production CSP
- `frame-ancestors`
- HSTS enabled/disabled behavior
- API no-store/noindex headers

Browser-level CSP execution remains NOT TESTED.

## Final classification

| Issue | Classification |
|---|---|
| Development lead-data exposure | FIXED |
| Vite filesystem alias exposure | FIXED |
| Environment-file and backend-source exposure | FIXED |
| Production startup behavior | FIXED |
| Lead data integrity | FIXED |
| Existing security regression tests | FIXED |
| Browser-level CSP verification | NOT TESTED |

## Remaining blockers

1. Browser-level CSP/analytics compatibility has not been tested.
2. Shared login/session state is needed for horizontal deployments.
3. Transactional storage or distributed locking is needed for multiple server instances.
4. HSTS and HTTPS should remain deployment-verified rather than globally enabled.
