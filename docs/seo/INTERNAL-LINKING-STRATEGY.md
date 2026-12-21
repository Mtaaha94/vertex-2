# INTERNAL LINKING STRATEGY — THE APPS VERTEX

## 1. Hub-and-Spoke Architecture Overview

The internal linking graph connects commercial intent hubs, deep technical capabilities, illustrative architecture prototypes, informational articles, and conversion workflows without orphaned pages or excessive anchor repetition:

```
Homepage (/)
 ├── Services Hub (/services) ──► All 11 Service Detail Pages (/services/:slug)
 │      ├── Related Services (3 lateral links per service)
 │      ├── Related Engineering Insights (/insights/:slug)
 │      ├── Related Illustrative Architecture Showcases (/projects/:slug)
 │      └── Commercial Conversion (/pricing, /start-a-project, /contact)
 ├── Architecture Showcases (/projects) ──► 3 Prototypes (/projects/:slug)
 │      ├── Related Engineering Services (/services/:slug)
 │      ├── Related Engineering Insights (/insights/:slug)
 │      └── Project Intake (/start-a-project)
 ├── Insights Hub (/insights) ──► 6 Technical Articles (/insights/:slug)
 │      ├── Related Articles (2 lateral links per article)
 │      ├── Related Engineering Services (/services/:slug)
 │      └── Consultation CTA (/start-a-project, /contact)
 ├── Engagement Models (/pricing) ──► /start-a-project, /faq, /services, /contact
 ├── Engineering FAQ (/faq) ──► /services, /pricing, /projects, /start-a-project, /contact
 └── About (/about) ──► /services, /projects, /pricing, /contact, /start-a-project
```

---

## 2. Page-Level Linking Rules Implemented

### Homepage (`/`)
- Direct header mega-menus and footer links to core sections and featured services.
- **All 11 Engineering Services Directory Strip** inside Section 5 ensuring every `/services/:slug` page (including `mobile-development`, `custom-software`, `blockchain-development`, and `computer-vision`) receives an explicit, crawlable link with descriptive anchor text directly from `/`.
- Contextual links to `/about`, `/projects`, `/projects/:slug`, `/pricing`, `/insights`, `/insights/:slug`, `/contact`, and `/start-a-project`.

### Detailed Industry Pages (`/industries/:slug`)
- Each full industry page links to its most relevant existing service detail pages.
- Healthcare connects to custom software, backend/API, enterprise, data, cloud, and mobile where relevant.
- FinTech connects to custom software, backend/API, enterprise, cloud, and data services.
- Logistics connects to custom software, enterprise, backend/API, data, mobile, and cloud services.
- Manufacturing connects to enterprise, custom software, computer vision, data, and cloud services.
- Retail connects to web, mobile, enterprise, backend/API, and data services.
- Education connects to web, mobile, custom software, enterprise, and backend/API services.
- Healthcare, logistics, and manufacturing may link to clearly labeled illustrative architecture prototypes.
- Every detailed industry page includes a contextual project inquiry CTA.

### All 11 Service Pages (`/services/:slug`)
Each service page includes:
1. **Breadcrumbs**: Home → Services → Service Name.
2. **Related Services (`3` lateral links)**: Complementary technical capabilities.
3. **Related Insights (`2` contextual links)**: Editorial guides directly supporting buyer research (e.g., Web Development → *Building Scalable Web Applications*, *React vs Angular vs Next.js*).
4. **Related Showcase Prototypes (`1–2` links where domain-aligned)**: Connecting capabilities to illustrative architecture blueprints (e.g., `AgriTrade`, `ApexSafety`, `FleetPulse`).
5. **Commercial Conversion Links**: Pre-filled `/start-a-project?service=...`, `/pricing`, and `/contact`.

### Project Architecture Showcases (`/projects/:slug`)
Each prototype connects upward and laterally to:
- **Relevant Engineering Services** (`3–4` services powering that architecture, e.g., `AgriTrade` → Web Application Development, Enterprise Software & ERP, Backend & API Engineering, Cloud & DevOps).
- **Relevant Engineering Insights** (`1–2` articles explaining underlying architectural trade-offs).
- **Consultation CTA**: `/start-a-project` and `/projects`.

