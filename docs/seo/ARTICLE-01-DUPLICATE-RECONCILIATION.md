# Article 01 duplicate reconciliation

**Decision:** `docs/seo/drafts/ARTICLE-01-CANONICAL-DRAFT.md` is the sole canonical source for the published article. It is based on the newer Article 01 draft. The older Article 02 file remains an unpublished archive; there is no second URL for it.

**Current status:** PUBLISHED IN SITE REPOSITORY — NOT YET DEPLOYED TO PRODUCTION.

**Historical Phase 12.1 status:** CANONICAL DRAFT PREPARED — AWAITING OWNER APPROVAL. Owner approval was granted in Phase 12.4; the sole canonical article was published in the site repository on 2026-12-15. See `docs/seo/ARTICLE-01-PUBLICATION-READINESS.md` for current status.

## Historical Phase 12.1 draft comparison

| Criterion | Newer Article 01 draft | Older Article 02 draft | Canonical decision |
| --- | --- | --- | --- |
| Accuracy and usefulness | Separates fixed deliverables from recurring capacity; explains contract assumptions and client responsibilities without promising outcomes. | Adds useful detail about fixed-budget, variable-scope work and procurement. Some language treats dedicated staffing or contract terms as more uniform than they are. | Keep the newer explanations; add the bounded budget/variable scope option with its contract distinction. |
| Search intent and keywords | Matches a buyer comparing two external delivery models, with the main phrase in the H1 and natural terminology throughout. | Also targets commercial investigation, but its metadata and technical framing are more elaborate than the search decision needs. | Use one H1 and one proposed slug. Avoid repeating keyword variants solely for ranking. |
| Depth and completeness | About 2,500 body words, covering definitions, a ten-factor table, costs, change, ownership, scaling, trade-offs, decisions, and five FAQs. | About 3,140 article-body words plus extensive metadata and checklists. Covers the same core topics with three longer hypothetical scenarios and separate discovery/hybrid sections. | Preserve the newer structure and depth. Add only the useful hybrid budget distinction. |
| Originality and readability | Direct, plain-language analysis with clearly labeled illustrative examples. Short sections make the comparison easy to scan. | More research-oriented and nuanced in places, but repeats fit criteria across the answer, model sections, table, examples, and closing. | Keep concise original prose; do not reuse source quotations or copy its long scenarios. |
| Commercial relevance | Links the decision to discovery and the three relevant The Apps Vertex engagement options; CTA asks for a brief. | Stronger inventory of `/pricing`, `/services/custom-software`, `/faq`, `/about`, and `/start-a-project` links. | Add contextual service and FAQ links to the canonical version; retain the restrained CTA. |
| FAQs | Five short buyer questions on cost, agile delivery, management, unclear scope, and switching. | Five useful questions, including IP terms and procurement cost controls, but some answers repeat main sections. | Keep newer FAQs. IP and procurement guidance already appears in the article body. |
| Unsupported or risky claims | Avoids client outcomes, statistics, certifications, and delivery guarantees. Distinguishes illustrative situations. | The dedicated-team definition says engineers work “exclusively”; actual allocation depends on agreement. Some scenario details imply client-like facts despite disclaimers. Its IP FAQ states broad ownership before later caveats. | Do not carry across exclusivity, scenario specifics, or broad IP promises. Use agreement-dependent language grounded in `/faq`. |

Word counts are approximate and include table text and headings, using a simple word-token count. The older file also contains substantial editorial notes outside its article body.

## Material retained from the older draft

The older draft made a useful distinction between **fixed scope** and **fixed budget with flexible feature priority**. The canonical hybrid paragraph now explains that a team can hold a budget and decision date while moving lower-priority features out of a release, provided the agreement explicitly permits it. This is a planning option, not a representation of an existing The Apps Vertex contract.

The older draft's broader link map prompted two contextual additions: [custom software development](/services/custom-software) in the fixed-scope example and the [engineering FAQ](/faq) alongside ownership terms. `/pricing` and `/start-a-project` remain the primary buyer paths. All four routes are present in `src/App.tsx` or the verified service slug in `src/data/services.ts`.

## Repetition and claim review

- The canonical introduction gives the conclusion once; later sections explain the decision factors rather than restating the same answer in several new sections.
- One ten-factor table replaces multiple overlapping prose comparisons. The old three illustrative scenarios are condensed to two clearly hypothetical examples in the decision section.
- No client names, testimonials, certifications, company statistics, or project outcomes are claimed.
- The IP paragraph says the signed agreement controls ownership, consistent with `src/data/faqPricing.ts`. It does not promise blanket transfer of every tool or third-party component.
- The older draft cites outside commentary, but the canonical article needs no external quote to support its practical, conditional advice. No outside article text was carried over.

## Editorial disposition

The original calendar called this topic **Article 02**, while the later brief called it **Article 01**. The published entry follows the later brief and uses one URL: `/insights/dedicated-development-team-vs-fixed-scope-agency`. Both source drafts remain internal records; only the reconciled canonical draft was used for publication.
