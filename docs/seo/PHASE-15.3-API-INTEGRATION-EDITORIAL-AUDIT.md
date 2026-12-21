# Phase 15.3 — Business API integration editorial audit

**Audited:** 2026-12-16. **Article:** [Business API Integration: Architecture, Development and Best Practices](drafts/ARTICLE-API-INTEGRATION-BUSINESS-GUIDE-DRAFT.md). **Status:** Unpublished editorial draft; no owner approval or publication date assigned.

## Scope and outcome

Read the current article, [Phase 15.2 drafting report](PHASE-15.2-API-INTEGRATION-DRAFTING-REPORT.md), [editorial brief](ARTICLE-API-INTEGRATION-EDITORIAL-BRIEF.md), [A01–A18 source register](ARTICLE-API-INTEGRATION-RESEARCH-SOURCES.md), and [Phase 15.1 research report](PHASE-15.1-API-INTEGRATION-RESEARCH-REPORT.md). Inspected the live `InsightArticle` model and articles in `src/data/insights.ts`, the backend/API, custom-software and cloud/DevOps service data, routes, category union, client/SSR article renderers, shared Markdown/table renderer, and the unpublished fintech draft for topic overlap. Reopened all registered primary-source pages and checked relevant passages. Findings are detailed in the [technical report](PHASE-15.3-API-INTEGRATION-TECHNICAL-ACCURACY-REPORT.md), [citation matrix](PHASE-15.3-API-INTEGRATION-CITATION-VERIFICATION-MATRIX.md) and [overlap/SEO audit](PHASE-15.3-API-INTEGRATION-CONTENT-OVERLAP-AND-SEO-AUDIT.md).

The article answers its intended planning question directly and follows a logical sequence: workflow ownership → transport → access → mapping → failure recovery → tests/operations → build/buy → checklist/FAQs. The two tables serve distinct purposes. The five illustrative scenarios are marked as examples, not The Apps Vertex work. Internal links support a natural path to deeper technical content and relevant services. No invented client, deployment, certification, commercial outcome, timeline or cost appears.

## Controlled revisions made to the unpublished draft

| Location | Change | Reason |
| --- | --- | --- |
| API definition and testing | Changed two OpenAPI references from the version index to the actual v3.2.1 specification; made clear a description cannot establish provider conformance. | The index listed versions but was weaker support for the adjacent claims. |
| Pattern comparison table | Made status lookup and delivery-ID recovery conditional on provider support. | Neither capability is universal. |
| OAuth/secret paragraph | Clarified scopes may express limited access but are not universal; qualified consent, expiry, refresh and revocation by provider. | Prevents a framework description from implying one token model. |
| CRM-to-ERP example | Conditioned external-ID lookup on provider support and held unknown outcomes for reconciliation otherwise. | A timeout does not prove a failed remote write. |
| Retry paragraph | Added the registered Microsoft retry-storm source next to `Retry-After` advice. | Direct support for header handling and bounded retry behavior. |
| Webhook recovery | Qualified delivery IDs; distinguished provider identifiers from an application deduplication key. | Shopify's classic webhooks and Events differ, and other providers may differ further. |
| Commerce example | Replaced “prevents duplicate handling” with “helps deduplicate handling”; changed absolute missing-record wording to a detection goal. | Avoids a perfect-delivery implication. |
| Intro/build-buy prose | Removed a small amount of repetition. | Kept substantive advice while meeting the target length. |
| Source register | Updated A02 to the actual dated OpenAPI v3.2.1 specification while retaining the version index as context. | Maintains source-to-citation consistency. |

No article section, FAQ, internal route, proposed slug, SEO title, meta description, CTA destination or image brief was removed. There are now **19 external references to 18 distinct primary-source URLs**, one additional citation added to support a specific retry-header claim. All cited destinations opened and their relevant passages support the bounded article language; the matrix records scope. The audit did not treat vendor advice as a universal standard or general engineering guidance as a contractual requirement.

## Editorial and publication concerns

- **Category:** The requested `Backend Engineering` is provisional and absent from the live `InsightArticle.category` union. Existing related content uses `Backend Systems`. Resolve with the owner before implementation; the SEO audit recommends the established category.
- **Table captions:** `renderInsightMarkdown` accepts one `bodyTableCaption` and applies it to every table. The worksheet and comparison table must have distinct captions when converted to a published article. Client and SSR both call this renderer, so the solution must preserve parity. No renderer change was authorized in this phase.
- **Image:** Only the dark, unbranded 16:9 editorial brief exists. No featured-image asset, path, dimensions, file size or final alt text is verified.
- **Provider specificity:** Before publication, recheck current provider contracts if any named integration or guaranteed behavior is added. Current Shopify/Salesforce references are explicitly illustrative and scoped.
- **Owner review:** The proposed category, CTA framing and publication decision need editorial owner approval. The draft contains no publication date and has not been added to live data.

## Focused validation

Read-only checks on the revised Markdown found **2,785 article-body words** by the documented regex method, **one H1**, **11 H2s**, **five H3 FAQs**, **19 external citation links**, and **six internal links** to existing site routes. All 18 distinct external citation URLs occur in the register. The proposed slug/title do not duplicate a live `INSIGHTS` article; no matching featured image is in `public/images/insights`. `npm.cmd run lint` **passed** (`tsc --noEmit`), and `npm.cmd run build` **passed** (Vite emitted non-blocking native-config and chunk-size warnings). These checks do not test the unpublished Markdown in a live article route. No application code, `INSIGHTS`, routes, sitemap, robots, live SEO metadata, structured data, image asset, unpublished fintech article or production configuration was changed.

**Verdict: READY FOR PUBLICATION-READINESS REVIEW — UNPUBLISHED.** This verdict does not authorize publication or deployment. The category, distinct table captions, real featured image and explicit owner approval remain gates.
