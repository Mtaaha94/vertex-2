# Phase 14.1 — Fintech research and editorial brief report

**Status:** Research and planning complete on 2026-12-16. The fintech article remains unwritten and unpublished. No application code, live Insights entry, metadata, route, sitemap, image asset, or deployment was changed.

## Deliverables and findings

- [Research source register](ARTICLE-FINTECH-RESEARCH-SOURCES.md): 14 numbered primary-source entries (F1–F14) with URLs, stated publication/update dates where available, access date, supported claims, and limits. Undated provider/regulator pages are marked as such rather than assigned invented dates.
- [Editorial brief](ARTICLE-FINTECH-EDITORIAL-BRIEF.md): approved-for-drafting proposition, one-H1 outline, transaction and ledger examples, five proposed FAQs, regulatory guardrails, contextual links, CTA direction, image brief, and drafting gates. It is not a final article or publication approval.

The repository check found a live `/industries/fintech` service page and live articles about reliable Node.js APIs and enterprise architecture. A detailed API-security article is planned in the content calendar, not published. The fintech article can be distinct by focusing on how a buyer scopes fund and data flows, payment-provider boundaries, transaction states, wallets and ledgers, reconciliation, fraud controls, and operational responsibility. The fintech service page remains the broad commercial overview; the planned API-security article remains the detailed threat/control guide.

The Phase 13 roadmap uses the same proposed fintech slug but earlier working title and SEO title. This brief adopts the **newer Phase 14.1 user-supplied H1, SEO title, and meta description** while retaining the roadmap's slug and Enterprise Architecture category. No live metadata or roadmap entry was changed in this research phase.

## Source-to-claim map

| Claim family | Primary evidence | Editorial limit |
| --- | --- | --- |
| Card payment security | PCI SSC v4.0.1 document library and release explanation (F1) | PCI DSS is an industry standard with scope determined by card-data flows; it is not a universal fintech law or a certification claim for The Apps Vertex. |
| AML/KYC and regulated-role scoping | FATF (F2), FinCEN (F3), FCA (F4), EU PSD2 (F5) | International principles and jurisdiction-specific legal regimes differ. No blanket wallet, licence, or KYC conclusion. |
| EU payment authentication and regulatory status | PSD2 and RTS (F5–F6), Council PSD3/PSR state-of-play (F7) | PSD2 is current; applicable SCA has defined scope and exemptions; PSD3/PSR are proposals in process at the check date. |
| Personal data and resilience | GDPR (F8), DORA (F9) | Territorial, processing-role, and entity-scope tests matter. DORA is not a general rule for every vendor or app. |
| API/security design guidance | OWASP (F10), NIST (F11) | Guidance, not a legal approval or universal regulatory requirement. |
| Payment integration/reconciliation examples | Stripe idempotency and webhook documentation (F12–F13), Adyen settlement reconciliation (F14) | Provider-specific technical examples; do not universalise retry, webhook, or settlement semantics. |

## Editorial risks and unresolved questions

1. **Regulated activity and geography:** The eventual article must not decide whether a hypothetical product requires money-transmission, payment-institution, e-money, or other authorisation. That depends on the business model, fund custody, legal entity, and markets; qualified local counsel/compliance review is a publication gate.
2. **Card-data scope:** Hosted payment capture may reduce exposure but does not prove that a business has no PCI DSS responsibilities. The exact integration and assessment scope remain case-specific.
3. **Provider behavior:** Payment statuses, settlement evidence, webhook retries, and idempotency windows differ by provider and rail. The final article must frame examples as illustrative and cite provider documentation near the claim.
4. **Changing EU framework:** The December 2026 Council document shows PSD3/PSR progress, not application as current law. Recheck official status before publication.
5. **Company claims:** The current site supports discussion of software architecture, APIs, cloud operations, and fintech-oriented capabilities, but this research did not verify a named regulated fintech implementation, licence, certification, or outcome. The draft must make none of those claims.
6. **Image and final checks:** The requested illustration is a brief only. Actual asset, dimensions, alt text, metadata, final internal-link check, and later technical validation remain pending.

## Verification and recommendation

Research was checked against official PCI SSC, FATF, FinCEN, FCA, EUR-Lex, Council of the EU, OWASP, NIST, Stripe, and Adyen pages on 2026-12-16. The brief uses live repository paths for internal-link candidates and keeps the planned API-security page out of the link list. No keyword-volume or performance estimates were invented. Because only Markdown research documents changed, lint and build were not run in this phase.

**Recommendation:** The topic is sufficiently differentiated and **ready for Phase 14.2 article drafting** under the outlined source and claim limits. It is **not ready for publication**; a completed draft, current-source refresh, qualified legal/compliance review of jurisdiction-specific statements, owner editorial approval, verified image, and publication checks remain required.
