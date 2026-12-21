# Phase 15.4 — Business API integration publication-readiness audit

**Audit date:** 2026-12-16. **State:** Unpublished editorial draft. **Verdict:** `BLOCKED — FEATURED IMAGE MISSING`.

## Metadata and taxonomy

| Field | Confirmed proposed value / result |
| --- | --- |
| Title / single editorial H1 | `Business API Integration: Architecture, Development and Best Practices` |
| Slug | `/insights/business-api-integration-development-guide` |
| SEO title | `Business API Integration Guide \| The Apps Vertex` |
| Meta description | `Learn how to plan, design and implement business API integrations, connect third-party platforms, handle data synchronization and build reliable integration workflows.` |
| Category | **Backend Systems**. This is already in the `InsightArticle.category` union and is used by the published Node.js API guide. Insight filters derive category options from `INSIGHTS`, so no global taxonomy expansion is needed. |
| Attribution | `The Apps Vertex Engineering Editorial` |
| Publication date | **None assigned.** An actual owner-approved release date is required later. |
| Featured image | **Missing.** See [image verification](PHASE-15.4-API-INTEGRATION-IMAGE-VERIFICATION-REPORT.md). |

The draft has one H1, five visible FAQ questions with five answers, a seven-row planning worksheet, and a six-row comparison of four delivery patterns. The exact two captions are recorded in its editorial metadata and verified by renderer tests. Six contextual internal links resolve to existing route or data slugs: two published insights, three service pages and `/start-a-project`. There are 19 descriptive external citation placements to 18 distinct URLs; every cited URL appears in the [primary-source register](ARTICLE-API-INTEGRATION-RESEARCH-SOURCES.md) and maps through the [Phase 15.3 matrix](PHASE-15.3-API-INTEGRATION-CITATION-VERIFICATION-MATRIX.md). The draft uses the direct OpenAPI v3.2.1 URL. Its OAuth/OIDC, Shopify-specific webhook, timeout, conditional status lookup, idempotency and outbox distinctions remain intact. It makes no exactly-once, client-outcome, certification, fabricated deployment or universal provider guarantee.

The 18 cited URLs and additional registered primary-source pages were reopened on 2026-12-16. The accessible official pages still presented the relevant standards/guidance and no new inconsistency was observed in the reviewed passages. This was a targeted freshness check, **not** a byte-for-byte comparison or complete reread of every long specification. Named-provider behavior should be checked again when publication is scheduled; no source register or article body change was warranted in this phase.

## Infrastructure and local regression findings

- The `InsightArticle` type now supports an optional per-table caption list. Both client and SSR article code pass it to the same Markdown renderer. Single-table `bodyTableCaption` articles retain the old path; tables without a caption remain uncaptained. Semantic `<caption>`, column headers, row headers, keyboard-focusable scrolling region and responsive overflow are retained.
- Article 01's original single caption and ten-row comparison remained intact. Its existing publication script passed against a local production-mode server, including canonical/OG/Twitter metadata, BlogPosting and FAQ JSON-LD, sitemap entry, image bytes, and `/admin`/`/api/` protections.
- The Business API Integration slug is **not** in live `INSIGHTS`. Its local route returned **404**; the local `/insights` SSR index and sitemap did not include the slug. The existing `INSIGHTS`-driven article SEO and structured-data code therefore emits no live canonical, BlogPosting or FAQ schema for this draft. No public route, robots or sitemap policy was edited.
- `node --test tests/insight-rendering.test.mjs`: **8 passed, 0 failed**. `npm.cmd run lint`: **passed**. `npm.cmd run build`: **passed** with Vite native-config/large-chunk warnings noted in the [renderer report](PHASE-15.4-API-INTEGRATION-RENDERER-IMPLEMENTATION.md). The first attempt to start the local server on port 3000 failed because that port was occupied; the check was completed on port 3001.

## Remaining publication gates

1. **Actual featured image:** Owner supplies/approves artwork; verify bytes, visual composition, format, dimensions, size, decoding, final path and descriptive alt text. This is the current hard blocker.
2. **Owner editorial approval:** Owner reviews the final article, selected `Backend Systems` category, captions, proposed metadata and CTA. No approval is inferred from this audit.
3. **Actual publication date:** Owner supplies or confirms the date of the future release. No date is invented in the draft.
4. **Future publication implementation:** Only after approval and verified image, add one article to `INSIGHTS` with the two `bodyTableCaptions`, FAQ data consistent with visible answers, real image metadata and actual date; then verify SSR, image serving, canonical/OG/Twitter metadata, BlogPosting/FAQ schema, sitemap uniqueness and private-route protections before any deployment. This phase does none of that.

**Exact next recommended phase:** Phase 15.5 — featured-image supply, inspection and integration preparation, followed by final owner review. Publication and deployment require separate explicit authorization.
