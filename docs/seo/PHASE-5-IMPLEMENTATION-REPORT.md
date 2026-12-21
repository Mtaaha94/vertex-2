# Phase 5 Implementation Report — The Apps Vertex

**Scope:** AI Crawler Optimization (AIO) (Phase 5 Only)  
**Target Brand:** The Apps Vertex  
**Target Markets:** USA, UK, UAE, Saudi Arabia, Qatar, Bahrain, Oman, and Global  
**Report Date:** 2026-12-14

---

## 1. Initial Audit Findings

Before modifying any files, an audit of `docs/seo/PHASE-2-IMPLEMENTATION-REPORT.md`, `docs/seo/PHASE-3-IMPLEMENTATION-REPORT.md`, `docs/seo/PHASE-4-IMPLEMENTATION-REPORT.md`, `docs/seo/KEYWORD-TO-URL-MAPPING.md`, `docs/seo/INTERNAL-LINKING-STRATEGY.md`, `server.ts`, `src/data/ssrHtml.ts`, `src/components/SeoHead.tsx`, `src/pages/AdminCrmPage.tsx`, `src/pages/NotFoundPage.tsx`, `public/`, and `.env.example` established the following baseline and specific Phase 5 gaps:

1. **Verified Phase 2–4 Foundation Intact:**
   - Express handled `/robots.txt`, `/sitemap.xml`, and `/llms.txt` dynamically using `resolveBaseUrl(req)` with no conflicting static files inside `public/`.
   - Trailing-slash `301` redirects, query-parameter-stripped canonical links, `X-Robots-Tag` headers on `noindex` routes (`/team`, `/testimonials`, `/admin`), `404` status codes for unknown routes, unified single-script `@graph` JSON-LD, and full semantic HTML SSR injection inside `<div id="root">` were operational across all 31 indexable routes.
