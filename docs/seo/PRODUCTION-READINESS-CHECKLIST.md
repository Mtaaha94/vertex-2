# Production Readiness Checklist

**Audit date:** 2026-12-15
**Final decision:** NOT READY

## Status key

- **PASS** — directly verified and working
- **PARTIAL** — implemented but incompletely verified or configured
- **FAIL** — verified issue or blocker
- **NOT TESTED** — verification was not possible
- **OWNER ACTION** — requires owner information, approval or access

| Item | Status | Evidence | Actual observed behavior | Risk / impact | Next action | Responsible |
|---|---|---|---|---|---|---|
| TypeScript and build | PASS | package.json; npm run lint/build | Lint passed; production build passed | Build regressions can be caught before release | Add both to CI | Developer |
| Production route coverage | PARTIAL | src/App.tsx; server.ts | Representative public/detail routes returned 200; not every route was browser-crawled | Broken or untested route links may remain | Automated crawl all data-generated routes | Developer |
| HTTP 404 behavior | PASS | server.ts | Unknown routes and `/404` returned 404 | Bad URLs are not soft 404s | Keep fallback behavior | Developer |
| Canonical URLs | PARTIAL | server.ts; src/data/schema.ts | Canonical URLs are generated from host or `APP_URL`; host fallback was observed | Wrong production hostname risk | Set verified `APP_URL` | Owner |
| Title, description and H1 | PARTIAL | src/data/seo.ts; src/data/schema.ts | Representative SSR pages had title, description and H1; full route crawl pending | Incomplete metadata could affect indexing | Crawl all routes | Developer |
| Robots/X-Robots | PASS | server.ts | Public pages indexable; team/testimonials/admin/API are noindex/private | Search crawler behavior is controlled | Preserve policy | Developer |
| Sitemap | PASS | server.ts | Public route entries returned XML; draft article slugs absent | Draft-only content remains excluded | Rebuild and resubmit after approved changes | Developer |
| llms.txt | PASS | server.ts | `/llms.txt` returned 200 and reflected public routes/private policy | AI discovery file is operational | Verify generated content against approved claims | Developer |
| Open Graph/social metadata | PASS | server.ts; index.html | OG and Twitter titles, descriptions and 1200x630 image metadata injected | Social previews can be generated | Verify image rendering externally | Developer |
| JSON-LD | PASS | src/data/schema.ts | Organization, WebSite, WebPage, breadcrumbs, Service, Article and FAQ structures are generated where applicable | Structured data can help crawling if claims remain accurate | Crawl and validate JSON-LD | Developer |
| No unverified structured claims | PASS | src/config/brand.ts; src/data/schema.ts | No rating, review, certification or location data was added | Low misinformation risk | Review after owner content changes | Owner |
| Internal-link crawl | NOT TESTED | src/components/Header.tsx; src/components/Footer.tsx | Representative routes worked; no complete browser crawl was available | Unknown broken links or orphan pages | Run crawler/HTML link checker | Developer |
| Mobile/desktop layout | NOT TESTED | Shared browser unavailable | Responsive utility classes exist but visual behavior was not verified | Unknown CLS/layout or navigation defects | Run real responsive browser testing | Developer |
| Accessibility | NOT TESTED | src/components/; src/pages/ | Semantic structure exists; no a11y scan/screen-reader test was completed | Keyboard, label or contrast defects may exist | Run axe and keyboard review | Developer |
| Core Web Vitals | NOT TESTED | dist/ build output | JS bundle is 744.61 kB / 209.47 kB gzip and a 500 kB warning was emitted | LCP/INP/CLS may be degraded | Lighthouse and production RUM | Developer |
| Image optimization | PASS | src/components/MediaFrame.tsx | WebP sources and intrinsic dimensions are used; hero and detail loading behavior is explicit | Better rendering and layout stability | Audit actual LCP fetch priority | Developer |
| Admin fallback passcode | FAIL | server.ts:25 | Source-visible fallback passcode would be active if no environment variable is set | Immediate unauthorized CRM access | Remove fallback and fail startup | Developer |
| Admin login throttling | FAIL | server.ts:535 | 20 invalid login attempts did not trigger throttling | Brute-force risk | Add throttling/lockout/MFA | Developer |
| Admin token expiry/revocation | FAIL | server.ts:48, 194 | Tokens never expire and sign-out is client-only | Stolen token persistence | Implement expiry/revocation | Developer |
| Lead persistence integrity | FAIL | server.ts:62, 72 | Direct, unlocked read-modify-write can overwrite concurrent writes | Lost leads/status changes | Atomic/serialized persistence | Developer |
| Request size limit | PASS | server.ts | Express JSON is limited to 1 MB | Limits oversized payloads | Retain and test | Developer |
| Server validation | PASS | server.ts; ContactPage; StartProjectPage | Invalid payloads rejected and isolated valid submissions succeeded | Low invalid-data risk | Add field length/enum limits | Developer |
| Duplicate submission protection | PASS | server.ts | Same contact payload within 30 seconds returned 409 | Reduces accidental duplicates | Add idempotency key for stronger protection | Developer |
| CORS | PARTIAL | server.ts | No explicit broad CORS policy was found | Browser cross-origin writes are not enabled; origin policy is unverified | Define allowed origin only if required | Developer |
| Security headers | PARTIAL | server.ts | Only `X-Content-Type-Options: nosniff` and API cache/robots headers were verified | Missing browser hardening | Add reviewed CSP/frame/referrer/HSTS policy | Developer |
| Logging/PII | PASS | server.ts | Access logs omit query strings, auth headers, cookies and form bodies | Low accidental PII log risk | Keep and add log retention policy | Owner |
| Dependency vulnerabilities | PASS | package-lock.json | npm audit reported zero production vulnerabilities | Low known vulnerable dependency risk | Repeat before release | Developer |
| GA4 consent | PARTIAL | src/data/analytics.ts | Consent is stored locally and GA initializes only after grant plus ID | Live analytics cannot be verified without ID | Set owner-approved ID and test | Owner |
| Draft-only articles | PASS | docs/seo/drafts/; src/data/insights.ts | Articles 02/03 are outside public insights data | Prevents premature publication | Keep until legal/owner approval | Owner |
| Project prototype claims | PASS | src/data/projects.ts; src/pages/ProjectsPage.tsx | Explicit illustrative wording | Prevents fabricated case studies | Preserve | Developer |
| Brand name | PASS | src/config/brand.ts | “The Apps Vertex” is consistent across routes and metadata | Strong brand consistency | Keep centralized | Developer |
| Contact details | OWNER ACTION | src/config/brand.ts | Email, phone and address remain null | Direct contact details not yet published | Supply only verified details | Owner |
| Legal review | OWNER ACTION | src/pages/PrivacyPolicyPage.tsx; src/pages/TermsPage.tsx | Policies exist but owner/legal approval is not evidenced | Legal and retention gaps | Obtain review | Owner |
| Backup/recovery | OWNER ACTION | data/leads.json | Lead JSON persistence exists but backup/recovery is not evidenced | Permanent lead loss risk | Establish tested backup and recovery | Owner |

