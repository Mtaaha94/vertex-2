# Phase 16 implementation report

**Date:** 2026-12-22. **Scope:** repository changes only; no deployment, crawler-policy change, article publication, CRM change or new business claim.

## Changes made

| Change | Files | Reason and validation |
| --- | --- | --- |
| Add a single official canonical origin to brand configuration. Production SSR, sitemap, robots sitemap line and `llms.txt` now use it rather than the request host. Browser hydration uses the same origin in production; development retains its local origin. | `src/config/brand.ts`, `server.ts`, `src/components/SeoHead.tsx` | Prevents alternate hosts or forwarded host headers from emitting contradictory canonical and structured-data URLs. The built server on port 3001 emitted `https://theappsvertex.com` for tested routes and discovery files. |
| Stop asserting that the display brand is a verified registered legal name. | `src/data/schema.ts`, brand config, footer, Privacy and Terms pages | The official brand name is verified by the brief, but a registered legal name was not supplied. Visible wording remains the same. Organization JSON-LD no longer contains `legalName`. |
| Align Article 01's existing publication checker with the official production canonical domain while preserving a separate local fetch origin. | `scripts/check-article01-publication.mjs` | The checker passed against the built local server, including SSR, canonical, image, FAQ, sitemap and private-route checks. |
| Add the ten requested Phase 16 audit and planning documents. | `docs/seo/PHASE-16-*.md` | Separates inspected source, live HTTP evidence, repository estimates, and manual AI platform work. |

## Validation performed

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Passed, TypeScript `--noEmit`. |
| `npm.cmd run build` | Passed. Vite printed a non-failing warning about a large client chunk. |
| `npm.cmd run test:security` | 2 passed, 0 failed; includes Mongo persistence and startup behavior. |
| `node --test tests/insight-rendering.test.mjs` | 8 passed, 0 failed; includes unpublished draft rendering boundaries and Article 01 parity. |
| `node scripts/check-article01-publication.mjs` | Passed against local built server. |
| Live read-only route survey | 41 sitemap URLs returned 200, self-matching canonical, indexable robots, SSR `<main>` and parseable JSON-LD on 2026-12-22. This describes the currently deployed version, **before** Phase 16 code deployment. |

## Deliberately unchanged

The training crawler opt-out, search/retrieval crawler permissions, all unpublished drafts, Article 01 text, lead storage, forms, CRM, authentication, and dark visual design were preserved. No AI platform response, Search Console performance, field Core Web Vitals, browser layout, competitor ranking or backlink metric was measured.
