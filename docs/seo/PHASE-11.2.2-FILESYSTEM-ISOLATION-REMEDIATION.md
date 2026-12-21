# Phase 11.2.2 - Filesystem Isolation and Startup Remediation

**Date:** 2026-12-15
**Repository:** F:\vertex
**Scope:** Development filesystem isolation and production startup hardening

## Summary

The unresolved development filesystem exposure and production launch ambiguity were remediated in the actual repository.

Changes preserve the React/Vite/Express architecture and existing lead JSON format. No database or CMS was introduced. No SEO content or crawler policy was changed.

## 1. Development lead-data exposure

### Original issue

Vite development middleware could serve project-root files, and direct `/data/leads.json` blocking was bypassed through encoded paths and Vite `/@fs/` aliases.

### Root cause

- Vite's middleware exposed filesystem resources from the project root.
- The Express block used only decoded route prefixes.
- Startup mode was inferred from `NODE_ENV` and `npm_lifecycle_event`.

### Files changed

- `server.ts`
- `vite.config.ts`
- `package.json`
- `scripts/run-server.mjs`

### Fix implemented

- Added an explicit runtime launcher that sets `TAV_RUNTIME_MODE` and `NODE_ENV`.
- Added repeated URL decoding and traversal validation before Vite middleware.
- Blocked `/@fs/`, `/@id/`, traversal segments, environment files, backend/source files, package/config files and lead/storage paths.
- Moved the default lead store outside the Vite project root.
- Retained `LEADS_FILE` for explicit test or deployment configuration.
- Configured Vite `server.fs.strict: true`.
- Restricted Vite filesystem allowlist to `index.html`, `src` and `public`.
- Changed the `@` alias from the project root to `src`.

### Test result

- FIXED: direct, encoded and `/@fs/` lead paths returned 404.
- FIXED: `/@fs/.../server.ts`, `.env`, `package.json` and traversal variants returned 404.
- PASS: `/@vite/client`, `/`, and a representative service route remained reachable.

## 2. Vite filesystem alias exposure

### Original issue

Vite `/@fs/` aliases exposed project-root files.

### Fix implemented

- Vite strict filesystem mode is enabled.
- The allowlist contains only `index.html`, `src` and `public`.
- Express rejects filesystem aliases before Vite middleware.
- Encoded paths are decoded repeatedly for sensitive-pattern inspection.

### Test result

- FIXED in the tested live development server.
- `/@fs/F:/vertex/data/leads.json`, `/@fs/F:/vertex/package.json`, `/@fs/F:/vertex/.env` and `/@fs/F:/vertex/server.ts` all returned 404.

## 3. Environment-file and backend-source exposure

### Original issue

Project environment and backend source files could potentially be served through Vite filesystem paths.

### Fix implemented

- Express request guards reject environment files and backend source/config files.
- Vite strict allowlist excludes the project root, backend files and environment files.

### Test result

- FIXED in tested paths.
- `/@fs/.../.env`, `/@fs/.../server.ts`, `/%64ata/...`, traversal and alternate slash variants returned 404.

## 4. Production startup ambiguity

### Original issue

Unset or development `NODE_ENV` could ambiguously enter Vite mode.

### Exact launch behavior

| Command | Behavior |
|---|---|
| `npm run dev` | Launches development mode and Vite middleware |
| `npm start` | Launcher always sets production mode, regardless of ambient `NODE_ENV` |
| `npm start` with missing secret | Production startup exits 1 |
| `npm start` with development `NODE_ENV` | Launcher overrides it to production |
| Direct `node server.ts` with `NODE_ENV=production` | Production mode; valid secret required |
| Direct `node server.ts` with `NODE_ENV=development` | Development mode |
| Direct `node server.ts` with no mode | Fail closed with no Vite middleware |

### Test result

- FIXED: direct execution without a runtime mode exited 1.
- FIXED: `npm start` with missing secret exited 1.
- FIXED: `npm start` with explicit development `NODE_ENV` and missing secret exited 1.
- FIXED: `npm start` with a valid isolated production secret served production routes.
- Production responses did not expose Vite `/@fs/` routes.

## 5. Lead storage migration

### Original storage

- `F:\vertex\data\leads.json`

### Default new storage

- `F:\vertex-data\leads.json`

`LEADS_FILE` remains available for an absolute custom storage path.

### Migration behavior

- If the configured destination already exists, the implementation validates that it is an array and never overwrites it.
- If the destination is absent and the legacy file exists, the implementation copies the legacy JSON into a temporary file and atomically renames it.
- Source and destination SHA-256 hashes are compared.
- The original legacy file is not deleted.
- JSON write failures use the existing atomic temporary-file flow and temporary-file cleanup.

### Verified data

- Original lead source hash: verified before remediation.
- Source and destination hashes matched after migration.
- Source/destination record counts matched.
- No temporary lead files remained.

The tested lead store contained no records. No lead contents are included in this report.

### Test result

- Lead data integrity: FIXED for migration and in-process mutation behavior.
- Remaining limitation: in-process writes do not protect multiple application processes or instances.

## 6. Existing security regressions

The expanded isolated suite contains contact, RFP, CRM, expiration, revocation, login throttling, atomic write failure and startup/filesystem cases.

Test command:

- `npm run test:security`

Result: 5 test cases passed.

## 7. Remaining limitations

- Browser-level CSP execution was not tested.
- Login throttling and sessions remain process-local.
- Lead JSON concurrency remains process-local.
- Shared deployment instances require a transactional store or distributed lock.
- HSTS remains opt-in and must only be enabled after HTTPS verification.

