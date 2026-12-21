# Phase 6 Implementation Report — International Keyword Research & 90-Day SEO Content Engine

**Brand:** The Apps Vertex  
**Date:** 2026-12-14  
**Phase Status:** Completed (Research, Strategy, Documentation & Justified Codebase Linking Refinements Verified)  
**Editorial Publication Status:** **0 Unapproved Articles Auto-Published** (All 15 planned Month 1–3 articles remain pending owner review and sign-off)

---

## 1. Executive Summary

Phase 6 established a grounded, international B2B SEO research foundation and a 90-day content engine for **The Apps Vertex** across **North America**, **Europe (UK & Continental EU)**, **Middle East / GCC**, **Asia-Pacific**, **South Asia**, and **Global Remote** commercial searches—without fabricating traffic/volume figures, generating thin regional doorway pages, claiming unverified physical offices, or publishing unapproved blog drafts.

### Key Deliverables Completed
1. **`docs/seo/PHASE-6-KEYWORD-RESEARCH.md`** — International keyword taxonomy across all 11 engineering services, buyer/comparison clusters, regional priorities across 6 macro-markets, EU native-language localization guidance (*Individuelle Softwareentwicklung*, *développement logiciel sur mesure*, *maatwerk software*, etc.), and explicit `Unavailable` metric transparency.
2. **`docs/seo/PHASE-6-COMPETITOR-ANALYSIS.md`** — Grounded benchmarking of **12 global/regional software engineering competitors** (ScienceSoft, thoughtbot, BairesDev, Softwire, Netguru, ELEKS, EPAM Systems, Thoughtworks, WorkingMouse, 10Pearls, Systems Limited, Folio3) plus regional specialists across Europe and South Asia.
3. **`docs/seo/PHASE-6-CONTENT-GAP-ANALYSIS.md`** — Audit of all **31 live indexable URLs** and **3 conditional/private `noindex` routes**, anti-cannibalization rules, and **15 prioritized commercial, technical, and BOFU content opportunities**.
4. **`docs/seo/PHASE-6-90-DAY-CONTENT-CALENDAR.md`** — 15 structured editorial briefs spanning Month 1 (Commercial & Foundational), Month 2 (Technical Authority), and Month 3 (Buyer-Intent & Vendor Evaluation), complete with outlines, target keywords, internal linking targets, CTAs, and owner review flags.
5. **Updated Core Architecture Docs:**
   - `docs/seo/KEYWORD-TO-URL-MAPPING.md` — Updated with global 6-region mapping, UK/Commonwealth *bespoke software* validation, EU localization policy, and separated Month 1–3 planned calendar URL reservations.
   - `docs/seo/INTERNAL-LINKING-STRATEGY.md` — Updated with Phase 6 cross-cluster improvements, SSR-to-React link parity rules, and the planned Month 1–3 linking map.
6. **Justified Low-Risk Codebase Improvements** — Closed live service-to-insight and SSR-to-React cross-linking gaps while keeping all existing service URLs, UI styling, `noindex` policies, and Phase 5 `robots.txt` rules untouched.

---

## 2. Files Inspected Before Implementation

- **SEO Strategy & Prior Phase Reports:** `docs/seo/PHASE-2-IMPLEMENTATION-REPORT.md`, `docs/seo/PHASE-4-IMPLEMENTATION-REPORT.md`, `docs/seo/PHASE-5-IMPLEMENTATION-REPORT.md`, `docs/seo/AI-DISCOVERABILITY-TEST-PLAN.md`, `docs/seo/KEYWORD-TO-URL-MAPPING.md`, `docs/seo/INTERNAL-LINKING-STRATEGY.md`
- **Application Data, Pages, & SSR Engine:** `src/config/brand.ts`, `src/data/seo.ts`, `src/data/schema.ts`, `src/data/services.ts`, `src/data/projects.ts`, `src/data/insights.ts`, `src/data/faqPricing.ts`, `src/data/comparisons.ts`, `src/data/ssrHtml.ts`, `src/pages/HomePage.tsx`, `src/pages/AboutPage.tsx`, `src/pages/ServicesPage.tsx`, `src/pages/ServiceDetailPage.tsx`, `src/pages/InsightsPage.tsx`, `src/pages/InsightDetailPage.tsx`, `src/pages/PricingPage.tsx`, `src/pages/ContactPage.tsx`, `src/components/Footer.tsx`, `server.ts`

