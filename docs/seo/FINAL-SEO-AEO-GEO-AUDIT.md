# The Apps Vertex — SEO, AEO and GEO audit

**Audit date:** 23 December 2026 (Asia/Karachi). **Scope:** current `F:\vertex` checkout and read-only checks of `https://theappsvertex.com`. This report describes local changes awaiting owner-approved deployment. It does not assert that those changes are live.

**Status key:** PASS = checked and working; FIXED = changed locally and validated; NEEDS OWNER ACTION = requires verified details, account access or a policy choice; BLOCKED = cannot proceed with available access; NOT VERIFIED = no reliable measurement or account evidence.

## 1. Initial findings and prioritized implementation plan

1. **PASS — Preserve existing architecture.** Express injects route-specific title, description, canonical, robots and one JSON-LD graph into server HTML; `src/data/ssrHtml.ts` renders crawlable route content. React uses the same SEO data on navigation. No redesign is needed.
2. **FIXED — Article date accuracy.** The article published on 15 December also had an identical “updated” date. The page and `BlogPosting` now show a modification date only when the stored update date is later than publication. Server-rendered articles now expose attribution and semantic publication/update `<time>` elements.
3. **FIXED — Services search title.** `/services` had a long title; it now uses a concise, intent-matched title while retaining the brand.
4. **FIXED — Regression coverage.** New route checks cover canonical page identity, duplicate JSON-LD IDs, single H1, article dates, organization-level byline consistency, related-link targets and HTML internal discoverability.
5. **NEEDS OWNER ACTION — Search Console, Bing, company identity, crawler policy and deployment.** None can be asserted or changed safely without the respective evidence or authorization.
6. **NOT VERIFIED — Field performance and full rich-result validation.** The local build provides asset sizes, but no PageSpeed Insights, CrUX or browser trace was obtained in this audit.

The checkout already contained uncommitted edits to `.env.example`, `rfpAttachments.ts`, `scripts/run-server.mjs`, `src/pages/ServicesPage.tsx`, plus untracked `google8a52e03ee7191f41.html` and `tests/lead-mail.test.mjs`. They were preserved.

## 2. Confirmed issues, existing controls and changes

| Task | Status | Evidence / result |
| --- | --- | --- |
| HTTP → HTTPS and www → apex | PASS | Live `http://theappsvertex.com/` and `https://www.theappsvertex.com/` returned 301 to the canonical HTTPS apex on audit date. |
| Trailing slash and real missing page | PASS | `/services/` returned 301 to `/services`; an unknown URL returned HTTP 404. |
| Public route responses | PASS | Live home, services index/detail, healthcare industry, projects and insights index returned 200. |
| Sitemap format and canonical host | PASS | Live XML parsed with 41 URLs, no duplicate `<loc>`, all on the HTTPS apex; seven article URLs carried `<lastmod>`. Other pages omit it rather than using the current date. |
| Sitemap submission and processing | NOT VERIFIED | A public sitemap proves reachability, not submission or acceptance in Google or Bing accounts. |
| Canonical and article schema sample | PASS | The live dedicated-team article returned a self-referencing canonical and `BlogPosting` with publication and modification fields. |
| All live route canonicals, robots and statuses | NOT VERIFIED | The local route contract covers every public route; a complete production crawl after deployment is still needed. |
| Organization identity | NEEDS OWNER ACTION | `BRAND.name` is The Apps Vertex and `Organization` includes name, URL, logo and description. Verified contact fields remain null, so no address, phone, contactPoint or sameAs is fabricated. |
| Team and testimonials | PASS | No verified profiles or quotes are published; empty pages are noindex and absent from the sitemap. |
| Article modification date | FIXED | Same-day published/updated dates no longer imply a subsequent update. Actual later dates remain visible and in schema. |
| Services index title | FIXED | Title is now `Software Development Services | The Apps Vertex`. |
| Internal discoverability | PASS | New test finds an HTML link to each public route from the combined server-rendered public pages. |
| Draft publishing control | PASS | Draft material remains in `docs/seo/drafts`; the public article list is defined explicitly in `INSIGHTS`. No draft was published. |

## 3. Indexing and inspection checklist

