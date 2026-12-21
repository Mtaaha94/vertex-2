# Article 01 publication readiness and release record

**Current status:** PUBLISHED IN SITE REPOSITORY — NOT YET DEPLOYED TO PRODUCTION.

**Owner approval and repository publication date:** 2026-12-15.

**Canonical source:** `docs/seo/drafts/ARTICLE-01-CANONICAL-DRAFT.md`

**Canonical path:** `/insights/dedicated-development-team-vs-fixed-scope-agency`

The owner explicitly approved publication in Phase 12.4. The reconciled Article 01 draft is the only version of this topic published in the site repository. The older Article 02 draft remains an internal editorial record and is not a second live entry. This record describes the repository release; no production deployment has been performed.

## Published article

| Check | Verified result |
| --- | --- |
| Live model | Exactly one Article 01 entry in `INSIGHTS`; all insight slugs remain unique. |
| Draft-module boundary | The live entry contains its verified image metadata directly and does not import `src/data/drafts/article01.ts`; that draft module remains an archival record. |
| Editorial content | Approved title, direct answer, introductory distinction, all body sections, budget and ownership guidance, five decision questions, hybrid-budget distinction, and closing CTA preserved from the canonical draft. |
| Comparison | Ten-row, three-column semantic table with a caption, column and row headers, and keyboard-focusable horizontal scrolling on small screens. |
| FAQ | Five exact question-and-answer pairs visible in the article and emitted in FAQPage JSON-LD from the same model data. |
| SEO | Approved SEO title and description, one H1, canonical URL, `index, follow`, Open Graph and Twitter image tags, and BlogPosting JSON-LD. |
| Date and read time | Publication and modification date `2026-12-15`, the actual local release date; `13 min read` for the approximately 2,500-word article. |
| Internal links | `/services/custom-software`, `/faq`, `/pricing`, and `/start-a-project` are rendered as links. |
| Discovery | One `/insights` index entry and one `/sitemap.xml` URL. The sitemap and `/llms.txt` derive from `INSIGHTS`. |

## Featured image

The verified asset is `public/images/insights/dedicated-development-team-vs-fixed-scope-agency.webp` (WebP, 1672 × 941 pixels, 190,554 bytes; SHA-256 `2548F80183CBECEB7F7DCDFBF57259685C931C0028F672314DD98A109C5DE760`). Its alt text is: “Four people discuss code at laptops on the left; two people review documents beside a laptop on the right, separated by a green diagonal line.” No responsive variants were invented.

The article hero and server HTML emit actual dimensions with eager, high-priority loading. Article cards use lazy loading; the server-rendered insights index also includes the image and dimensions. Open Graph, Twitter, and BlogPosting ImageObject metadata use the same asset. The build copy and served public asset were verified.

## Commercial and ownership review

The `/pricing` model lists Discovery & Consultation, Fixed-Scope Projects, and Dedicated Engineering Teams. The article's CTA describes those existing options. The `/faq` ownership answer says the signed agreement defines ownership, agreed custom deliverables are assigned upon milestone settlement, and pre-existing, open-source, and third-party components retain their applicable terms. The article preserves that distinction and makes no blanket IP-transfer promise.

## Release validation

`npm.cmd run lint`, `npm.cmd run build`, and `node scripts/check-article01-publication.mjs` passed after publication. The production server returned HTTP 200 for the article and WebP; checks covered the SSR article, table, FAQ parity, canonical and social tags, BlogPosting and FAQPage JSON-LD, index card, sitemap, image dimensions, and asset hash. Vite reported only its existing configuration and bundle-size advisories.

No deployment was performed in this repository phase.
