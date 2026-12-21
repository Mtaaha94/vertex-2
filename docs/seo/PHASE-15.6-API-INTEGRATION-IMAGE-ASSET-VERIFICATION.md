# Phase 15.6 — API Integration image asset verification

**Verified:** 2026-12-16. The inline user image's original filename was not present in the accessible attachment metadata; the preservation filename below is repository-assigned. File sizes are exact byte counts.

| Property | Exact supplied PNG, preserved | Optimized public WebP |
| --- | --- | --- |
| Repository path | `docs/seo/assets/business-api-integration-development-guide-source.png` | `public/images/insights/business-api-integration-development-guide.webp` |
| Format / MIME | PNG / `image/png` | WebP / `image/webp` |
| Color mode | RGB; no alpha channel | RGB; no alpha channel |
| Dimensions | 1672 × 941 pixels | 1672 × 941 pixels |
| Aspect ratio | 1.77683 (approximately 16:9) | 1.77683 (approximately 16:9) |
| File size | 2,008,686 bytes | 112,300 bytes |
| SHA-256 | `47dedabce84144f0f5b6ff47c233d211e579a4f887083bc8e2664ac192f30589` | `d8d74e1c3471f86bf93a9da2b00df740f20e96588db7a81ed217bfae59bc4c4f` |
| Decode | Pillow opened and fully loaded the exact PNG bytes | Pillow opened and fully loaded the WebP file and served HTTP bytes |

The preserved original hash was computed from the exact `data:image/png;base64` bytes in the Phase 15.6 message, then rechecked from the saved file. The WebP hash was checked in `public`, in `dist`, and in the HTTP response; all three WebP byte streams matched. The built copy at `dist/images/insights/business-api-integration-development-guide.webp` is **112,300 bytes**, SHA-256 `d8d74e1c3471f86bf93a9da2b00df740f20e96588db7a81ed217bfae59bc4c4f`.

The original and WebP were inspected visually. They preserve the same framing, icons, connectors and green accent; no crop, distortion, unexpected transparency or apparent corruption was observed. The WebP is lossy; the measured mean absolute channel difference was 1.054/255. No alternate sizes or `srcSet` files were invented. Article 01's existing WebP remained **190,554 bytes**, SHA-256 `2548f80183cbeceb7f7dcdfbf57259685c931c0028f672314dd98a109c5de760`.

**Alt text recorded in the unpublished draft:** Central API integration layer connecting customer, database, e-commerce, cloud, inventory, server and analytics systems, with synchronization indicators.