### Insights Hub & Articles (`/insights`, `/insights/:slug`)
- **`/insights`**: Connects readers via a bottom cross-navigation strip to `/services`, `/pricing`, `/projects`, and `/start-a-project` (both in React UI and SSR HTML).
- **`/insights/:slug`**: Each article includes:
  - **Related Articles (`2` links)** for topic cluster continuity (rendered in both React UI and SSR HTML).
  - **Related Engineering Services (`3` contextual links per article)** converting informational readers to commercial capabilities—including coverage across `/services/mobile-development` and `/services/cloud-devops`.
  - **Contextual Conversion Links**: Pre-filled `/start-a-project?service=<primary-related-service>` and `/pricing` (*Compare Engagement Models*) rendered cleanly in both React and SSR HTML.
  - **Authoritative External References (`2–3` official documentation links)** such as React, Next.js, Angular, Node.js, OWASP, NIST, AWS Well-Architected, and PostgreSQL docs.

### Pricing, FAQ & About Pages
- **`/pricing`**: Links each engagement model directly to `/start-a-project?model=...` and includes cross-links to `/faq`, `/services`, and `/contact`.
- **`/faq`**: Links readers from technical/commercial answers to `/services`, `/pricing`, `/projects`, `/start-a-project`, and `/contact`.
- **`/about`**: Connects engineering philosophy and technology capabilities to `/services`, `/projects`, `/pricing`, and `/start-a-project`.

---

## 3. International and Conversion Linking

- Link global service discovery from Homepage, Services, About, Contact, and Start a Project.
- Preserve direct industry-to-service context through the six detailed industry pages.
- Preserve solution-to-service context from `/solutions`.
- Use `/pricing` for engagement and scoping intent; do not add country-specific pricing links.
- Use natural remote-collaboration and distributed-delivery language in About, Contact, and Start a Project.
- Keep international intent on global routes rather than creating reciprocal country-specific page clusters.
- Do not add country-name anchor text to every internal link.

## 4. Anchor Text & Crawl Hygiene Standards

- **Descriptive anchors**: Every internal link uses natural, subject-specific anchor text (never generic `"click here"` or `"link"`).
- **Zero broken links**: All internal routes are validated against defined `<Route>` paths and data slugs.
- **Orphan prevention**: Every indexable page is reachable within 1–2 clicks from `/` and listed in `/sitemap.xml`.
- **SSR & React Link Parity**: SSR HTML in `src/data/ssrHtml.ts` renders the same core commercial, cluster, and conversion links as the hydrated React routes so search and AI crawlers see identical topic relationships immediately on first byte.

---

## 5. Planned Month 1–3 Content Linking Map (Pending Owner Approval)

When owner-approved articles from `docs/seo/PHASE-6-90-DAY-CONTENT-CALENDAR.md` are drafted, each guide will close remaining service-to-insight gaps (`mobile-development`, `cloud-devops`, `computer-vision`, `custom-software`, and commercial `/pricing` decision paths):

| Planned Content Cluster | Target Service / Hub Destinations | Reverse Link Source Added Upon Approval |
| :--- | :--- | :--- |
| Legacy Modernization & Spreadsheets -> Custom Software (M1) | `/services/enterprise-software`, `/services/custom-software`, `/pricing` | `relatedInsightSlugs` on `enterprise-software` & `custom-software` |
| Dedicated Team vs. Fixed Scope / Discovery / Cost / Timelines / Outsourcing / Choosing Partner / Questions (M1 & M3) | `/pricing`, `/faq`, `/about`, `/start-a-project`, `/contact` | Contextual links from `/pricing`, `/faq`, and `/services` |
| B2B Portals & OWASP API Security (M1 & M2) | `/services/web-development`, `/services/backend-api-development` | Cross-links from `building-scalable-web-applications` & `designing-reliable-nodejs-apis` |
| Terraform CI/CD, Production Computer Vision, Offline Mobile (RN vs. Flutter), Enterprise RAG (M2) | `/services/cloud-devops`, `/services/computer-vision`, `/services/mobile-development`, `/services/ai-machine-learning` | `relatedInsightSlugs` on `cloud-devops`, `computer-vision`, and `mobile-development` |