---

## 3. Justified Codebase Changes Applied

Audit checks revealed specific internal linking and SSR parity gaps that could be improved safely without touching visual design, URL structures, or unapproved content:

1. **`src/data/insights.ts`**
   - Added `'mobile-development'` to `relatedServiceSlugs` on `designing-reliable-nodejs-apis` (whose content and FAQ explicitly cover shared OpenAPI contracts for mobile and web clients—previously zero insight articles linked outward to `/services/mobile-development`).
   - Added `'cloud-devops'` to `relatedServiceSlugs` on `modern-enterprise-software-architecture`.
2. **`src/pages/InsightDetailPage.tsx`**
   - Upgraded the bottom CTA link from generic `/start-a-project` to pre-filled `/start-a-project?service=<primary-related-service>` matching `ServiceDetailPage.tsx`.
   - Added a subtle `Compare Engagement Models` link (`/pricing`) beside the bottom action bar so commercial-ready engineering readers can evaluate delivery structures directly.
3. **`src/pages/InsightsPage.tsx`**
   - Added a bottom cross-navigation cluster strip (`/services`, `/pricing`, `/projects`, `/start-a-project`) using existing `#000000` / `#88FF2A` / `border-white/15` styling consistent with `ServicesPage.tsx` and `PricingPage.tsx`.
4. **`src/data/ssrHtml.ts`**
   - Updated `renderInsightsIndexMain()` to expose `/services`, `/pricing`, `/projects`, and `/start-a-project` links in initial SSR HTML.
   - Updated `renderInsightDetailMain()` to render `Related Engineering Guides` (`article.relatedSlugs`), `/pricing` (`Compare Engagement Models`), and the pre-filled `/start-a-project?service=...` CTA link so search/AI crawlers receive complete React-equivalent cluster links on first byte.

### Deliberately Excluded Changes (Strict Integrity Compliance)
- **No auto-published articles:** `INSIGHTS` stays at **6 verified articles** (`31` indexable URLs in `/sitemap.xml`) until owner review approves individual Month 1–3 calendar briefs.
- **No thin geo-doorway pages or unverified offices:** Retained honest English global positioning across `/` and `src/config/brand.ts`.
- **No `robots.txt` regressions:** Preserved exact Phase 5 owner-approved rules (`GPTBot`, `Google-Extended`, `ClaudeBot`, `Applebot-Extended` disallowed; search and retrieval crawlers permitted).
- **No fabricated metrics:** Search volume, KD, CPC, and traffic fields in `PHASE-6-KEYWORD-RESEARCH.md` remain marked `Unavailable` / `Not verified`.

---

## 4. Research Sources Consulted (`2026-12-14`)

Live web search (`search_web`) was conducted to verify international market terminology, EU localization expectations, and real B2B competitor positioning across:
- Competitor service, pricing, and editorial benchmarks (`scnsoft.com`, `thoughtbot.com`, `bairesdev.com`, `softwire.com`, `netguru.com`, `eleks.com`, `epam.com`, `thoughtworks.com`, `workingmouse.com.au`, `10pearls.com`, `systemsltd.com`, `folio3.com`, `nix-united.com`, `pixelmatters.com`, `softfluent.fr`, `zedrox.nl`, `incoqnito.io`, `selleo.com`, `litslink.com`, `tech-stack.com`).
- International B2B procurement & RFP evaluation guides (`clutch.co`, `leobit.com`, `blackthorn-vision.com`, `fullstack.com`, `codieshub.com`).
- Technical standards referenced in editorial calendar outlines (`web.dev`, `react.dev`, `nextjs.org`, `nodejs.org`, `postgresql.org`, `owasp.org`, `nist.gov`, `docs.aws.amazon.com`, `developer.hashicorp.com/terraform`, `kubernetes.io`, `w3.org`).

---

## 5. Verification Results (Explicitly Separated by Environment)

### A. Build-Time Verification (Executed — Passed)
- **`npx tsc --noEmit`**: Passed (`exit code 0`, zero TypeScript errors).
- **`npm run build` (`vite build`)**: Passed (`exit code 0`, built `dist/` cleanly in 1.15s).
- **Final `compile_applet` + `lint_applet`**: Co-executed after final edits (see verification turn result).

