# Phase 11 - Final Production Readiness Audit

**Audit date:** 2026-12-15
**Repository:** F:\vertex
**Brand:** The Apps Vertex
**Overall classification:** NOT READY

## Executive decision

NOT READY is the evidence-based classification. The repository builds and the main public-route and inquiry flows work, but the live administrator authentication has a predictable fallback passcode, unrestricted login attempts, non-expiring process-local bearer tokens, and non-atomic JSON lead persistence. These are production blockers for a CRM that stores contact and RFP records.

## Security findings summary

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟠 HIGH | server.ts | 25 | Predictable hardcoded fallback administrator passcode | 10/10 |
| 2 | 🟡 MEDIUM | server.ts | 535 | Administrator login has no rate limiting or lockout | 9/10 |
| 3 | 🟡 MEDIUM | server.ts | 48, 194 | Bearer tokens do not expire and server-side logout/revocation is absent | 9/10 |
| 4 | 🟡 MEDIUM | server.ts | 62, 72, 434-445, 511-522, 556-571 | Lead JSON persistence is non-atomic and unlocked | 9/10 |

## Verified passing items

| Audit area | Status | Evidence | Actual observed behavior | Risk / business impact | Recommended next action | Owner / developer |
|---|---|---|---|---|---|---|
| TypeScript validation | PASS | package.json; src/; server.ts | `npm run lint` completed with no reported errors | Low residual type risk | Retain in CI | Developer |
| Production build | PASS | dist/; package.json | `npm run build` completed; 2138 modules transformed | Application can produce a deployable bundle | Add build to release gate | Developer |
| Public route rendering | PASS | src/App.tsx; server.ts | Home, static pages, sample service, industry, project, and insight routes returned 200 in production mode | Core site is reachable | Crawl every generated route in CI | Developer |
| Soft 404 behavior | PASS | src/App.tsx; server.ts | Unknown routes and `/404` returned HTTP 404 | Search engines can distinguish missing pages | Maintain route fallback status | Developer |
| Trailing-slash canonicalization | PASS | server.ts | `/about/` redirected 301 to `/about` | Reduces duplicate URL variants | Retain and test all public routes | Developer |
| SSR metadata | PASS | server.ts; src/data/schema.ts | Route title, description, canonical, robots, Open Graph, Twitter and JSON-LD were injected into HTML | Crawler-visible metadata is available | Add automated HTML assertions | Developer |
| Robots policy | PASS | server.ts | `/robots.txt` returned 200 with `/admin` and `/api/` disallowed and the owner-approved model-training opt-outs preserved | Crawlers receive private-path guidance | Do not change owner policy without approval | Owner |
| Sitemap policy | PASS | server.ts; src/data/insights.ts | `/sitemap.xml` returned 200; it contains public routes and excludes admin, APIs, team/testimonial noindex routes, and draft article files | Draft articles remain outside discovery | Re-crawl after content publication | Developer |
| Draft article isolation | PASS | docs/seo/drafts/; src/data/insights.ts | Article 02 and Article 03 exist only in drafts; neither slug appears in INSIGHTS or the sitemap | Low risk of accidental publication | Owner approval remains mandatory | Owner |
| Illustrative projects | PASS | src/data/projects.ts; src/pages/ProjectsPage.tsx | Projects are labeled illustrative and not client deployments | Low risk of fabricated case-study claims | Preserve labels | Developer |
| HIPAA/regulated language | PASS | src/data/industries.ts | Healthcare and FinTech language distinguishes safeguards from certification/compliance; no HIPAA certification claim was found | Low risk of unsupported compliance claims | Require legal review before claims change | Owner |
| Contact flow | PASS | server.ts; src/pages/ContactPage.tsx | Isolated test returned 201; invalid payload returned 400; duplicate returned 409 | Inquiry capture is functioning | Add automated tests and production monitoring | Developer |
| RFP flow | PASS | server.ts; src/pages/StartProjectPage.tsx | Isolated test returned 201 and an RFP reference code | Project intake is functioning | Add automated tests | Developer |
| CRM authorization | PASS | server.ts; src/pages/AdminCrmPage.tsx | Lead listing returned 401 without a token and worked with an isolated valid token | Basic bearer protection is present | Replace with expiration/revocation design | Developer |
| Lead status update | PASS | server.ts | Isolated status update returned 200 and changed status | CRM status workflow is functioning | Add validation and persistence safeguards | Developer |
| Lead JSON restoration | PASS | data/leads.json; data/leads.audit-backup.json | Isolated test records were removed and the original lead file restored | No test data remained in the store | Preserve backup/restore practice for future tests | Developer |
| Analytics consent gate | PASS | src/data/analytics.ts; src/components/AnalyticsConsent.tsx | Analytics initializes only after consent and a configured ID | Low chance of unsolicited collection | Verify actual GA ID and browser cookies before launch | Owner |
| Analytics privacy | PASS | src/data/analytics.ts; src/pages/PrivacyPolicyPage.tsx | Form names, email addresses and message bodies are not included in implemented event parameters | Low PII leakage risk | Audit future events and integrations | Developer |
| Dependency audit | PASS | package-lock.json | `npm audit --omit=dev --json` reported 0 vulnerabilities | Low known production dependency risk | Repeat before release | Developer |
| Verified contact detail handling | PASS | src/config/brand.ts | Email, phone and address are explicitly null and no unverified contact details were observed | Prevents invented contact information | Update only after owner verification | Owner |
| Team/testimonial handling | PASS | src/data/team.ts; src/pages/TeamPage.tsx; src/pages/TestimonialsPage.tsx | Team and testimonials have empty verified sources and no fabricated profiles or quotes | Prevents unsupported reputation claims | Keep empty until approved | Owner |

