# Phase 16 SEO, AEO and GEO scorecard

**Date:** 2026-12-22. These are **repository readiness estimates**, not measured rankings or AI visibility. The proposed weights are listed for future use. A weighted total is **not calculated** because measurement data and platform observations are missing.

## Scoring method

Where a score is shown, five audit criteria were assessed at 20 points each. A criterion gets 20 only if repository or HTTP evidence supports it; missing evidence gets 0 and is explicitly named. These coarse scores help prioritize work, not compare the company with competitors. "Not measured" means this audit cannot defensibly assign 0–100.

| Category | Weight | Type and score | Evidence / assessed criteria | Main limit |
| --- | ---: | --- | --- | --- |
| Traditional technical SEO | 15% | Repository implementation **80/100** | Pass: SSR main, canonical, sitemap, private-route indexing controls. Unmet evidence: field CWV/Lighthouse. | 41 live URLs checked; post-deploy behavior still pending. |
| On-page and semantic SEO | 15% | Repository implementation **80/100** | Pass: route-specific metadata, headings, contextual links, descriptive image metadata. Unmet evidence: complete user-query/intent validation. | No Search Console query export. |
| AEO readiness | 15% | Repository implementation **80/100** | Pass: direct summaries, visible FAQs, semantic comparisons, SSR answers. Unmet evidence: real answer extraction/utility testing. | No platform answer test. |
| GEO readiness | 15% | Estimated readiness **60/100** | Pass: consistent brand, service/topic taxonomy, linked editorial content. Gaps: verified real outcomes and independent corroboration. | This is not a GEO visibility score. |
| AI crawler accessibility | 10% | Repository/HTTP implementation **80/100** | Pass: explicit search bot rules, training opt-outs, public HTTP responses, private noindex. Unmet evidence: verified bot fetch/CDN log review. | A normal HTTP client is not a crawler. |
| Entity and brand clarity | 10% | Repository implementation **60/100** | Pass: shared name/domain, connected schema graph, logo. Gaps: verified legal/contact facts and social profiles. | No owner-verified entity dossier. |
| Content authority | 10% | Estimated readiness **60/100** | Pass: 11 service pages, six detailed sectors, seven guides. Gaps: real case evidence and stronger first-party technical proof. | No independent authority study. |
| International SEO | 5% | Repository implementation **60/100** | Pass: English language, justified no-hreflang, international delivery wording. Gaps: market-specific search evidence and owner-verified regional proof. | No country-level performance data. |
| Measurement and tracking | 5% | **Not measured** | Consent-aware analytics code exists; no accessible GA4, Search Console, Bing or AI platform exports were audited. | Cannot score instrumentation quality or outcomes. |

**AEO score:** 80/100, repository implementation only. **GEO assessment:** 60/100, estimated readiness only. **AI visibility:** not measured. A weighted total would blend incompatible evidence types and imply precision that this audit does not have.

## Scoring follow-up

Re-score after deployment verification, Search Console/Bing access, field Web Vitals, a real browser audit, verified entity facts, and the 30-prompt manual AI baseline. Record raw evidence alongside any changed score; never turn a repository score into a claimed ranking result.
