# Owner Launch Action Plan

**Audit date:** 2026-12-15
**Launch status:** NOT READY until technical blockers are resolved

## Owner decisions and information required

| Priority | Action | Status | Why it is required | Evidence / source | When to supply |
|---|---|---|---|---|---|
| P0 | Approve canonical production domain | OWNER ACTION | Canonicals and sitemap URLs must match the final HTTPS hostname | server.ts; src/data/schema.ts | Before deployment |
| P0 | Approve public/legal business name | OWNER ACTION | `BRAND.legalName` controls legal and policy copy and Organization schema | src/config/brand.ts | Before deployment |
| P0 | Provide public contact email only if verified | OWNER ACTION | The repository intentionally leaves email, phone and address null | src/config/brand.ts | Before public contact details are added |
| P0 | Approve the technical admin authentication plan | OWNER ACTION | Shared passcode is not sufficient for a CRM containing customer inquiries | server.ts; src/pages/AdminCrmPage.tsx | Before exposing `/admin` publicly |
| P0 | Approve privacy/terms language after legal review | OWNER ACTION | Policy text must match lead retention, analytics and owner obligations | src/pages/PrivacyPolicyPage.tsx; src/pages/TermsPage.tsx | Before production launch |
| P1 | Supply GA4 Measurement ID only if analytics is approved | OWNER ACTION | Analytics is intentionally off until consent and a valid ID are configured | src/data/analytics.ts | If analytics is required at launch |
| P1 | Approve article 02 publication | OWNER ACTION | Draft must remain unpublished until owner/legal approval | docs/seo/drafts/ARTICLE-02-DEDICATED-TEAM-VS-FIXED-SCOPE.md | Only after review |
| P1 | Approve article 03 publication | OWNER ACTION | Draft contains regulated-industry language requiring owner/legal review | docs/seo/drafts/ARTICLE-03-SOFTWARE-PRODUCT-DISCOVERY.md | Only after review |
| P1 | Provide access for Google Search Console | OWNER ACTION | Search submission, indexing and coverage cannot be verified internally | Sitemap and canonical configuration | After final domain/HTTPS is live |
| P1 | Provide access for Bing Webmaster Tools | OWNER ACTION | Bing coverage and sitemap submission need owner/account verification | robots.txt; sitemap.xml | After final domain/HTTPS is live |
| P1 | Configure DNS/HTTPS/domain verification | OWNER ACTION | Canonical URLs and sitemap need a real certificate and domain | External hosting/account | Before Search Console verification |
| P1 | Establish lead backup and recovery | OWNER ACTION | JSON lead data can be lost through disk failure or concurrency | data/leads.json; server.ts | Before accepting production leads |
| P2 | Approve public service/industry scope statements | OWNER ACTION | Marketing capability language must match actual delivery capacity | src/data/services.ts; src/data/industries.ts | Before final content sign-off |
| P2 | Approve use of team profiles and testimonials | OWNER ACTION | No approved profiles or quotes are currently present | src/data/team.ts | Before enabling indexable team/testimonial pages |
| P2 | Verify supported target markets | OWNER ACTION | Geographic copy should reflect real approved operations | src/config/brand.ts | Before final metadata/schema sign-off |

## Developer blockers

1. Remove the source-visible fallback passcode and require `ADMIN_ACCESS_CODE`.
2. Add login abuse protection and short-lived/revocable admin sessions.
3. Add atomic or serialized lead persistence and tested failure handling.
4. Add security headers and API origin policy appropriate for deployment.
5. Complete route crawl, Lighthouse, accessibility and real-device tests.
6. Add automated SEO and API regression tests.

## Recommended launch sequence

1. Developer resolves P0 CRM authentication and persistence blockers.
2. Owner supplies canonical domain and approved legal/contact identity.
3. Owner reviews privacy, terms and regulated-industry content.
4. Developer deploys only to the approved HTTPS environment.
5. Developer performs route crawl, Lighthouse, responsive and API verification.
6. Owner performs Search Console/Bing setup and external index submission.
7. Owner establishes tested lead backup and recovery.
8. Only then change the overall classification to READY WITH OWNER ACTIONS or READY.