## Implemented but incompletely configured

| Audit area | Status | Evidence | Actual observed behavior | Risk / business impact | Recommended next action | Owner / developer |
|---|---|---|---|---|---|---|
| Canonical production domain | OWNER ACTION | src/data/schema.ts; server.ts resolveBaseUrl | Runtime fallback used the actual host; no verified production domain was available | Canonical and social URLs could point to the wrong host | Set verified `APP_URL` | Owner |
| GA4 Measurement ID | PARTIAL | src/data/analytics.ts | `VITE_GA_MEASUREMENT_ID` is read, but no configured value was established | Analytics is currently off when the ID is absent | Supply verified measurement ID and test consent/cookies | Owner |
| Public contact email | OWNER ACTION | src/config/brand.ts | Verified contact fields remain null | Contact UX may lack a direct email | Provide verified public email only | Owner |
| Legal/business identity | OWNER ACTION | src/config/brand.ts | `legalName` is currently “The Apps Vertex” but approval was not evidenced | Legal pages may use an unapproved entity name | Confirm approved legal name | Owner |
| Environment validation | FAIL | server.ts; .env.example | `ADMIN_ACCESS_CODE` silently falls back to a source-visible passcode; `.env.example` repeats it | Immediate unauthorized CRM access risk | Fail startup unless a strong configured secret exists | Developer |
| Admin session security | FAIL | server.ts; src/pages/AdminCrmPage.tsx | Token set has no expiry or server revocation; logout removes browser storage only | Stolen tokens remain usable indefinitely | Add expiry/revocation and stronger authentication | Developer |
| Admin login abuse protection | FAIL | server.ts | No login throttling or lockout was observed; 20 invalid attempts were accepted before any block | Shared passcode brute force risk | Add provider-managed or application rate limiting and MFA | Developer |
| Lead persistence integrity | FAIL | server.ts | Direct read-modify-write operations against one JSON file can lose or corrupt concurrent updates | Lost submissions or CRM status changes | Serialize/atomic-write or migrate while preserving APIs | Developer |
| Security headers | PARTIAL | server.ts | `X-Content-Type-Options: nosniff` is set; CSP, frame-ancestors, referrer policy and HSTS were not configured in code | Browser hardening gap | Configure a tested baseline header policy | Developer |
| CORS | PARTIAL | server.ts | No permissive CORS middleware was found | Same-origin fetches remain; cross-origin write is not broadly enabled | Document and test intended origins; do not add wildcard origins for CRM APIs | Developer |

## Failed checks and technical blockers

| Audit area | Status | Evidence | Actual observed behavior | Risk / business impact | Recommended next action | Owner / developer |
|---|---|---|---|---|---|---|
| Admin credential lifecycle | FAIL | server.ts:25, 535 | Source-visible fallback and no login throttling | Unauthenticated lead access by guessing or known fallback | Remove fallback; enforce secret configuration and stronger auth | Developer |
| Admin session lifecycle | FAIL | server.ts:48, 194, 535 | Tokens remain in a process Set indefinitely | Stolen or leaked sessions remain active | Implement expiry/revocation | Developer |
| Persistence concurrency | FAIL | server.ts:62, 72, 434-445, 511-522, 556-571 | Non-atomic read-modify-write and direct `fs.writeFile` | Lost submissions, corrupted data and lost status updates | Atomic/serialized persistence | Developer |
| Production browser validation | NOT TESTED | Browser automation unavailable/shared pages not shared | No Lighthouse, visual, keyboard or real-device evidence was obtained | Unknown layout, accessibility and Core Web Vital defects | Run Lighthouse and browser review before launch | Developer |
| Real external search tools | NOT TESTED | No Search Console/Bing account evidence | No live indexing or query data | Search visibility is not yet confirmed | Complete owner account setup | Owner |

## Checks that could not be tested

- Lighthouse, real-device mobile layout, and actual Core Web Vitals.
- GA4 live collection, consent-state cookies, and withdrawal behavior against an actual Measurement ID.
- Google Search Console and Bing Webmaster Tools indexing state.
- DNS, HTTPS, hosting, backup, recovery, and external production logs.
- Browser-wide link crawl beyond representative route probes.
- Accessibility testing with a real screen reader or automated a11y runner.

## Priority next steps

1. Remove the fallback admin passcode and require a strong independently configured secret.
2. Add login throttling and short-lived/revocable admin sessions or replace passcode-only authentication.
3. Replace direct JSON read-modify-write persistence with atomic/serialized writes or a transactional store, preserving existing APIs.
4. Configure canonical production domain and owner-approved contact/legal identity.
5. Obtain owner approval for GA4, Search Console, Bing Webmaster Tools, legal review, and backup/recovery arrangements.
6. Run a browser crawler, Lighthouse, and accessibility validation on the deployed HTTPS environment.
