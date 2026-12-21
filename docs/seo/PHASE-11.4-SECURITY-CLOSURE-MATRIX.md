# Phase 11.4 - Security Closure Matrix

**Date:** 2026-12-15

| Area | Status | Evidence | Verification |
|---|---|---|---|
| Production startup | FIXED AND VERIFIED | package.json scripts; server.ts; run-server.mjs | `npm start` is production; direct undefined mode fails closed |
| ADMIN_ACCESS_CODE | FIXED AND VERIFIED | server.ts; .env.example | Missing/placeholder/short production secret exits 1 |
| Login throttling | FIXED AND VERIFIED | server.ts login endpoint | 429, cooldown and Retry-After verified in isolated suite |
| Trust proxy | IMPLEMENTED, NOT FULLY VERIFIED | server.ts TRUST_PROXY_MODE | Safe default loopback; deployment proxy CIDR not externally verified |
| Session TTL | FIXED AND VERIFIED | server.ts activeAdminTokens Map | Short-TTL expiry test passed |
| Server logout/revocation | FIXED AND VERIFIED | server.ts logout route; AdminCrmPage | Logout and revoked-token 401 passed |
| Missing/malformed/invalid token | FIXED AND VERIFIED | requireAdminAuth | 401 behavior verified |
| Security headers | FIXED AND VERIFIED | server.ts | HTTP response verification passed for CSP/frame/referrer/permissions/nosniff |
| CSP browser execution | IMPLEMENTED, NOT FULLY VERIFIED | browser test; CSP source | HTTP PASS; real violation console/browser final-host test incomplete |
| HSTS | OWNER ACTION REQUIRED | server.ts ENABLE_HSTS | Disabled/HTTPS behavior verified; production domain/subdomain decision pending |
| Vite filesystem isolation | FIXED AND VERIFIED | vite.config.ts; server.ts | `server.fs.strict`, allowlist and encoded-path probes passed |
| Lead storage isolation | FIXED AND VERIFIED | server.ts LEADS_FILE; migrated F:\vertex-data | Default storage outside frontend root |
| Lead atomic writes | FIXED AND VERIFIED within one process | server.ts mutation queue | Concurrent isolated contact/RFP/status and write-failure tests passed |
| Multi-process lead storage | OPEN SECURITY ISSUE / LIMITATION | server.ts in-process queue | Cross-process shared-file locking is not provided |
| Multi-instance sessions/throttling | OPEN SECURITY ISSUE / LIMITATION | process-local Maps | Shared state required for horizontal deployment |
| Contact/RFP validation | FIXED AND VERIFIED | server.ts | 400/201/409 behavior verified |
| Request size limits | FIXED AND VERIFIED | Express JSON 1 MB | Implemented |
| CORS | IMPLEMENTED, NOT FULLY VERIFIED | no broad CORS middleware | Same-origin behavior; production origin policy not externally verified |
| Sensitive logging | FIXED AND VERIFIED | access logging | Queries, auth, cookies and form bodies excluded |
| Dependency audit | FIXED AND VERIFIED | package-lock; npm audit | Network audit returned 0 production vulnerabilities |
| Backup/recovery | OWNER ACTION REQUIRED | JSON lead store | No owner procedure or tested recovery evidence |
| Browser CSP/GA live behavior | IMPLEMENTED, NOT FULLY VERIFIED | Phase 11.3 | Consent behavior passed; live GA and final HTTPS not tested |

## Original findings

1. Hardcoded fallback credential: **FIXED AND VERIFIED**
2. Login abuse: **FIXED AND VERIFIED**
3. Session expiry/revocation: **FIXED AND VERIFIED**
4. Unsafe lead persistence: **FIXED AND VERIFIED within supported single-process deployment**