### B. Local Production Server Verification (Executed — Passed)
Tested against `NODE_ENV=production PORT=3459 node server.ts` (`data/leads.json` backed up and restored cleanly):
- **`/api/health`**: `HTTP 200`, `{"ok":true,"status":"healthy","brand":"The Apps Vertex"}`.
- **API Input Validation (`POST /api/contact` invalid email)**: `HTTP 400` returned without mutating lead storage.
- **`/sitemap.xml`**: `HTTP 200`, exact **31 indexable URLs**, zero leaked `/admin`, `/team`, `/testimonials`, or unapproved Month 1–3 planned article slugs.
- **All 31 Indexable Routes Crawl Check**:
  - `HTTP 200` on all 31 routes (`0` route failures).
  - **31/31 unique `<title>` tags** and **31/31 unique `<meta name="description">` tags**.
  - **31/31 exact clean `<link rel="canonical">`** tags matching configured origin.
  - **31/31 routes with `1` `<h1>`** inside SSR `<div id="root">`.
  - **31/31 routes with valid single `<script id="tav-structured-data">`** JSON-LD `@graph`.
  - **31 unique internal SSR `href` paths checked**: **0 broken links** (`0` responses >= 400).
- **Phase 6 SSR Link Parity Verification**:
  - `/insights/designing-reliable-nodejs-apis` includes `/services/mobile-development`, `Related Engineering Guides`, `/pricing`, and `/start-a-project?service=backend-api-development`.
  - `/insights/modern-enterprise-software-architecture` includes `/services/cloud-devops`.
  - `/insights` includes `/services` and `/pricing`.
- **Special Routes & Crawler Files**:
  - `/team` & `/testimonials`: `HTTP 200`, `<meta name="robots" content="noindex, follow" />`.
  - `/admin`: `HTTP 200`, `<meta name="robots" content="noindex, nofollow" />`.
  - `/services/`: `HTTP 301` redirect to `/services`.
  - `/phase6-nonexistent-route`: `HTTP 404`, `<meta name="robots" content="noindex, nofollow" />`.
  - `/robots.txt` & `/llms.txt`: Intact and serving Phase 5 approved rules and brand/service summary.

### C. Live Deployed Cloud Run Verification (Not Executed in This Workspace Check)
- External requests to the deployed public production domain should be spot-checked after Cloud Run deployment finishes (`curl -I` on `/`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/insights/designing-reliable-nodejs-apis`).

### D. External Search Engine & AI Platform Verification (Not Executed — Pending Live Domain Tools)
- Keyword search volume/KD verification via **Google Keyword Planner**, **Google Search Console**, **Ahrefs**, or **Semrush** has not been executed and remains pending account telemetry.
- Post-deployment indexing and citation checks in **Google Search Console**, **Bing Webmaster Tools**, **ChatGPT Search**, **Claude Search**, **Perplexity**, and **Google AI Overviews** follow the procedure in `docs/seo/AI-DISCOVERABILITY-TEST-PLAN.md`.

---

## 6. Owner Decisions & Approvals Required Next

1. **Approve Month 1–3 Editorial Drafting Queue (`docs/seo/PHASE-6-90-DAY-CONTENT-CALENDAR.md`):** Confirm which of the 15 planned articles should be drafted and published first (recommended initial batch: Article 02 *Dedicated Development Team vs. Fixed-Scope Agency*, Article 11 *Custom Software Cost Guide*, Article 14 *How to Choose a Software Development Partner*, and Article 01 *Legacy Application Modernization Strategy*).
2. **Confirm Commercial Language & Legal Review Scope:** Review pricing-adjacent phrasing (Articles 02, 11, 13) and IP/SLA checklist language (Article 15) prior to publication.
3. **Continental Europe Localization Decision (`DE` / `FR`):** Decide later whether German (`/de/`) or French (`/fr/`) service landing pages are commercially justified once native B2B editorial QA is available.
4. **External Search Console & Keyword Telemetry:** Connect the production domain to Google Search Console and Bing Webmaster Tools and supply keyword planner exports if exact regional search volume prioritization is desired before Month 2 drafting.
