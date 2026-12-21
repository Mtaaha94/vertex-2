# Phase 15.3 — Business API integration content overlap and SEO audit

**Audit date:** 2026-12-16. **Status:** Unpublished editorial review of [the revised draft](drafts/ARTICLE-API-INTEGRATION-BUSINESS-GUIDE-DRAFT.md). This is a qualitative site/content assessment, not keyword-volume or ranking research.

## Search intent and differentiation

The proposed article answers an informational-commercial question: how a buyer should plan, build, choose and operate connections among business applications. Its unit of analysis is a **cross-system workflow**, including source-of-truth ownership, mapping, transport, uncertainty, reconciliation, operating responsibility and build/buy choice. The direct-answer opening, seven-decision worksheet, six-factor pattern comparison, five illustrative scenarios and five FAQs make the guide actionable rather than a general definition page.

| Existing or planned page inspected | Its role | Overlap and editorial boundary |
| --- | --- | --- |
| Published [Designing Reliable Node.js APIs](/insights/designing-reliable-nodejs-apis) in `src/data/insights.ts` | Endpoint implementation: validation, idempotency, pooling, timeouts, logs | The draft mentions these only where two systems interact, then links to endpoint-level depth. Its narrower promise is not duplicated. |
| Published [Modern Enterprise Software Architecture](/insights/modern-enterprise-software-architecture) in `src/data/insights.ts` | Modular system boundaries and legacy modernization | The draft links for broader architecture and keeps its own focus on one integration contract and operating workflow. |
| [Backend & API Engineering](/services/backend-api-development) service | Commercial implementation capability | The draft is a planning guide and has one natural service link; it does not reproduce the service's stack/deliverables copy. |
| [Custom Software Development](/services/custom-software) service | Bespoke systems and multi-system middleware | Used once as a capability link in build/buy discussion; no outcome or engagement claim is introduced. |
| [Cloud & DevOps Engineering](/services/cloud-devops) service | Operated infrastructure, releases and monitoring | Linked where queues/monitoring make operational support relevant. |
| Unpublished fintech draft | Payment states, ledgers, settlement, reconciliation | The draft's commerce example stays at order/inventory/accounting state and does not teach payment settlement or regulated classification. No unpublished route is linked. |
| Planned API-security guide | API threat modeling and controls | OAuth/OIDC and secret ownership are covered only to the level needed for integration planning. The draft does not attempt a full security-control guide or link a nonexistent route. |

## Metadata, structure and links

| Check | Result |
| --- | --- |
| Proposed H1 | `Business API Integration: Architecture, Development and Best Practices`; one H1 in the editorial Markdown. |
| Proposed slug | `/insights/business-api-integration-development-guide`; no matching live `INSIGHTS` slug found. No duplicate published article title found. |
| Proposed SEO title | `Business API Integration Guide \| The Apps Vertex`; distinct from the site's Node.js and enterprise titles. |
| Proposed meta description | The existing 167-character description is specific to planning, third-party platforms, synchronization and reliable workflows. Search-result display can truncate by available width; no evidence requires a change to the approved draft copy now. |
| Heading hierarchy | One H1, 11 H2, five H3 FAQ questions under their H2. |
| Body length | 2,785 words using the stated `\b[\w-]+\b` count from the opening paragraph through CTA, including visible tables/headings, excluding editorial metadata and URLs; inside the brief's 2,400–2,800 range. |
| Tables | A seven-row planning worksheet and six-row/four-pattern decision table add distinct buyer value. Markdown labels are present; semantic captions need separate renderer support at publication. |
| Internal links | Six contextual links: `/insights/modern-enterprise-software-architecture`, `/insights/designing-reliable-nodejs-apis`, `/services/cloud-devops`, `/services/backend-api-development`, `/services/custom-software`, `/start-a-project`. Their slugs/routes exist in current site data/router. No unpublished fintech or planned API-security route appears. |
| External references | 19 descriptive citation links to 18 distinct URLs, mapped to 18 registered primary-source destinations; no raw URL is used as visible link text. See [matrix](PHASE-15.3-API-INTEGRATION-CITATION-VERIFICATION-MATRIX.md). |
| CTA | Invites an architecture/engineering discussion through the live start-project route; does not imply a guaranteed integration, client history or pricing promise. |

The primary intent phrase appears in the H1 and direct answer; related terms (data synchronization, webhook integration, API failure handling, CRM/ERP and build/buy) occur only in relevant sections. No keyword-frequency or ranking claim is made. The canonical slug and metadata remain **proposals**, with no public canonical, sitemap entry, robots or structured-data change.

## Taxonomy and publication asset decision

The draft preserves the requested provisional label **Backend Engineering**, while `InsightArticle.category` currently accepts **Backend Systems** and the existing Node.js API article uses that value. Publishing with the provisional label would require an application taxonomy change. **Recommendation:** use the established `Backend Systems` category when the owner approves publication, unless the owner explicitly authorizes a site-wide taxonomy expansion. No live category or draft metadata was silently changed in this audit.

The [featured-image brief](ARTICLE-API-INTEGRATION-EDITORIAL-BRIEF.md) remains a brief only. No image asset, path, dimensions, file size or final alt text was generated or verified. An asset and its factual metadata remain a publication gate. The two Markdown tables also need separate topic-specific semantic captions in client and SSR rendering; current `bodyTableCaption` applies one caption to every table.

**SEO assessment:** Distinct buyer-planning intent, unique proposed metadata and natural internal links. No measurable search-volume or traffic forecast. Publication requires taxonomy, table-rendering and image decisions plus owner review; this audit does not authorize publication.
