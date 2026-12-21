# Article 01 post-publication audit

**Current status:** PUBLISHED IN SITE REPOSITORY — NOT YET DEPLOYED TO PRODUCTION.

**Audited path:** `/insights/dedicated-development-team-vs-fixed-scope-agency`

**Canonical source:** `docs/seo/drafts/ARTICLE-01-CANONICAL-DRAFT.md`

**Audit context:** The local production build was served on `http://127.0.0.1:3001` for HTTP checks. This is a repository and local-build audit, not a check of an external production host. The approved article text and its 2026-12-15 publication date were not changed.

## Results

| Check | Result | Evidence |
| --- | --- | --- |
| Live entry and route | PASS | Exactly one matching `INSIGHTS` entry; local production route returned HTTP 200. The publication date and update date remain `2026-12-15`. |
| Duplicate titles and slugs | PASS | All seven live insight slugs, article titles, and SEO titles are unique. The older Article 02 title is absent from `INSIGHTS`; its draft remains an internal file only. |
| Approved content | PASS | The publication script compares the title, SEO fields, direct answer, opening paragraph, ten table rows, and five FAQ pairs with the canonical draft. It checks a single H1, eleven table `<tr>` elements including the header, and five visible FAQ `<h3>` elements in server HTML. |
| Internal links | PASS | `/faq`, `/pricing`, `/services/custom-software`, and `/start-a-project` occur in rendered article content and each returned HTTP 200. |
| Canonical and robots | PASS | Canonical link points to the audited path; the page emits `index, follow` and no `X-Robots-Tag` noindex response header. |
| Social metadata | PASS | Open Graph and Twitter image URLs and alt text use the verified WebP. Open Graph width and height are 1672 and 941. |
| Structured data | PASS | BlogPosting headline, publication date, image URL, width, and height match the entry. FAQPage has exactly five question-and-answer pairs matching visible content. |
| Sitemap and discovery | PASS | `/sitemap.xml` contains exactly one canonical Article 01 URL; `/llms.txt` includes it. The `/insights` index has one title link for Article 01. |
| Featured image | PASS | The repository asset decodes as WebP at 1672 × 941 pixels and is 190,554 bytes. SHA-256 is `2548F80183CBECEB7F7DCDFBF57259685C931C0028F672314DD98A109C5DE760`. The build copy is byte-for-byte identical; the public path returned HTTP 200 with `image/webp`. The article hero emits dimensions with eager/high priority loading; the index card emits dimensions with lazy loading. |
| Draft-module boundary | PASS | The live `INSIGHTS` entry now holds the image metadata directly. `src/data/drafts/article01.ts` remains an archival record and is not imported by production source or present by symbol in the built bundle. |
| Private-route protections | PASS | `/admin` returned `noindex, nofollow`; `/api/health` returned `no-store` and `X-Robots-Tag: noindex, nofollow`; unauthenticated `/api/admin/leads` returned 401. `robots.txt` disallows `/admin` and `/api/`. No edits were made to `server.ts` or `src/data/seo.ts` in this audit. |

## Verification commands

| Command | Result |
| --- | --- |
| `npm.cmd run lint` | PASS — TypeScript check completed without errors. |
| `npm.cmd run build` | PASS — production assets built. Vite reported existing configuration and bundle-size advisories only. |
| `node scripts/check-article01-publication.mjs` | PASS — assertions cover the live entry, canonical-draft parity, duplicate detection, article HTML, internal links, metadata, JSON-LD, sitemap, image, and private-route responses. |

The existing publication script was inspected and strengthened during this audit to assert unique titles and SEO titles, absence of a production import from `src/data/drafts`, nonpublication of the older draft title, image alt metadata, absence of a noindex header, and `/admin` and `/api/` protections. It was run against the local production server after the final build.

## Documentation reconciliation and limits

The duplicate-reconciliation, featured-image-integration, final-editorial-review, and publication-readiness documents now each state the current status above. Earlier waiting-for-approval and missing-image observations remain only where explicitly labeled as historical Phase 12.1–12.3 facts. The featured-image report's old future-tense publication table was updated to distinguish preparation from current repository behavior.

No external production URL or deployment record was inspected, so production hosting status could not be independently verified from this repository audit. The requested status reflects that no deployment was performed in this phase or the prior repository publication phase. A tracked Git diff also could not be used as a historical baseline because this workspace is untracked under its parent Git index; the current source, build output, and local HTTP behavior were checked directly.