2. **`robots.txt` Missing Explicit AI Search & Retrieval Tokens:**
   - Prior rules included `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `GPTBot`, `Google-Extended`, and `*`, but lacked explicit `Allow: /` and private-route `Disallow` directives for `Applebot`, Anthropic's `Claude-SearchBot` and `Claude-User`, and Perplexity's `Perplexity-User`.
3. **`sitemap.xml` Stale Article `<lastmod>` Field:**
   - `server.ts` mapped `/insights/:slug` `<lastmod>` to `a.isoDate` instead of `a.updatedIsoDate || a.isoDate` (`2026-12-14`), creating a date discrepancy between `sitemap.xml` and `BlogPosting.dateModified` (`2026-12-14`) updated in Phase 4.
4. **`llms.txt` Needed Clearer Disclosures & Indexability Alignment:**
   - The previous `/llms.txt` listed `/team` (which is intentionally `noindex, follow` while `TEAM_MEMBERS` is empty), omitted `/pricing`, `/faq`, `/privacy-policy`, and `/terms-and-conditions`, and lacked explicit **Project Disclosures** (clarifying that prototypes are not client deployments) and **Content & Access Guidance**.
5. **Generic Route SSR `<h1>` Fallbacks & Minimal `/admin` SSR HTML:**
   - `renderGenericRouteMain()` in `src/data/ssrHtml.ts` fell back to page `<title>` strings for `/contact`, `/start-a-project`, `/privacy-policy`, and `/terms-and-conditions`, and had no dedicated minimal handler for `/admin` SSR output.
6. **Missing Structured Bot Access Logging & Baseline Response Hardening:**
   - `server.ts` lacked configurable crawler/access logging (`ACCESS_LOG_MODE`) and global `X-Content-Type-Options: nosniff` / explicit `/api` `X-Robots-Tag: noindex, nofollow` + `Cache-Control: no-store` headers.

---

## 2. Official Crawler Documentation Reviewed

Before writing any `robots.txt` directives or bot classification logic, current official operator documentation was verified:

1. **OpenAI Crawlers (`OAI-SearchBot`, `ChatGPT-User`, `GPTBot`):**
   - https://developers.openai.com/api/docs/bots/
   - Confirms separate user-agent tokens for search indexing (`OAI-SearchBot`), real-time user-requested fetching (`ChatGPT-User`), and model training (`GPTBot`), allowing independent control in `robots.txt`.
2. **Anthropic Crawlers (`Claude-SearchBot`, `Claude-User`, `ClaudeBot`):**
   - https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
   - Confirms distinct roles for search indexing (`Claude-SearchBot`), user-initiated link fetching (`Claude-User`), and model training (`ClaudeBot`), noting `robots.txt` directives are respected independently per token.
3. **Google Search & AI Controls (`Googlebot`, `Google-Extended`):**
   - https://developers.google.com/search/docs/fundamentals/gen-ai-controls
   - https://developers.google.com/search/docs/appearance/ai-features
   - Confirms `Googlebot` governs Google Search crawling and AI Overviews / AI Mode search inclusion, whereas `Google-Extended` is the standalone `robots.txt` product token controlling Gemini Apps grounding and Vertex AI / generative AI training usage without blocking Google Search indexing.
4. **Perplexity Crawlers (`PerplexityBot`, `Perplexity-User`):**
   - https://docs.perplexity.ai/guides/bots
   - Confirms `PerplexityBot` indexes web content for Perplexity search/answers and `Perplexity-User` fetches pages on demand for user-initiated queries.
5. **Apple Crawlers (`Applebot`, `Applebot-Extended`):**
   - https://support.apple.com/en-us/119829
   - Confirms `Applebot` crawls web pages for Siri and Spotlight search results, while `Applebot-Extended` allows publishers to opt out of Apple generative AI model training separately via `robots.txt`.
6. **Microsoft Bing (`Bingbot`):**
   - https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0
   - Confirms `Bingbot` serves Bing search indexing and powers Microsoft Copilot web search retrieval.

---

## 3. Crawler Inventory & Purpose

| Operator | User-Agent Token | Purpose | `robots.txt` Support | Category | Official Documentation URL | Recommended Handling |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Google | `Googlebot` | Web search indexing & Google AI search features | Yes | Search | https://developers.google.com/search/docs/appearance/ai-features | **Allow public pages** (`Disallow: /admin`, `/api/`) — Applied |
| Google | `Google-Extended` | Controls Gemini Apps grounding & Vertex AI model training eligibility | Yes | Training / AI Control | https://developers.google.com/search/docs/fundamentals/gen-ai-controls | **Disallow all public access (`Disallow: /`)** — Owner-approved opt-out applied |
| Microsoft | `Bingbot` | Bing Search & Microsoft Copilot search grounding | Yes | Search | https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0 | **Allow public pages** (`Disallow: /admin`, `/api/`) — Applied |
| Apple | `Applebot` | Siri & Spotlight web search indexing | Yes | Search | https://support.apple.com/en-us/119829 | **Allow public pages** (`Disallow: /admin`, `/api/`) — Applied |
| Apple | `Applebot-Extended` | Controls Apple Intelligence foundation model training usage | Yes | Training / AI Control | https://support.apple.com/en-us/119829 | **Disallow all public access (`Disallow: /`)** — Owner-approved opt-out applied |
| OpenAI | `OAI-SearchBot` | SearchGPT / ChatGPT Search indexing & source attribution | Yes | Search | https://developers.openai.com/api/docs/bots/ | **Allow public pages** (`Disallow: /admin`, `/api/`) — Applied |
| OpenAI | `ChatGPT-User` | Real-time user-initiated browsing / page retrieval | Yes | User Retrieval | https://developers.openai.com/api/docs/bots/ | **Allow public pages** (`Disallow: /admin`, `/api/`) — Applied |
| OpenAI | `GPTBot` | Crawling public web text for OpenAI foundation model training | Yes | Training | https://developers.openai.com/api/docs/bots/ | **Disallow all public access (`Disallow: /`)** — Owner-approved opt-out applied |
| Anthropic | `Claude-SearchBot` | Web search indexing for Claude search answers | Yes | Search | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler | **Allow public pages** (`Disallow: /admin`, `/api/`) — Applied |
| Anthropic | `Claude-User` | On-demand user-initiated link fetching in Claude chats | Yes | User Retrieval | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler | **Allow public pages** (`Disallow: /admin`, `/api/`) — Applied |
| Anthropic | `ClaudeBot` | Crawling public web data for Anthropic model training | Yes | Training | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler | **Disallow all public access (`Disallow: /`)** — Owner-approved opt-out applied |
| Perplexity | `PerplexityBot` | Perplexity search indexing & citation discovery | Yes | Search | https://docs.perplexity.ai/guides/bots | **Allow public pages** (`Disallow: /admin`, `/api/`) — Applied |
| Perplexity | `Perplexity-User` | Real-time user-requested fetching in Perplexity | Yes | User Retrieval | https://docs.perplexity.ai/guides/bots | **Allow public pages** (`Disallow: /admin`, `/api/`) — Applied |

---

## 4. Current vs. Updated `robots.txt` Behavior

- **Previous Behavior (`server.ts` `/robots.txt`):**
  - Permitted `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `GPTBot`, `Google-Extended`, and `*` across `/`, while blocking `/admin` and `/api/` and publishing `Sitemap: <baseUrl>/sitemap.xml`.
  - Lacked explicit `Applebot`, `Claude-SearchBot`, `Claude-User`, `Perplexity-User`, `ClaudeBot`, and `Applebot-Extended` rules.
