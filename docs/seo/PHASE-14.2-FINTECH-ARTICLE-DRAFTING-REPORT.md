# Phase 14.2 — Fintech article drafting report

**Status:** READY FOR EDITORIAL REVIEW. The article is an unpublished Markdown draft as of 2026-12-16; it has no publication date, live `INSIGHTS` entry, article-specific public route, sitemap entry, verified featured image, owner approval, or legal approval.

## Deliverable and measured content

- **Draft:** [Secure Fintech Software Development: Architecture, Payments and Risk Controls](drafts/ARTICLE-FINTECH-SECURE-SOFTWARE-DRAFT.md).
- **Substantive word count:** **3,354**, counting the introduction through the CTA, including headings, FAQs, checklist, table text and visible citation labels; excluding metadata, link destinations and the separate featured-image production brief. Counted by a Unicode word-token regex after stripping Markdown link destinations. This is within the Phase 14.2 target of approximately 2,800–3,500 words.
- **Heading structure:** Exactly one H1 (the proposed article title), 16 H2s, and five H3s, all five H3s being FAQ questions. The sections move from business-role mapping through architecture, payments, wallets, banking APIs, onboarding, fraud, security, resilience, mobile interfaces, build-versus-buy, mistakes, checklist, FAQs and CTA.
- **FAQs:** Exactly five visible question-and-answer pairs. They address development scope, wallet processing, security controls, PCI DSS applicability, and timeline uncertainty.
- **Reader-facing references:** **31** clickable HTTPS citations using **14 unique source URLs**. Every external URL in the article appears in the Phase 14.1 research register; no editorial F-key is exposed in the reader-facing body. The register contains additional supporting URLs for some entries that the draft does not need to cite directly.
- **Internal links:** Seven links to seven unique URLs. `/industries/fintech`, `/services/custom-software`, `/services/backend-api-development`, `/services/cloud-devops`, `/insights/designing-reliable-nodejs-apis`, and `/insights/modern-enterprise-software-architecture` were matched to current data slugs; `/start-a-project` was matched to `src/App.tsx`. The planned API-security article was not linked.

## SEO metadata and positioning

| Field | Draft value |
| --- | --- |
| Proposed H1 | Secure Fintech Software Development: Architecture, Payments and Risk Controls |
| Proposed slug | `/insights/secure-fintech-software-development-architecture` |
| Proposed SEO title | Secure Fintech Software Development \| Architecture & Security |
| Proposed meta description | Explore fintech software architecture, payment integrations, digital wallets, transaction security, KYC workflows and scalable financial platforms. |
| Category | Enterprise Architecture |
| Editorial attribution | The Apps Vertex Engineering Editorial |

The proposed slug and exact SEO title were not found in live `src/data/insights.ts` or `src/data/seo.ts`. The article focuses on transaction and ledger architecture rather than repeating the broad `/industries/fintech` service overview or the planned API-security guide. No search-volume, ranking, or performance estimate was used.

## Regulatory and technical source mapping

| Draft claim group | Reader-facing primary sources | Qualification retained |
| --- | --- | --- |
| Cardholder-data standard | PCI SSC document library, source F1 | PCI DSS v4.0.1 is an industry standard; actual card-data flow and payment relationships determine relevant scope. Hosted capture does not prove that all responsibilities disappear. |
| Risk-based AML/CFT and regulated activity | FATF Recommendations F2; FinCEN MSB guidance F3; FCA payment/e-money guidance F4 | FATF is an international standard implemented locally. A wallet label or software feature does not settle licensing or registration. |
| EU payments, SCA and pending reform | PSD2 F5; authentication/communication RTS F6; Council legislative status F7 | Rules depend on role and transaction; PSD3/PSR remain in process as checked 2026-12-16, not current PSD2 replacements. |
| Personal data and resilience | GDPR F8; DORA F9 | GDPR territorial/role tests and DORA entity scope are explicit. Encryption or cloud deployment is not a compliance guarantee. |
| API and risk-management practices | OWASP API Top 10 F10; NIST CSF 2.0 F11 | These are guidance, not law, certification, or a licence. |
| Integration examples | Stripe idempotency F12 and webhook F13; Adyen settlement reconciliation F14 | Provider-specific behavior is identified as illustrative, not universal. |

The draft explains explicit transaction states, local-versus-provider consistency, idempotency, event verification and deduplication, double-entry principles where appropriate, correction entries, settlement reconciliation, per-object authorization, key and secret management, audit records, bounded retries, provider outages, backup restoration, and operational ownership. The timeout, wallet transfer and reconciliation scenarios are expressly hypothetical. It invents no client, deployment, licence, certification, metric, volume, uptime guarantee or outcome for The Apps Vertex.

## Editorial risks and remaining gates

1. **Qualified review:** A legal/compliance specialist must review jurisdiction-specific licensing, AML/KYC, PCI scope, GDPR, DORA, and payment-service phrasing for the markets the owner intends to target. The article is technical planning guidance, not advice about a particular regulated business.
2. **Source freshness:** Official sources were checked in the Phase 14.1 register on 2026-12-16; PCI SSC, FATF, FCA, FinCEN, and the Council state-of-play pages were reopened during drafting on that date. Recheck all cited official pages and provider integration documentation before publication, especially any PSD3/PSR enactment or revised PCI standard.
3. **Editorial review:** Confirm buyer readability, terminology, CTA wording, source placement, and whether any section needs tightening. The article uses one build-versus-buy table because the decision benefits from a side-by-side view.
4. **Image and implementation:** The approved image brief is preserved; no image exists in this phase. A verified asset, accurate alt text and dimensions, eventual article-model conversion, SSR/metadata/structured-data checks, and owner approval remain future gates.

Only the two Phase 14.2 Markdown deliverables were created. No application code, live article, route configuration, sitemap, robots policy, or SEO metadata was modified. Lint and build were not run for this documentation-only drafting phase.
