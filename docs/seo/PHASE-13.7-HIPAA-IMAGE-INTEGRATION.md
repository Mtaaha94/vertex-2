# HIPAA article image integration — subsequent update

**Completed:** 2026-12-16. **Current status:** Featured image integrated into the unpublished editorial draft; the HIPAA article is not live and still requires owner and qualified legal review.

The exact inline PNG supplied in the user's later image request was recovered from the local session record. The attachment exposed no original filename. Its bytes were preserved as `docs/seo/assets/hipaa-compliant-healthcare-software-source.png`; a separate copy was converted with Pillow to WebP quality 92, method 6, without resizing or cropping, at `public/images/insights/hipaa-compliant-healthcare-software.webp`.

| Property | Preserved PNG | Public WebP |
| --- | --- | --- |
| Format and mode | PNG, RGB | WebP, RGB |
| Dimensions | 1672 × 941 pixels | 1672 × 941 pixels |
| Size | 1,954,082 bytes | 110,332 bytes |
| SHA-256 | `745038d7dda671d119c729677e370ae75434c4dec95618ff2c732b40dd9d7d0d` | `891aefe8e82faafdc6f9e6481153af64e804e1de7c3b798a5a7e7169e336ce90` |

Both images decoded successfully and were visually inspected. The dark-blue illustration shows a HIPAA-labelled shield linked to hospital, patient-record, care-monitor, locked-cloud, locked-database and people icons. The WebP preserves the original composition without visible corruption or transparency. Its mean absolute RGB channel difference from the PNG is 1.172/255; the WebP is 94.35% smaller. The alt text recorded in the [draft](ARTICLE-HIPAA-COMPLIANT-HEALTHCARE-SOFTWARE-DRAFT.md) describes the illustration, not a claim of certification or compliance:

> Illustration of a HIPAA-labeled shield linked to a hospital, patient record, care monitor, secure cloud, database, and team icons.

The draft now contains the verified image metadata and a relative Markdown image link immediately before the body, so the image appears when the editorial Markdown is previewed. The public asset exists, but no live `InsightArticle.featuredImage` entry was added. That field, the article page and its SEO image metadata must be set only in a separately authorized publication phase after review.

**Verification:** `node --test tests/insight-rendering.test.mjs` passed 8/8; `npm.cmd run lint` passed; `npm.cmd run build` passed with pre-existing Vite advisories; the built WebP bytes and hash matched `public`; a temporary local production server returned HTTP 200 and `image/webp`, and the served bytes decoded at 1672 × 941. `node scripts/check-article01-publication.mjs` passed. The proposed HIPAA route returned 404, and its slug was absent from `/insights` and `/sitemap.xml`. The temporary server was stopped. No application code, live SEO metadata, publication date, article body, or unrelated image was changed.

**Remaining gates:** Owner editorial approval, qualified legal review, release-time regulatory recheck, actual publication date and separate authorization to publish. The image itself is no longer a missing-asset blocker.
