# Phase 11.1 - Security Test Report

**Date:** 2026-12-15
**Test scope:** Isolated test data and temporary lead files

## Validation commands

| Check | Result |
|---|---|
| `npm run lint` | PASS |
| `npm run build` | PASS |
| `npm run test:security` | PASS: 3 tests |
| `npm audit --omit=dev` | PASS: 0 production vulnerabilities |

The build emitted an existing Vite chunk-size warning and a Vite native config-loader warning. Neither is a security finding.

## Test cases

| Test | Result | Evidence |
|---|---|---|
| Production startup absent secret | PASS | Exit status 1; generic startup error |
| Configured valid secret permits login | PASS | Isolated valid login returned 200 |
| Invalid login attempts trigger throttling | PASS | Configured threshold returned 429 |
| Valid token works before expiry | PASS | `/api/admin/leads` returned 200 |
| Expired token returns 401 | PASS | 401 after configured 1.2-second TTL |
| Revoked token returns 401 | PASS | 401 after `/api/admin/logout` |
| Logout revokes active session | PASS | Logout response 200 and subsequent lead request 401 |
| Unauthorized CRM access rejected | PASS | `/api/admin/leads` returned 401 |
| Concurrent contact and RFP submissions | PASS | 16 isolated submissions returned 201 and all 16 records existed |
| Concurrent CRM status updates | PASS | Independent status and notes updates remained intact |
| Simulated file-write failure | PASS | HTTP 500, no false success, original isolated file remained unchanged |
| Contact/RFP response compatibility | PASS | Valid contact/RFP responses retained `ok`, `id`, and RFP `referenceCode` fields |
| Public SEO route rendering | PASS | `/` returned 200 with the final build/server |

## Original finding classifications

| Finding | Classification | Rationale |
|---|---|---|
| Hardcoded fallback administrator passcode | FIXED | Production startup now requires and validates `ADMIN_ACCESS_CODE`; no fallback remains |
| Unrestricted administrator login attempts | FIXED | Endpoint-specific in-memory throttling and cooldown are implemented |
| Non-expiring, non-revocable administrator sessions | FIXED | Configurable TTL, expiry validation and server logout/revocation are implemented |
| Unsafe unlocked JSON lead read-modify-write | FIXED | Single-process mutations are serialized and writes are atomic and temp-cleaned; shared-instance limitation remains documented |

## Lead data verification

- Original lead file backup was created outside the repository.
- Testing used temporary `LEADS_FILE` paths and isolated records.
- `data/leads.json` hash matched the original backup after testing.
- No test lead records remain in the production lead file.

## Remaining blockers

1. Shared-secret authentication remains weaker than managed identity or MFA.
2. In-memory login limits and session state do not span multiple application instances.
3. JSON persistence remains vulnerable to cross-process and cross-instance concurrent writes.
4. Browser-level CSP, Lighthouse, accessibility and real Core Web Vitals testing remain unavailable.
5. Owner must configure a production passcode and session lifetime.
6. Owner must configure HTTPS and HSTS only after deployment conditions are verified.