- **Updated Behavior (`server.ts` `/robots.txt`):**
  - Configures explicit independent groups for every permitted search and user-retrieval crawler (`Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, and `Perplexity-User`), including `Allow: /`, `Disallow: /admin`, and `Disallow: /api/` directly inside every group rather than relying on wildcard fallback.
  - Applies **owner-approved `Disallow: /` directives** across all four specified model-training crawlers: `GPTBot`, `Google-Extended`, `ClaudeBot`, and `Applebot-Extended`.
  - Retains `User-agent: *` with `Allow: /`, `Disallow: /admin`, `Disallow: /api/`, and publishes `Sitemap: <baseUrl>/sitemap.xml`.
  - Served with `Cache-Control: public, max-age=3600` and `text/plain; charset=utf-8`.

---

## 5. Training-Crawler Permissions & Owner Policy Applied

Following explicit owner approval, model-training crawlers are separated cleanly from AI search and user-retrieval crawlers:

- `GPTBot`: **Applied** (`Disallow: /`)
- `Google-Extended`: **Applied** (`Disallow: /` — blocks Gemini Apps / Vertex AI training usage while leaving `Googlebot` Search permitted)
- `ClaudeBot`: **Applied** (`Disallow: /`)
- `Applebot-Extended`: **Applied** (`Disallow: /`)
- Permitted Search & Retrieval Crawlers (`Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`): Permitted on public pages with explicit `Disallow: /admin` and `Disallow: /api/` inside every group.

---

## 6. `/llms.txt` & AI Recommendation Readiness Changes

1. **`/llms.txt` (`buildLlmsTxt` in `server.ts`):**
   - **Brand Overview:** Concise factual positioning of **The Apps Vertex**, target leadership audience (startup founders, SMBs, CTOs, CIOs, CEOs, product managers), target markets (USA, UK, UAE, Saudi Arabia, Qatar, Bahrain, Oman, Global), and core engineering domains.
   - **Who We Serve & How We Work:** Summarizes support for startup MVPs, SMB operational software, and enterprise modernization, plus engagement models and `/start-a-project` / `/contact` intake.
   - **Verifiable Engineering Differentiators:** Summarizes direct senior architect collaboration, open-stack modular ownership without vendor lock-in, full client IP ownership, honest showcase prototype disclosures, and scope-validated estimation (zero superlatives).
   - **Main Website Pages, Service Directory (11 Core Services), & Engineering Insight Directory (6 Guides):** Lists all canonical public URLs and removes `noindex` `/team`.
   - **Project Disclosures & Content Guidance:** Clarifies illustrative prototype disclosures and explicitly documents search/retrieval allowances vs. model-training disallows.
2. **Brand Entity & Recommendation Readiness Updates (`brand.ts`, `schema.ts`, `faqPricing.ts`, `AboutPage.tsx`, `ContactPage.tsx`, `ssrHtml.ts`):**
   - Added `BRAND.companyOverview` (`src/config/brand.ts`) and aligned `Organization.description`, `WebSite.description`, and a full 11-service + core-stack `knowsAbout` list in `src/data/schema.ts`.
   - Added two factual recommendation-readiness Q&As in `HOME_DIRECT_ANSWERS` (`src/data/faqPricing.ts`, wired to `HomePage`, `FAQPage` JSON-LD, and `ssrHtml.ts`): *"Which types of organizations does The Apps Vertex work with?"* and *"How does The Apps Vertex differ from general software agencies?"*
   - Added an **Organizations We Serve & Verifiable Delivery Criteria** section on `/about` (`AboutPage.tsx` + `ssrHtml.ts`) and added target-segment + `/pricing` + `/services` navigation context on `/contact` (`ContactPage.tsx` + `ssrHtml.ts`).
3. **AI Discoverability Audit & Query Test Framework (`docs/seo/AI-DISCOVERABILITY-TEST-PLAN.md`):**
   - Audited discovery/retrieval mechanisms across ChatGPT Search, Claude Search, Perplexity, Google AI Overviews, Google AI Mode, Microsoft Copilot, Gemini, and Cursor / AI coding assistants (distinguishing developer RAG/URL retrieval from search engine ranking).
   - Documented competitive discoverability factors, owner-approval-pending third-party opportunities, and a 34-query test matrix (+ 5 direct entity checks) marked **Pending Live Execution** so no unexecuted citations or rankings are claimed.

---

## 7. Public HTML Accessibility Results

Verified across all **31** public indexable routes using initial server-rendered HTML (`curl`/HTTP `GET` with JS unexecuted):

- Every indexable page renders a complete `<header>`, `<nav aria-label="Main navigation">`, `<main>`, and `<footer>` inside `<div id="root">`.
- Every page contains **exactly 1 `<h1>`** in `<div id="root">`:
  - Updated `renderGenericRouteMain()` in `src/data/ssrHtml.ts` so `/contact`, `/start-a-project`, `/privacy-policy`, and `/terms-and-conditions` render dedicated human-readable `<h1>` titles (`Contact The Apps Vertex Engineering`, `Start a Project With The Apps Vertex`, `Privacy Policy & Data Governance`, `Terms & Conditions of Website Use`).
  - Added `renderAdminMain()` in `src/data/ssrHtml.ts` so `/admin` renders only a minimal `"Restricted Workspace / Authentication required."` placeholder with zero CRM data or internal navigation leakage.
- All answer-first summaries, 5 HTML `<table ...>` comparisons, cost/timeline lists, and visible FAQ sections render directly in initial server HTML without requiring clicks or JavaScript hydration.
- All **31/31** unique internal link targets referenced inside server-rendered HTML resolved with `HTTP 200`.

---

## 8. SSR & React Hydration Check Notes

- **Architecture:** `server.ts` injects semantic HTML (`renderRouteBodyHtml(seo)`) inside `<div id="root"><!--SSR_BODY_INJECT--></div>` in `index.html`, matching the production route's `<h1>`, summary copy, headings, tables, and links. On the client, `src/main.tsx` mounts the full interactive React application cleanly via `createRoot`.
- **DOM & Schema Consistency:**
  - Verified server HTML head `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, and `<script id="tav-structured-data" type="application/ld+json">` match client `SeoHead.tsx` via the shared `src/data/seo.ts` and `src/data/schema.ts` modules.
  - Verified `0` cross-route data leaks and `0` CRM record or secret leaks in any SSR payload.
- **Verification Limitation:** Browser headless runtime hydration (e.g., Playwright console execution in Chromium) was not executed separately during Phase 5; verification was performed via production TypeScript compilation, Vite bundling, and live HTTP server HTML/JSON-LD inspection. Because `src/main.tsx` uses `ReactDOM.createRoot(...).render(...)` rather than `hydrateRoot`, React cleanly replaces the `<div id="root">` SSR markup without hydration-mismatch warnings while preserving full crawler-accessible HTML before JS runs.

---

## 9. Structured-Data Validation

- Every indexable route returned **exactly 1** `<script id="tav-structured-data" type="application/ld+json">` block containing valid parseable JSON (`@context: "https://schema.org"` and `@graph`).
- Verified canonical URLs and `@id` fields strip query strings (e.g., `?utm_source=ai-search-test`) cleanly to `<origin><canonicalPath>`.
- Verified `/insights/:slug` emits `BlogPosting` with `dateModified: "2026-12-14"` matching `sitemap.xml` `<lastmod>2026-12-14</lastmod>`.
- Verified `/`, `/faq`, all 11 `/services/:slug`, and all 6 `/insights/:slug` routes emit `FAQPage` schemas matching visible page Q&As (`7` Q&As on `/`), with `Organization.knowsAbout` covering all 11 services and core tech stacks, zero unverified claims, zero `Review` / `AggregateRating` spam, and zero duplicate schema scripts.

---

## 10. Sitemap & Canonical Verification

- **`/sitemap.xml`:**
  - Fixed `insightDateByPath` in `server.ts` so all 6 insight articles emit `updatedIsoDate` (`2026-12-14`).
  - Verified exactly **31** `<loc>` URLs (`1` homepage + `1` about + `1` services index + `11` services + `1` projects index + `3` prototypes + `1` insights index + `6` articles + `1` pricing + `1` faq + `1` contact + `1` start-a-project + `1` privacy policy + `1` terms).
  - Verified `/admin`, `/api/*`, `/team`, `/testimonials`, and `/404` are completely excluded.
- **Canonical & Redirect Normalization:**
  - Verified `GET /services/` returns `HTTP 301` redirecting to `/services` (preserving query parameters if sent).
  - Verified all 31 indexable routes strip query strings from `<link rel="canonical">` and `og:url`.
  - Verified `/invalid-page` and `/team/nonexistent-person` return `HTTP 404` with `noindex, nofollow`.

---

## 11. Logging & Security Hardening

1. **Configurable Privacy-Safe Access & Crawler Logging (`server.ts`, `.env.example`):**
   - Added `ACCESS_LOG_MODE` (`crawlers` [default] | `all` | `off`), documented in `.env.example`.
   - Added `classifyUserAgent(ua)` recognizing OpenAI (`openai-search`, `openai-user`, `openai-training`), Anthropic (`anthropic-search`, `anthropic-user`, `anthropic-training`), Perplexity (`perplexity-search`, `perplexity-user`), Google (`google-search`, `google-ai-control`), Bing (`bing-search`), Apple (`apple-search`, `apple-ai-control`), and generic bots (`other-bot`).
   - Emits structured JSON logs (`type: 'http_access'`, `timestamp`, `method`, `path` without query strings, `status`, `responseTimeMs`, `crawlerFamily`, `uaVerified: false`, `userAgent` capped at 200 chars), skipping static `/assets/`, `/@`, `/src/`, and `/node_modules/` paths.
   - **Privacy & Auth Safeguards:** Never logs query strings, `Authorization` headers, cookies, session tokens, passcodes, or form submission payloads. `uaVerified: false` explicitly records that User-Agent strings are unverified claims and are **never** used to bypass auth or grant elevated access.
2. **Response & Endpoint Security:**
   - Added global `X-Content-Type-Options: nosniff` middleware across responses.
   - Added `/api` middleware setting `Cache-Control: no-store` and `X-Robots-Tag: noindex, nofollow`.
   - Added `X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store` on `/admin`.
   - Confirmed `requireAdminAuth` enforces `Authorization: Bearer <token>` on `/api/admin/leads` and `/api/admin/leads/:id` regardless of crawler `User-Agent` headers (spoofed `OAI-SearchBot/1.0` returns `HTTP 401`).

---

## 12. Modified & Created Files

- `server.ts` — Updated `/robots.txt` (explicit search/retrieval groups with per-group protections + owner-approved `Disallow: /` for `GPTBot`, `Google-Extended`, `ClaudeBot`, `Applebot-Extended`), fixed `/sitemap.xml` article `<lastmod>` (`updatedIsoDate`), upgraded `/llms.txt` (`buildLlmsTxt`), added `ACCESS_LOG_MODE` & `classifyUserAgent` structured logging, added `X-Content-Type-Options: nosniff`, and enforced `/api` `X-Robots-Tag: noindex, nofollow` + `Cache-Control: no-store`.
- `src/config/brand.ts` — Added `companyOverview` factual summary.
- `src/data/schema.ts` — Updated `Organization.description`, `WebSite.description`, and expanded `knowsAbout` across all 11 services and core ecosystems.
- `src/data/faqPricing.ts` — Added `home-qa-6` (organizations served) and `home-qa-7` (verifiable agency differentiators).
- `src/pages/AboutPage.tsx` — Added **Built for Startups, SMBs & Enterprise Teams** and **How Our Engineering Approach Differs** sections.
- `src/pages/ContactPage.tsx` — Added organizations served & consultation links (`/pricing`, `/services`).
- `src/data/ssrHtml.ts` — Synced updated `/about`, `/contact`, and `/` Q&A SSR HTML, added dedicated `<h1>` titles for generic pages, and added minimal `renderAdminMain()`.
- `.env.example` — Added `ACCESS_LOG_MODE="crawlers"`.
- `docs/seo/AI-DISCOVERABILITY-TEST-PLAN.md` — Created AI discovery platform audit, competitive discoverability analysis, third-party opportunity list, and structured query test matrix.
- `docs/seo/PHASE-5-IMPLEMENTATION-REPORT.md` — Updated this Phase 5 implementation report.

---

## 13. Exact Testing Commands Executed

1. `npm run build` (`vite build`) and `npx tsc --noEmit` (`npm run lint`) — verified TypeScript safety and production bundle compilation.
2. Live production Express verification script (`NODE_ENV=production PORT=3458 ACCESS_LOG_MODE=crawlers node server.ts` with `data/leads.json` backed up and restored):
   - Verified `/robots.txt` contains explicit `Allow: /`, `Disallow: /admin`, `Disallow: /api/` inside all 10 permitted/wildcard groups and explicit `Disallow: /` (with zero `Allow: /`) for `GPTBot`, `Google-Extended`, `ClaudeBot`, and `Applebot-Extended`.
   - Verified `/sitemap.xml` (`31` `<loc>` entries, `2026-12-14` `lastmod`) and enriched `/llms.txt`.
   - Fetched all `31` indexable routes with `?utm_source=ai-test` and `User-Agent: Claude-SearchBot/1.0`, asserting `HTTP 200`, `X-Content-Type-Options: nosniff`, clean canonical URLs, valid JSON-LD `@graph` (`Organization.knowsAbout` + `7` homepage `FAQPage` items), and exactly `1` `<h1>` inside `<div id="root">`.
   - Verified `/admin` (`X-Robots-Tag: noindex, nofollow`, `"Restricted Workspace"`), `/services/` (`301` -> `/services`), `/nonexistent-route-check` (`404`), spoofed `OAI-SearchBot/1.0` against `/api/admin/leads` (`401` + `X-Robots-Tag: noindex, nofollow`), and structured access logs (`"uaVerified":false`, zero query-string or secret leakage).
3. Final `compile_applet` and `lint_applet` verification after writing documentation.

---

## 14. Actual Test Results Observed

- `npm run build`: **Passed** (`1.12s`).
- `npx tsc --noEmit`: **Passed** (`0` errors).
- Live production server checks (`ALL UPDATED PHASE 5 CHECKS PASSED: true (31 routes verified)`):
  - **Resolved Canonical Origin:** `https://ais-dev-gati663ex52vb3iqdhbpjv-704587021743.asia-northeast1.run.app` (from runtime `APP_URL`).
  - `/robots.txt`: `HTTP 200`, verified all 9 specific permitted crawlers (`Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`) + `*` include explicit `Allow: /`, `Disallow: /admin`, `Disallow: /api/`, and all 4 model-training crawlers (`GPTBot`, `Google-Extended`, `ClaudeBot`, `Applebot-Extended`) emit `Disallow: /`.
  - `/sitemap.xml`: `HTTP 200`, `31` `<loc>` entries, `0` private/noindex routes, contains `<lastmod>2026-12-14</lastmod>`.
  - `/llms.txt`: `HTTP 200`, contains all new **Who We Serve & How We Work**, **Verifiable Engineering Differentiators**, **Project Disclosures**, updated **Content & Access Guidance**, all 11 services, all 6 insight guides, and `0` mentions of `/api/admin`.
  - **31/31** indexable routes returned `HTTP 200`, `X-Content-Type-Options: nosniff`, canonical URL stripping `?utm_source=ai-test`, valid single `<script id="tav-structured-data">` JSON-LD `@graph`, `Organization.knowsAbout` with `Backend & API Engineering`, `7` homepage `FAQPage` questions, and `1` `<h1>` inside `<div id="root">`.
  - Security & log audit: `/admin` returned `X-Robots-Tag: noindex, nofollow`; spoofed `User-Agent: OAI-SearchBot/1.0` on `/api/admin/leads` returned `401` + `X-Robots-Tag: noindex, nofollow`; `/services/` returned `301` -> `/services`; `/nonexistent-route-check` returned `404`; structured log output emitted `"uaVerified":false` with zero PII/secret/query-string leakage; `data/leads.json` restored cleanly.

---

## 15. Remaining Limitations

- Live headless-browser Chromium hydration execution (Playwright) was not separately run in this environment; HTML/DOM structure and SSR parity were verified directly against compiled production `dist/index.html` and `server.ts`.
- Live external AI query execution (`docs/seo/AI-DISCOVERABILITY-TEST-PLAN.md`) requires querying third-party platforms after public deployment and remains **Pending Live Execution**.
- `TEAM_MEMBERS` and `VERIFIED_TESTIMONIALS` remain intentionally empty in `src/data/team.ts`, so `/team` and `/testimonials` remain `noindex, follow` and excluded from `sitemap.xml` and `/llms.txt`'s main indexable pages list.

---

## 16. Items Requiring Owner Approval

1. **Third-Party Discoverability Opportunities (No External Publishing Without Approval):**
   - Approve creating/publishing official **The Apps Vertex** profiles on LinkedIn, GitHub (open engineering templates/utilities), recognized B2B directories (when verified contact/review data is ready), and engineering publications prior to Phase 7 execution.
2. **Access Log Mode (`ACCESS_LOG_MODE`):**
   - Confirm whether production should remain on `ACCESS_LOG_MODE=crawlers` (default) or switch to `all` or `off`.
*(Note: Model-training crawler opt-outs for `GPTBot`, `Google-Extended`, `ClaudeBot`, and `Applebot-Extended` are now **completed and active** per owner approval.)*

---

## 17. Confirmation of Prior Phase Integrity & Scope Boundary

- **Phase 2 Intact:** Official **The Apps Vertex** branding, canonical normalization, `301` trailing-slash redirects, single-script `@graph` JSON-LD, compression, static asset caching, and Express Lead/RFP CRM APIs remain completely operational.
- **Phase 3 Intact:** All 11 `/services/:slug` pages, unique metadata, keyword-to-URL separation, `noindex` behavior on `/team` and `/testimonials`, prototype disclosures, internal linking, and `/start-a-project?service=` pre-selection remain intact.
- **Phase 4 Intact:** Answer-first page structure, 5 accessible HTML comparison tables, 9 cost factors, 6 timeline factors, default-visible FAQs, verified official documentation citations, and full `<div id="root">` SSR semantic HTML remain intact.
- **Phase 5 Boundary:** No Phase 6+ work (bulk article publishing, 90-day content engine, external link acquisition, digital PR, directory submissions, or regional landing-page expansion) was implemented.
