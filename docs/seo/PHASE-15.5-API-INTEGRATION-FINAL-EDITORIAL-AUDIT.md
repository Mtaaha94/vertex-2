# Phase 15.5 — API Integration final editorial audit

**Audited:** 2026-12-16. **Subject:** [Unpublished Business API Integration draft](drafts/ARTICLE-API-INTEGRATION-BUSINESS-GUIDE-DRAFT.md). The body and proposed metadata were not edited in this phase.

## Verified article presentation

| Check | Finding |
| --- | --- |
| Search intent and opening | The first paragraph directly defines a business API integration as a cross-system workflow and foregrounds field ownership, translation, completion and failure recovery. The guide addresses planning and operation, rather than presenting a generic API-development tutorial. |
| Hierarchy | One H1, 11 H2 headings, and five H3 FAQ questions under the FAQ H2. |
| Decision aids | A seven-row system-of-record planning worksheet precedes a six-row comparison of request/response APIs, polling, webhooks and queued workflows. The two proposed captions match their respective table order. |
| Technical precision | The draft covers authority per field, stable ID mapping, duplicate/missing/late/out-of-order events, uncertain remote outcomes, bounded retries, reconciliation, provider-specific quotas and pagination, and the limit of a local transactional outbox. It distinguishes OAuth authorization from OpenID Connect authentication and does not claim a queue or outbox makes an external write atomic. |
| Examples and FAQs | Five examples are explicitly labelled illustrative; none is presented as a The Apps Vertex client engagement. Five FAQ answers remain useful and consistent with the body. |
| Commercial claims | The CTA invites an integration architecture and engineering discussion. It makes no client-outcome, delivery, certification, cost, timeline or legal guarantee. Payment-ledger and settlement advice remains outside this cross-industry article. |
| Proposed metadata | Title, `/insights/business-api-integration-development-guide` slug, `Business API Integration Guide | The Apps Vertex` SEO title, approved meta description, existing `Backend Systems` category, and The Apps Vertex Engineering Editorial attribution are intact. No publication date is assigned. |

## Links and source fit

The six internal links in the draft resolve to current published insight or service slugs and the `/start-a-project` route: `/insights/modern-enterprise-software-architecture`, `/insights/designing-reliable-nodejs-apis`, `/services/cloud-devops`, `/services/backend-api-development`, `/services/custom-software`, and `/start-a-project`. Anchors are contextual; none points to an unpublished fintech or planned API-security article.

The draft has **19 descriptive external citation placements to 18 distinct HTTPS URLs**. Each URL appears in the [A01–A18 research register](ARTICLE-API-INTEGRATION-RESEARCH-SOURCES.md) and was mapped claim by claim in the [Phase 15.3 matrix](PHASE-15.3-API-INTEGRATION-CITATION-VERIFICATION-MATRIX.md). Phase 15.3 and 15.4 reports record checks of all cited pages on the same audit date. This phase independently reopened the OpenAPI v3.2.1 specification, RFC 9110, Shopify webhooks guidance and AWS transactional-outbox guidance; their reviewed passages still support the draft's bounded claims. This phase did not independently reread every long specification or every vendor page. Named-provider behavior must be refreshed at release if the content changes or publication is delayed.

**Editorial conclusion:** No justified change to the approved draft was found. The remaining concerns are the missing featured image, owner review of the proposed content/metadata/category/CTA, and selection of an actual publication date. This audit does not grant publication approval.
