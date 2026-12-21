# Article 01 final editorial review

**Current status:** PUBLISHED IN SITE REPOSITORY — NOT YET DEPLOYED TO PRODUCTION.

**Historical Phase 12.2 status:** FINAL EDITORIAL REVIEW COMPLETE — AWAITING OWNER APPROVAL AND FEATURED IMAGE. The image was integrated in Phase 12.3 and the owner approved publication in Phase 12.4. Current release status is recorded in `docs/seo/ARTICLE-01-PUBLICATION-READINESS.md`.

**Reviewed:** `docs/seo/drafts/ARTICLE-01-CANONICAL-DRAFT.md`, `docs/seo/ARTICLE-01-DUPLICATE-RECONCILIATION.md`, `docs/seo/ARTICLE-01-PUBLICATION-READINESS.md`, and the live `/faq` and `/pricing` content defined in `src/pages/FaqPage.tsx`, `src/pages/PricingPage.tsx`, and `src/data/faqPricing.ts`.

## Historical Phase 12.2 editorial changes

- Clarified in the answer-first introduction that a dedicated team is a staffing and capacity arrangement, while fixed scope is an agreement around defined deliverables. The two can be combined.
- Stated that a dedicated team can work to agreed budgets and milestones and that fixed-scope work can be delivered iteratively. The relevant definitions and comparison-table note now reinforce this without changing the buyer-focused structure.
- Reworded the ownership paragraph to match the `/faq` answer: agreed custom deliverables are assigned upon milestone settlement under the signed agreement; pre-existing tools, reusable libraries, open-source dependencies, and third-party software remain subject to their applicable terms.
- Kept the ten-row table, five FAQs, hybrid fixed-budget/variable-scope distinction, proposed slug, SEO title, meta description, and relevant internal links. No second article was prepared for publication.

## Commercial claims checked

| Article statement | Website evidence | Assessment |
| --- | --- | --- |
| The Apps Vertex offers discovery, fixed-scope projects, and dedicated engineering teams. | `/pricing` renders `ENGAGEMENT_MODELS`, which explicitly lists **Discovery & Consultation**, **Fixed-Scope Projects**, and **Dedicated Engineering Teams**, each with a description and inquiry action. The `/faq` engagement-model answer also discusses fixed-scope and dedicated-team choices. | Supported as a description of the current public website offering. Actual availability, staffing allocation, price, and contract terms remain proposal-specific. |
| Ownership is governed by the signed agreement. | `/faq` item `faq-8` says ownership is defined by the signed engagement agreement. | Supported; retained. |
| Agreed custom deliverables transfer upon milestone settlement. | `/faq` item `faq-8` names agreed custom source code, architecture documentation, and deliverables assigned upon milestone settlement. | Supported with the same condition in the article. No blanket transfer is claimed. |
| Pre-existing and third-party components are excluded from blanket ownership language. | `/faq` item `faq-8` states that pre-existing tools, reusable libraries, open-source dependencies, and third-party commercial software remain subject to licenses or agreement terms. | Supported; now explicit in the article. |

The site's offering list establishes what the website advertises. The repository does not itself verify a particular team's current availability or the terms of a future signed engagement; the article does not promise either.

## Historical editorial concerns at Phase 12.2

1. The featured image had not yet been supplied at the Phase 12.2 review. It was later inspected, converted, and integrated in Phase 12.3; its verified dimensions and alt text are recorded in `docs/seo/ARTICLE-01-FEATURED-IMAGE-INTEGRATION.md`.
2. Owner confirmation of the `/pricing` descriptions and CTA was outstanding at Phase 12.2. The owner granted publication approval in Phase 12.4; availability and future contract terms still depend on each proposal.
3. The ownership sentence was reviewed against `/faq`; the signed agreement remains controlling for each engagement. No blanket IP transfer is claimed.
4. The older draft and original calendar called the topic Article 02. The calendar now records that this topic was published as Article 01 under the later editorial brief; the older draft remains unpublished.

## Phase 12.2 SEO and content assessment, with publication update

- At the Phase 12.2 review, the draft had one H1 and one proposed canonical slug: `/insights/dedicated-development-team-vs-fixed-scope-agency`. The published entry now uses that slug and the approved SEO title and description.
- The article still answers the buyer's question first and covers cost, change management, communication, team composition, advantages, disadvantages, and a practical selection framework.
- The ten table rows, five visible FAQs, and hybrid-budget distinction remain intact. The four internal routes—`/pricing`, `/faq`, `/services/custom-software`, and `/start-a-project`—are relevant and valid in the application.
- The language is conditional and does not claim client results, testimonials, certifications, statistics, guaranteed prices, or guaranteed delivery outcomes. Keyword use remains natural.
- At Phase 12.2, the article existed only as a Markdown draft without a live entry, route, sitemap item, structured data, publication date, or image. These items were added after owner approval and are verified in the post-publication audit.

Historical Phase 12.2 validation after the editorial edit: one H1, ten comparison rows, five FAQs, and approximately 2,540 article-body words. `npm.cmd run lint` and `npm.cmd run build` both passed at that time. The build emitted non-blocking Vite configuration and bundle-size advisories. The later publication checks are recorded in `docs/seo/ARTICLE-01-POST-PUBLICATION-AUDIT.md`.

**Phase 12.2 status at review time:** FINAL EDITORIAL REVIEW COMPLETE — AWAITING OWNER APPROVAL AND FEATURED IMAGE
