# Phase 13.5 — HIPAA article rendering compatibility

**Subsequent status update (2026-12-16):** The image-missing statements below are historical Phase 13.5 findings. The later supplied image is now integrated and verified in [Phase 13.7](PHASE-13.7-HIPAA-IMAGE-INTEGRATION.md). The article remains unpublished; owner and qualified legal review are still pending.

**Status (2026-12-16): RENDERING PREPARATION COMPLETE — HIPAA ARTICLE UNPUBLISHED.** This phase does not grant owner or legal approval.

## Implementation

- `src/data/insightMarkdown.ts` now renders repository-authored local links and HTTPS references as clickable anchors. External links retain descriptive Markdown labels and receive `target="_blank" rel="noopener noreferrer"`; raw HTML remains escaped, and unsupported schemes such as `javascript:` remain text. This preserves the HIPAA draft's 31 in-context citations rather than replacing them with a detached list.
- The Markdown table renderer accepts an optional explicit caption. With no caption, it emits no topic-specific `<caption>` and gives the keyboard-scrollable region only a neutral label. It retains semantic `<table>`, column headers, row headers, and the existing responsive scroll CSS.
- `InsightArticle.bodyTableCaption` carries the caption through the same `renderInsightMarkdown` function used by the client article page and SSR. Article 01 now explicitly supplies its existing **“Dedicated team vs fixed scope: detailed comparison”** caption. The unpublished HIPAA draft records the proposed caption **“HIPAA safeguard areas and example engineering responses.”** Its future `InsightArticle` entry must set that field when publication is separately authorized.
- The existing `InsightArticle.references` list remains available for a future curated source list. It does not replace in-context citations: doing so would detach 31 claim-level links from their text. SSR reference-list anchors now use the same external-link security attributes already used by the client renderer. No HIPAA entry or reference list was added to live `INSIGHTS`.
- `scripts/check-article01-publication.mjs` now passes Article 01's explicit caption to the renderer in its SSR parity assertion. `tests/insight-rendering.test.mjs` adds focused citation, caption, security, and regression checks.

## Verification

| Check | Result |
| --- | --- |
| HIPAA source mapping | Passed: all 31 external links use 15 unique HTTPS URLs present in `ARTICLE-HIPAA-RESEARCH-SOURCES.md`; descriptive link text is retained. No new source was introduced. |
| HIPAA draft rendering test | Passed: 31 secure external anchors, six existing local links, one semantic safeguard table with the proposed caption, and five FAQ questions. This is a renderer test of the unpublished Markdown, not a public route test. |
| HIPAA internal destinations | Passed: all six links (`/industries/healthcare`, `/services/custom-software`, `/services/backend-api-development`, `/services/cloud-devops`, `/contact`, `/privacy-policy`) returned HTTP 200 on the temporary local production server. |
| Article 01 rendering and SSR test | Passed: one H1, its established caption, 10 body rows, and five FAQ headings. |
| Existing reference-list SSR test | Passed: descriptive labels and secure external anchors. |
| Uncaptained table and unsafe-link test | Passed: no inherited dedicated-team caption; unsupported URI scheme stays unlinked. |
| `node --test tests/insight-rendering.test.mjs` | Passed: 4 tests. |
| `npm.cmd run lint` | Passed. |
| `npm.cmd run build` | Passed. Vite reported its existing native-config and bundle-size advisory warnings; neither failed the build. |
| `node scripts/check-article01-publication.mjs` | Passed against a temporary local production server after updating its caption-aware assertion. It checked Article 01's entry, image, FAQs, SSR, metadata, structured data, sitemap, and private-route protections. |
| Local HTTP publication state | Passed: HIPAA article route returned 404 and the sitemap did not contain its slug; Article 01's SSR output contained its correct caption. The temporary server was stopped after checks. |

## Remaining publication gates

The HIPAA article still needs explicit owner and qualified legal review, a release-time regulatory check, and the actual featured image. Phase 13.4 could not access the image file, so no image path, dimensions, file size, hash, or final alt text was assigned. At an authorized publication step, create the single article entry, set `bodyTableCaption`, populate `InsightArticle.references` if a consolidated source list is desired, and verify live client rendering, SSR, SEO metadata, FAQ structured data, sitemap, and the verified image. The current draft's in-context HTTPS references will already render through the shared Markdown renderer.

No HIPAA article was added to `INSIGHTS`, given a publication date, exposed through a public route, added to the sitemap, or deployed. Robots, crawler policy, live SEO metadata, structured data, Article 01 publication state, and unrelated article content were not changed.