**Google status: NOT VERIFIED.** Search Console property verification was reported by the owner, and a Google verification file exists at `public/google8a52e03ee7191f41.html`; neither establishes current sitemap processing or indexing. A duplicate untracked root-level verification filename was left untouched. An indexing request is not proof of indexing.

**Bing status: NOT VERIFIED.** No Bing verification file or `msvalidate.01` metadata was found in the inspected repository. No Bing account was available. In Bing Webmaster Tools, verify the canonical domain through the owner's chosen method, open **Sitemaps**, submit `https://theappsvertex.com/sitemap.xml`, record processing/errors, then inspect priority URLs. Do not infer verification from the public site.

**Owner URL inspection checklist — NEEDS OWNER ACTION:** In Google Search Console and Bing Webmaster Tools, record for each URL: submitted sitemap status, last crawl, crawl permission, fetched HTTP status, user-declared canonical, engine-selected canonical, indexing verdict, and any “Discovered — currently not indexed” or “Crawled — currently not indexed” reason. Start with `/`, `/services`, `/services/web-development`, `/services/custom-software`, `/services/mobile-development`, `/services/ai-machine-learning`, `/services/computer-vision`, `/industries`, `/industries/healthcare`, `/industries/fintech`, `/industries/logistics`, `/industries/manufacturing`, `/industries/retail`, `/industries/education`, `/projects`, `/insights`, then every canonical URL in the sitemap. Include the three project details and all seven published articles. Reinspect after deployment; retain dated screenshots or exports. Public `site:` searches are not a substitute for URL Inspection.

## 4. Structured data and technical SEO

**PASS — Existing graph:** `src/data/schema.ts` supplies one graph with `Organization`, `WebSite`, `WebPage`, page-specific `Service` or `BlogPosting`, `BreadcrumbList`, and FAQ where page content supports it. No ratings, reviews, legal name, founder or client claims were added. The route test checks unique `@id` values and canonical `WebPage.url` across public routes.

**PASS — Discovery files:** `server.ts` generates `robots.txt`, `sitemap.xml` and `llms.txt`. The live endpoints returned 200. Sitemap dates come from article content records; no build-time current date is inserted. Their accuracy still depends on editorial maintenance when content changes.

**NOT VERIFIED — External validators:** Google's Rich Results Test and Schema.org Validator were not run through an authenticated browser. Validate representative home, service, industry and article URLs after deployment. Valid JSON-LD does not guarantee a rich result.

## 5. On-page, content, industry and project review

**PASS — Route coverage:** The SEO test resolves all indexable static pages, service details, six full industry pages, three architecture projects and seven published articles. It checks title branding, nontrivial descriptions, one server-rendered H1, canonical schema URLs and internal links. Existing industry pages give direct answers, workflows, use cases, integrations, relevant services and FAQs. Service pages include direct answers and related projects/articles. Articles have related services and article links. Project pages label the work as conceptual prototypes rather than verified deployments.

**NOT VERIFIED — Editorial quality and image accessibility:** Code inspection found article featured-image alt text and project image descriptions, but no manual visual or assistive-technology audit of every image, H2/H3 sequence and mobile viewport was completed. Article bylines and structured-data authors use the organization name, The Apps Vertex; the owner should confirm any individual credit before adding people. Article publication dates are present; only actual later update dates are presented as updates.

## 6. AEO, GEO and crawler policy

**PASS — Answer content:** Existing home, service, industry and article pages provide direct answers and semantic sections. `llms.txt` lists canonical public content and describes nonindexable routes. This improves machine-readable access but offers no guarantee of AI citations or visibility.

**NEEDS OWNER ACTION — Crawler policy choice:** Current `robots.txt` permits Googlebot, Bingbot, OpenAI search/user retrieval and Claude search/user retrieval on public pages, while disallowing GPTBot, ClaudeBot, Google-Extended and Applebot-Extended. No policy was changed.

| Choice | Search and retrieval implication | Training / grounding implication |
| --- | --- | --- |
| Keep current policy | Conventional Google/Bing crawling and permitted AI search/retrieval paths remain available, subject to actual bot access and indexing. | OpenAI and Anthropic training crawlers remain disallowed. Google-Extended limits Google non-Search model training and grounding, including Gemini products outside Search; it does not by itself remove Google Search or Search AI features. |
| Allow training/extended tokens after approval | Does not promise ranking or citation gains. | May permit respective downstream training or non-Search grounding uses. Review publisher preference first. |
| Change CCBot policy after approval | `CCBot` is not explicitly blocked in the current file, so the general rule applies; verify actual crawling in logs. | Common Crawl publishes an open corpus used by varied downstream consumers. Blocking CCBot would reduce future Common Crawl inclusion, but would not retract already captured data. |

