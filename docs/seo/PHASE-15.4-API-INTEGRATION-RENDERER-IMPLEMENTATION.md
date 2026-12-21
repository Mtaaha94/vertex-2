# Phase 15.4 — Business API integration renderer implementation

**Completed:** 2026-12-16. **State:** Reusable rendering support implemented and locally tested; the Business API Integration article remains unpublished.

## Changes

| File | Change |
| --- | --- |
| `src/data/insights.ts` | Added optional `bodyTableCaptions?: readonly string[]` to `InsightArticle`; no `INSIGHTS` entry or existing article changed. |
| `src/data/insightMarkdown.ts` | `renderInsightMarkdown` accepts an optional ordered caption list as its third argument. Each parsed table takes the caption at its own zero-based table position. The existing `bodyTableCaption` remains the fallback when no list is supplied. An explicit short list leaves unmatched tables uncaptained rather than applying a misleading fallback. |
| `src/pages/InsightDetailPage.tsx` | Passes the optional list to the shared Markdown renderer for client rendering. |
| `src/data/ssrHtml.ts` | Passes the same optional list to that renderer for SSR. |
| `tests/insight-rendering.test.mjs` | Added focused tests for both real draft tables, caption-to-table association, semantic headers, responsive region, missing list entries, draft metadata/citations/FAQ checks, and an ephemeral SSR fixture. Existing Article 01 and HIPAA tests still run. |
| `docs/seo/drafts/ARTICLE-API-INTEGRATION-BUSINESS-GUIDE-DRAFT.md` | Selected the existing `Backend Systems` category and recorded the two approved captions in table order in editorial metadata. Article body prose and tables were not rewritten. |

The draft's planned `bodyTableCaptions` values are:

1. `Business API integration planning worksheet: decisions to document before implementation.`
2. `Comparison of request/response APIs, polling, webhooks and queued workflows.`

The first caption belongs to the seven-row planning worksheet; the second belongs to the six-row/four-pattern comparison. The renderer emits each as a semantic `<caption>` inside its own `<table>`. Existing `<th scope="col">` and `<th scope="row">` markup, focusable `role="region"` wrapper, and `.insight-table-scroll` horizontal overflow remain intact. Captions use the existing visually hidden styling, so no blog redesign was introduced. The generic renderer contains no article-specific caption text.

The client and SSR article paths call the same renderer with the same three article fields. No draft entry was added to `INSIGHTS`; the two-table SSR test temporarily inserts a fixture only inside the test process and removes it in `finally`. Article 01 continues to use its original single `bodyTableCaption` and original ten-row table.

## Validation

| Check | Result |
| --- | --- |
| `node --test tests/insight-rendering.test.mjs` | **Passed: 8 tests, 0 failures.** Includes two-caption association, legacy single caption, no caption, temporary two-table SSR parity, HIPAA reference/caption regression, and Article 01 caption/SSR parity. |
| `npm.cmd run lint` | **Passed:** `tsc --noEmit`. |
| `npm.cmd run build` | **Passed:** Vite 8.4.3 built 2,140 modules. Non-blocking warnings: native config loader does not support `__dirname` in `vite.config.ts`; one output chunk exceeds 500 kB. Neither warning was caused by caption content or addressed outside this phase. |
| `node scripts/check-article01-publication.mjs` | **Passed** against a locally started production-mode server on port 3001 after default port 3000 was occupied. It checked Article 01's single entry, ten-row table, five FAQs, SSR, metadata, JSON-LD, sitemap, image, and private-route protections. |
| Local API draft exposure check | **Passed:** `/insights/business-api-integration-development-guide` returned 404; slug absent from local `/insights` SSR output and `/sitemap.xml`. |

These checks establish behavior in the local repository/build only. They do not establish a production deployment or publication of the API article. A later publication implementation must put the two captions into the article data field and rerun article-specific SSR/SEO checks with the real asset and actual publication date.
