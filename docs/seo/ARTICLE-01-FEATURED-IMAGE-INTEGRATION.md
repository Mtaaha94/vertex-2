# Article 01 featured image integration

**Current status:** PUBLISHED IN SITE REPOSITORY — NOT YET DEPLOYED TO PRODUCTION.

**Historical Phase 12.3 status:** Featured image integrated in draft preparation. The owner approved and the article was entered into the live site repository on 2026-12-15; see `docs/seo/ARTICLE-01-PUBLICATION-READINESS.md` for the current release record.

## Verified asset

| Item | Verified value |
| --- | --- |
| Supplied original | `Collaborative Development vs Agency Planning.png` (the session attachment; original remains unmodified) |
| Original format and size | PNG, RGB, 1672 × 941 pixels, 2,102,071 bytes |
| Repository asset | `public/images/insights/dedicated-development-team-vs-fixed-scope-agency.webp` |
| Public asset path | `/images/insights/dedicated-development-team-vs-fixed-scope-agency.webp` |
| Final format and size | WebP, RGB, 1672 × 941 pixels, 190,554 bytes |
| Aspect ratio | 1672:941 (approximately 1.777:1, close to 16:9) |
| Final SHA-256 | `2548F80183CBECEB7F7DCDFBF57259685C931C0028F672314DD98A109C5DE760` |
| Alt text | Four people discuss code at laptops on the left; two people review documents beside a laptop on the right, separated by a green diagonal line. |

The supplied image was decoded and verified before conversion. The WebP was saved at quality 90, decoded and verified after conversion, and visually compared with the session attachment. It preserves the split composition: a group collaborating around laptops on the left, two people reviewing documents on the right, and the green diagonal divider. No unrelated stock image, placeholder, or responsive variant was used.

The production build copied the file to `dist/images/insights/dedicated-development-team-vs-fixed-scope-agency.webp` with the same size and SHA-256. Vite preview returned HTTP 200, `Content-Type: image/webp`, and 190,554 bytes at the public path.

## Draft-only article metadata at Phase 12.3

At the Phase 12.3 handoff, `src/data/drafts/article01.ts` held the verified image path, alt text, width, and height in `ARTICLE_01_DRAFT_MEDIA.featuredImage`, type-checked against `InsightArticle`. It was not imported into production at that time. The current live `INSIGHTS` entry now holds the same verified metadata directly; the draft module remains an unused historical record and is not imported by production code.

No `srcSet`, `webpSrcSet`, or responsive size claims were added because no variants were created. The original PNG is retained at its supplied location and was not copied into the public site.

## Historical rendering preparation and current publication

| Surface | Phase 12.3 preparation | Current repository state |
| --- | --- | --- |
| Insights card | `InsightsPage` uses `article.featuredImage` when present; `MediaFrame` emits width, height, and lazy loading. | Article 01 is in `INSIGHTS`; the client card and server-rendered insights index use the verified image. |
| Home insight card | `HomePage` uses the same optional image and alt text in a 16:9 container. | Article 01 is eligible for the existing home insight-card selection; card images retain lazy loading. |
| Article hero | `InsightDetailPage` uses the optional image and alt text with eager loading and high fetch priority. | The canonical detail route is live in the site repository. |
| Server-rendered article HTML | `renderInsightDetailMain` emits path, alt, dimensions, eager loading, and high fetch priority. | The production SSR response includes the actual image. |
| Open Graph and Twitter | `resolveRouteSeo` takes `article.featuredImage`; browser and server metadata use its path, alt, width, and height. | The article response emits both social image tags. |
| BlogPosting JSON-LD | `buildSeoSchemaGraph` uses the route image for a `BlogPosting` `ImageObject`. | The article response emits the actual image URL and dimensions. |

The prior generic image support remains unchanged for existing published articles, which continue using their existing image fallback. Only the featured-image container ratio and SSR priority attribute were adjusted for future article images in this phase.

## Historical validation and release gate

At Phase 12.3, `npm.cmd run lint` and `npm.cmd run build` passed, the copied asset matched by SHA-256, and the article was still absent from the live model and sitemap. Those were pre-publication observations, not the current state. This workspace was untracked in the parent Git index, so a normal tracked-file `git diff` was unavailable.

That release gate was fulfilled in Phase 12.4: owner approval was granted, the canonical entry was published in the site repository with date 2026-12-15, and the live card, hero, SSR HTML, social metadata, JSON-LD, and sitemap were verified. The older duplicate remains unpublished. No production deployment has been performed.
