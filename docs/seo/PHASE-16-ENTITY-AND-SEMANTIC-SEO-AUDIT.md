# Phase 16 entity and semantic SEO audit

**Date:** 2026-12-22.

## Entity facts

The verified display name is **The Apps Vertex** and the owner-specified canonical origin is `https://theappsvertex.com`. `src/config/brand.ts` is the shared source for visible branding, descriptions and the logo path. `src/data/schema.ts` emits Organization, WebSite and WebPage nodes connected by stable `@id` references. Service nodes refer to the Organization; article nodes use the Organization as publisher and author. BreadcrumbList nodes match route breadcrumbs.

The repository had `legalName: 'The Apps Vertex'` without separate registration evidence. Phase 16 removed the `legalName` JSON-LD property and switched visible legal/footer references to the verified brand name. This does not establish the registered legal identity. The owner should review the legal pages for jurisdictional accuracy.

`BRAND.verifiedContact` has null email, phone and address. No `sameAs` URLs, LocalBusiness, ratings, awards, certifications or office nodes were added. The absence is deliberate until owner verification. Target-market copy means remote service interest, not physical presence or a proven local customer base.

## Semantic review

| Type | Current behavior | Finding |
| --- | --- | --- |
| Organization/WebSite/WebPage | Shared IDs and route-specific name/description/image | Accurate first-party relationship, with no independent entity verification claimed. |
| Service | One node for each of 11 detail URLs with provider and page link | Matches visible service titles. No unsupported areaServed property. |
| BlogPosting | Seven article URLs; dates, images and organization attribution | Matches published entries. Editorial group is visible, but named expert authors are not verified. |
| BreadcrumbList | 40 sitemap URLs | Home has no breadcrumb by design. |
| FAQPage | 26 sitemap URLs | FAQ text is visible in client and SSR. It should not be promoted as a Google rich-result entitlement. |

All 41 live sitemap JSON-LD scripts parsed as JSON on 2026-12-22. This does not replace a Google Rich Results Test or Schema.org validator run. The site has one English version (`<html lang="en">`) and no genuine localized variants; no hreflang should be added. See Google's [localized-version guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Owner facts needed

Confirm the registered legal name and jurisdiction, any public contact channel, actual social-profile URLs, and whether the organization wants a public editorial-methodology or named-author page. Add those fields only after verification.
