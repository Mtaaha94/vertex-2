# Phase 16 AEO audit

**Date:** 2026-12-22. **Scope:** current repository plus a read-only sample of `https://theappsvertex.com`. AEO here means making answers useful and extractable; it is not a separate ranking guarantee.

## Evidence and page-family review

The React pages, shared data modules, `src/data/ssrHtml.ts`, and `src/data/schema.ts` were inspected. The live sitemap had **41 URLs**. Every listed URL returned 200, a self-matching canonical, an indexable robots meta tag, a `<main>` element, and JSON-LD. This is a technical availability check, not a judgment that every answer is useful or indexed.

| Page family | Primary intent and current answer | AEO assessment | Next improvement |
| --- | --- | --- | --- |
| Home and About (`/`, `/about`) | Identifies The Apps Vertex and its software engineering scope. Home has direct Q&A; About explains delivery model. | Good first-party definition, but business identity lacks independently verified contact/social evidence. | Verify entity facts before expanding claims. |
| Services (`/services`, 11 detail URLs) | Index lists all services; each detail has a direct summary, challenges, deliverables, use cases, considerations, FAQ and related links in SSR. | Strong commercial answer structure. Several descriptions are broad and need real project evidence before stronger claims. | Add verified implementation examples only after owner review. |
| Industries (`/industries`, six detail URLs) | Sector problems, capabilities, integrations and FAQs are visible in SSR. Three extra sectors remain summaries only. | Useful intent separation; healthcare and fintech claims require continuing source review. | Maintain regulatory freshness and link to reviewed sources. |
| Solutions (`/solutions`) | Ten categories answer problem, capabilities, integrations, and security considerations on one page. | Good overview; no separate solution URLs. | Split only when distinct demand and unique evidence justify it. |
| Insights (`/insights`, seven articles) | Article 01 has a direct answer, semantic comparison table and five visible FAQs; six older guides have direct answers and references. | Strongest informational section. Six older guides have no featured image; Article 01 uses no external references because its advice is conditional. | Refresh technical sources and examples as needed, without publishing drafts automatically. |
| Pricing and FAQ (`/pricing`, `/faq`) | Pricing compares engagement models and cost drivers; FAQ answers customer questions. | Appropriate buyer support. FAQ text is present in SSR and client content. | Review questions from actual inquiries before adding more. |
| Technology, Projects, Contact | Technology names supported stacks; projects explicitly describe conceptual prototypes; contact offers a form. | Clear disclosure of prototypes. No verified direct email, phone, or office is available. | Owner may verify a public contact channel. |

## Markup and answer consistency

- `src/data/schema.ts` builds one JSON-LD graph. The live sample parsed on all 41 sitemap URLs: 41 Organization, 41 WebSite, 41 WebPage, 40 BreadcrumbList, 11 Service, 7 BlogPosting, and 26 FAQPage nodes.
- Service and industry FAQ arrays are rendered in the page and SSR HTML. Article 01's FAQs are embedded in its Markdown body and match the five structured questions. Other article FAQs are rendered separately.
- Comparison tables use `<table>`, captions and headers in the renderer. Existing article tests cover table rendering and Article 01 parity.
- FAQPage markup does **not** imply Google FAQ rich-result eligibility. Google's [FAQ change notice](https://developers.google.com/search/blog/2023/08/howto-faq-changes) says that result is generally limited to authoritative government and health sites. Keep the markup only while it reflects visible questions; do not treat it as a traffic forecast.
- `llms.txt` is a descriptive aid, not a Google ranking signal. Google's [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) prioritizes useful original content and foundational SEO.

## Priority findings

1. **High:** No verified client outcomes, named practitioners, or public direct contact details were found in current source. These cannot be filled with invented content.
2. **Medium:** The six general technical insights have references but limited first-party evidence. Refresh them with reproducible examples or clear editorial methodology when available.
3. **Medium:** The single Solutions URL covers ten categories. Keep it consolidated until content and search demand support distinct pages.
4. **Low:** Audit FAQ freshness against actual customer inquiries; do not expand FAQ count for its own sake.

No browser comprehension study, Search Console query data, or AI answer extraction test was performed. The 41-route check establishes availability, not answer quality or ranking.
