# International SEO Audit

## Scope and Audit Findings

The existing site uses a single English version, canonical self-referencing URLs, server-side metadata injection, React metadata hydration, one unified JSON-LD script, and a global sitemap. No translated or country-specific route variants exist.

Verified implementation findings:

- All public pages use `<html lang="en">`.
- Canonical URLs are generated from the normalized route path and runtime origin.
- SSR and hydrated React pages use the existing unified SEO utility.
- No hreflang declarations are present and no regional page variants require them.
- The sitemap includes existing service, technology, industry, solution, project, insight, and conversion routes.
- `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/admin`, and `/api/` protections are server-managed.
- The existing crawler policy is preserved.

## Geographic Content Findings

The brand already communicates international software development, but a few pages used repeated market-name lists. Implementation replaced those lists with natural descriptions of remote software delivery and international business collaboration. No local office, local employee, local registration, or local partnership claim is published.

The organization currently has a target-markets list in brand configuration. That list is useful for commercial positioning, but it is not evidence of verified office locations or local staff. It is no longer emitted as Organization `areaServed` structured data.

## Cannibalization and Intent

- `/services/custom-software` owns bespoke software and domain-workflow development.
- `/services/web-development` owns SaaS and browser application development.
- `/services/mobile-development` owns iOS, Android, React Native, and Flutter applications.
- `/services/enterprise-software` owns ERP and enterprise governance.
- `/services/backend-api-development` owns APIs and integration engineering.
- `/industries/:slug` owns sector-specific applications and workflows.
- `/solutions` owns system-category and business-problem discovery.
- `/pricing` owns engagement and cost-factor intent.
- Informational `/insights/*` pages support commercial service pages without duplicating implementation queries.

## Canonical and Hreflang Decision

No hreflang implementation is justified while the site contains one English version and no regional variants. Existing canonical URLs remain route-specific and consistent across SSR and SPA rendering.

Country, region, or language variants should not be created until content and buyer requirements justify separate URLs. Actual production-domain configuration must come from deployment configuration; no domain was invented.

## Structured Data and Trust

The unified Organization, WebSite, WebPage, BreadcrumbList, Service, FAQPage, and BlogPosting graph remains in place. Organization `areaServed` was removed because target-market wording does not prove verified service-area coverage. No LocalBusiness, address, rating, review, certification, or office entity was added.

## Remaining Owner Decisions

- Verify and approve any future office or local-service-area claims.
- Approve regional terminology substitutions when a reviewed market-specific use case exists.
- Approve country-specific pages only after genuine search demand and content differentiation are documented.
- Connect Search Console or Bing Webmaster Tools if owner access is available.