Provider explanations: [OpenAI crawler controls](https://developers.openai.com/api/docs/bots), [Google-Extended](https://developers.google.com/crawling/docs/google-extended), [Google Search AI controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls), [Anthropic bot controls](https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Common Crawl CCBot](https://www.commoncrawl.org/ccbot). Search/retrieval allowance is a technical permission, not evidence of a crawl or citation.

## 7. Performance and accessibility

**PASS — Build output:** The local Vite build succeeds. CSS is 63.59 kB (11.58 kB gzip); the main JS chunk is 523.89 kB (154.99 kB gzip) after the attribution update. Detail pages use lazy-loaded route chunks. Image variants and a homepage hero preload exist.

**NOT VERIFIED — User metrics:** No valid LCP, INP, CLS, mobile Lighthouse or CrUX measurements were collected, so no performance score is claimed. The >500 kB main chunk is a confirmed build warning and a follow-up optimization candidate. Before changing chunk boundaries, profile a production mobile trace to find which imports affect first load and measure any tradeoff in request count. No feature was removed to suppress the warning.

## 8. Validation results and files modified

| Check | Status | Result |
| --- | --- | --- |
| `npm.cmd run lint` | PASS | TypeScript check passed. |
| `npm.cmd run build` | PASS | Client and server bundles built; one 524 kB chunk warning. |
| `npm.cmd test` | PASS | Full suite: 15 passed, including the four new SEO checks. |
| `npm.cmd run test:security` | PASS | Two dedicated security checks passed. |
| `node --test tests/seo-contract.test.mjs` | PASS | Four new SEO contract checks passed independently. |
| Live sitemap parse and representative HTTP checks | PASS | 41 URLs, seven `<lastmod>`, no duplicate/off-domain locations; redirects and sample 404 behaved as above. |

**Files modified for this audit — FIXED:** `src/data/seo.ts`, `src/data/schema.ts`, `src/data/ssrHtml.ts`, `src/pages/InsightDetailPage.tsx`, `src/data/insights.ts`, `tests/seo-contract.test.mjs`, and this report. Pre-existing changes listed above remain outside this audit.

## 9. Remaining technical issues and owner actions

- **NEEDS OWNER ACTION — Identity:** Supply and approve the legal company name, registered business location, official email, telephone, founder/team biographies, official LinkedIn URL and other official social URLs. Verify ownership and publication permission. Then add only approved fields consistently to About, Contact, footer, privacy content and `Organization` schema (`sameAs` and `contactPoint` only with verified values).
- **NEEDS OWNER ACTION — Console evidence:** Provide Google Search Console and Bing Webmaster Tools access or dated exports for sitemap processing, URL Inspection, indexing exclusions and canonical selection. Submit/recheck the sitemap in Bing if absent.
- **NEEDS OWNER ACTION — Crawler policy:** Choose whether current training and grounding exclusions remain. Any `robots.txt` change requires explicit approval and a documented before/after comparison.
- **NEEDS OWNER ACTION — Authority:** Verify or create an official LinkedIn company profile; then consider accurate Clutch/software-directory profiles, relevant industry publications and guest articles. Register, contact or publish only with approval. Avoid unverified awards, reviews and case studies.
- **NOT VERIFIED — Performance:** Run PageSpeed Insights/Lighthouse on home, representative service, industry, project and article pages; capture mobile and desktop LCP/INP/CLS or field-data availability, then prioritize measured bottlenecks.
- **NOT VERIFIED — Production after deploy:** Recheck every sitemap route's status, canonical, robots, schema, H1 and image loading, plus the homepage and article dates. Local validation does not establish production behavior.

## 10. Deployment requirements

**NEEDS OWNER ACTION:** Review the diff and approve deployment/push explicitly. Publish through the existing deployment process, then verify the live site and console reports separately. This audit did not push, deploy, submit a sitemap, change crawler policy, publish an article, or contact a third party.
