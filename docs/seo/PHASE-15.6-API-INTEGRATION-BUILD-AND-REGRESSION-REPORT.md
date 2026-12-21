# Phase 15.6 — API Integration build and regression report

**Executed:** 2026-12-16 against the local repository and a temporary production-mode server at `http://127.0.0.1:3001`. The server was stopped after verification. Nothing was deployed.

| Command or check | Actual result |
| --- | --- |
| `node --test tests/insight-rendering.test.mjs` | **Passed:** 8 tests, 0 failures. Includes distinct API table captions, temporary SSR fixture, citation/FAQ checks, HIPAA rendering and Article 01 caption regression. |
| `npm.cmd run lint` | **Passed:** `tsc --noEmit`, exit 0. |
| `npm.cmd run build` | **Passed:** Vite 8.4.3 transformed 2,140 modules, exit 0. It emitted the existing non-blocking native config `__dirname` and >500 kB chunk warnings. |
| `node scripts/check-article01-publication.mjs` | **Passed:** single Article 01 entry, draft parity, ten-row table, five FAQs, SSR, metadata, JSON-LD, sitemap, asset and private-route protections. |
| Built asset | `dist/images/insights/business-api-integration-development-guide.webp` exists, fully decodes as WebP RGB 1672 × 941, and is byte-for-byte identical to the public source (112,300 bytes; SHA-256 `d8d74e1c3471f86bf93a9da2b00df740f20e96588db7a81ed217bfae59bc4c4f`). |
| Local image request | `GET /images/insights/business-api-integration-development-guide.webp` returned **200**, `Content-Type: image/webp`, 112,300 response bytes. The served bytes matched the repository hash and decoded at 1672 × 941. |
| Unpublished route | `GET /insights/business-api-integration-development-guide` returned **404**. `/insights` and `/sitemap.xml` returned **200**, with no draft slug in either response. |

The API article remains absent from `INSIGHTS`; its article card, canonical URL, Open Graph/Twitter article metadata, BlogPosting schema and FAQ schema are not emitted. The image alone is a public static asset. No robots, crawler policy or global SEO configuration was changed. The Article 01 image hash is unchanged and its publication script passed. No unrelated service, API, lead-storage, CRM, authentication or security code was edited.
