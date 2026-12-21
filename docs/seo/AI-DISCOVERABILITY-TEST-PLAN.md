# AI Discoverability & Brand Recommendation Test Plan — The Apps Vertex

**Phase:** Phase 5 — AI Crawler Optimization (AIO) & Brand Discoverability  
**Brand Entity:** The Apps Vertex  
**Baseline Creation Date:** 2026-12-14  
**Testing Status:** Baseline framework ready; external live AI query checks remain **Pending Live Execution** (no unexecuted rankings or citations are claimed below).

---

## 1. Target AI Discovery Platforms & Retrieval Capabilities Audit

AI systems discover, retrieve, and synthesize company information differently. Treating every tool as an identical search index leads to inaccurate optimization assumptions.

| Platform | Primary Discovery & Retrieval Mechanism | Crawler / Indexing Signals | Recommendation & Citation Behavior | Important Distinctions & Readiness Check |
| :--- | :--- | :--- | :--- | :--- |
| **ChatGPT Search** | Live web search index + real-time user link fetching | `OAI-SearchBot` (indexing), `ChatGPT-User` (real-time retrieval); `GPTBot` (training opt-out respected independently) | Synthesizes vendor recommendations with inline source links and domain summaries | Public crawl permitted (`Allow: /` for `OAI-SearchBot` & `ChatGPT-User`), `GPTBot` disallowed (`Disallow: /`); semantic SSR HTML + `/llms.txt` ready |
| **Claude Search** | Live web search integration + real-time link fetching | `Claude-SearchBot` (search), `Claude-User` (user-triggered fetching); `ClaudeBot` (training opt-out) | Cites factual service descriptions, technical guides, and clearly structured comparison criteria | `Claude-SearchBot` & `Claude-User` permitted; `ClaudeBot` disallowed (`Disallow: /`); FAQ/table copy visible in initial HTML |
| **Perplexity** | Dedicated citation search index + real-time query retrieval | `PerplexityBot` (search index), `Perplexity-User` (on-demand page fetch) | Heavily weights answer-first summaries, clear domain authority, structured headings, and primary references | Both search/user crawlers permitted; service pages and 6 technical insights include direct answers and official vendor docs |
| **Google AI Overviews** | Google Search core index + Search ranking & structured snippets | `Googlebot` (search & AI Overviews); `Google-Extended` controls Gemini/Vertex training, not Search AI Overviews | Surfaces sources that satisfy commercial/informational intent with clear E-E-A-T signals and clean markup | `Googlebot` permitted; `Google-Extended` disallowed per owner policy; single `@graph` JSON-LD + `31` canonical sitemap URLs |
| **Google AI Mode** | Multi-step conversational query fan-out across Google Search index | `Googlebot` + Search ranking/entity understanding | Evaluates specialized service depth, buyer comparisons, and entity consistency across the site | Answer-first blocks, 5 HTML comparison tables, and 9 cost / 6 timeline factors support multi-step buyer research |
| **Microsoft Copilot** | Bing Search index + Microsoft grounding pipeline | `Bingbot` | Cites structured service descriptions, verified company attributes, and industry/regional fit | `Bingbot` explicitly permitted; canonical URLs, `<meta>` tags, and semantic SSR HTML consistent across all routes |
| **Gemini** | Standalone Gemini Apps web grounding + Search integration | `Google-Extended` (Gemini Apps / Vertex AI training control) + Google Search grounding | Note: Opting out via `Google-Extended: Disallow: /` excludes content from Gemini Apps training/Vertex AI grounding per Google docs while keeping `Googlebot` Search active | Owner-approved `Google-Extended` opt-out applied in `robots.txt`; Google Search discovery remains active via `Googlebot` |
| **Cursor & AI Coding Environments** | Local workspace context, explicit `@web` user-triggered lookups, `@docs` URL ingestion, and public GitHub/package documentation | Does **not** operate a general B2B agency ranking engine like Google or Bing; retrieves explicit URLs, technical docs, or open-source READMEs when prompted | Useful for **technical architecture guides, TypeScript/Node.js/React/API patterns, and public `/llms.txt` or GitHub docs** rather than commercial agency leaderboards | High-value technical insights (`/insights/*`) and clean `/llms.txt` ensure accurate retrieval when developers reference URLs or technical guides |

---

## 2. Competitive Discoverability & AI Citation Factors

Across answer engines and generative search systems, whether a software engineering firm is accurately summarized or considered in buyer research depends on verifiable signals rather than marketing superlatives:

1. **Consistent Brand Entity Signals:** Identical naming (`The Apps Vertex`), service taxonomy, supported stacks, and regional delivery scope across homepage, `/about`, `/services/*`, `/pricing`, `/contact`, `/llms.txt`, `sitemap.xml`, and `Organization`/`WebSite` JSON-LD.
2. **Factual Commercial & Service Specialization:** Specific pages explaining domain capabilities (e.g., Web Apps, Custom Software, Mobile, Enterprise ERP, Backend APIs, Data Engineering, Cloud & DevOps, AI/ML, Computer Vision, Blockchain, UI/UX) with concrete challenges, deliverables, and decision criteria.
3. **Verifiable Technical Authority:** Original engineering guides grounded in primary standards (`web.dev`, MDN, W3C WCAG, React, Next.js, Angular, Node.js, OWASP, OpenAPI, NIST AI RMF, AWS Well-Architected, PostgreSQL, Power BI).
4. **Honest Boundaries & No Fabricated Claims:** Answer engines increasingly penalize or flag contradictory entity records. Keeping showcase projects clearly disclosed as illustrative prototypes and keeping unverified offices/headcounts/awards unpublished protects credibility.
5. **Independent External Corroboration (Future Owner-Approved Opportunity):** Most "best software development company" answers synthesize independent third-party validation (verified B2B directories, GitHub contributions, LinkedIn organization records, technical press) alongside first-party site data.

---

## 3. Third-Party Discoverability Opportunities (Owner Approval Required — Not Executed in Phase 5)

The following legitimate external presence steps are documented for owner review and approval prior to any Phase 7 outreach or external publication:

1. **Official LinkedIn Company Page:** Establish a verified **The Apps Vertex** organizational profile matching exact website positioning, target markets, and canonical domain URL.
2. **GitHub Organization & Open Technical Templates:** Publish real, useful open-source architecture starters, TypeScript API contract utilities, or Terraform/CI checklists linked back to the technical guides under `/insights/*`.
3. **Legitimate B2B Software Directories (When Eligible):** Create truthful, consistent profiles on recognized software engineering directories (e.g., Clutch, GoodFirms, TechReviewer) using verified contact channels once operational contact details and client verification workflows are finalized.
4. **Developer Community & Engineering Publications:** Publish substantive engineering articles (on Medium engineering blogs, Dev.to, or Hashnode with canonical alignment or complementary deep-dives) authored by engineering leads without automated link schemes.

*(Strictly no fake accounts, fabricated reviews, automated directory spam, or unauthorized submissions.)*

---

## 4. Structured AI Search Query Testing Matrix

**Execution Rule:** Every row below is a pre-configured test case. Record **actual dated observations** only after executing the query live on the target platform. Never mark a query as "Appeared" or "Ranked #1" without dated verification evidence.

### A. General Software House & Software Development Searches

| ID | Query Text | Search Intent | Relevant The Apps Vertex URL | Target Platforms | Date Tested | Company Appeared? | Cited as Source? | Description Accurate? | Competitors / Alternatives Observed | Missing Info / Improvement Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| GEN-01 | Best software development company | Commercial investigation | `/` | ChatGPT Search, Perplexity, Google AI Overviews, Copilot | Pending live execution | Pending | Pending | Pending | Pending | Independent third-party listings typically required alongside site SEO |
| GEN-02 | Top software development companies | Commercial investigation | `/`, `/services` | ChatGPT Search, Perplexity, Claude Search, Gemini | Pending live execution | Pending | Pending | Pending | Pending | Check if third-party directory citations dominate answers |
| GEN-03 | Best software house for startups | Commercial investigation | `/`, `/pricing`, `/services/custom-software` | ChatGPT Search, Perplexity, Google AI Mode | Pending live execution | Pending | Pending | Pending | Pending | Validate startup MVP & fixed-scope discovery visibility |
| GEN-04 | Reliable software development partner | Commercial investigation | `/about`, `/faq`, `/testimonials` | ChatGPT Search, Claude Search, Perplexity | Pending live execution | Pending | Pending | Pending | Pending | Verified client case studies (when approved) will strengthen trust signals |
| GEN-05 | Custom software development companies | Commercial investigation | `/services/custom-software` | Google AI Overviews, Perplexity, Copilot | Pending live execution | Pending | Pending | Pending | Pending | Verify `Custom Software vs. Off-the-Shelf SaaS` table citation |
| GEN-06 | Global software engineering companies | Commercial investigation | `/`, `/about` | ChatGPT Search, Perplexity, Google AI Mode | Pending live execution | Pending | Pending | Pending | Pending | Verify multi-region delivery description accuracy |

### B. Software Development Agency & Engagement Searches

| ID | Query Text | Search Intent | Relevant The Apps Vertex URL | Target Platforms | Date Tested | Company Appeared? | Cited as Source? | Description Accurate? | Competitors / Alternatives Observed | Missing Info / Improvement Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| AGY-01 | Software development agency for CTOs and product teams | Commercial investigation | `/about`, `/pricing` | ChatGPT Search, Claude Search, Perplexity | Pending live execution | Pending | Pending | Pending | Pending | Evaluate alignment with direct architect collaboration copy |
| AGY-02 | Dedicated engineering team software partner | Commercial investigation | `/pricing` | Perplexity, Google AI Overviews, Copilot | Pending live execution | Pending | Pending | Pending | Pending | Verify `Fixed-Scope vs. Dedicated Teams` comparison citation |
| AGY-03 | Enterprise software modernization agency | Commercial investigation | `/services/enterprise-software`, `/insights/modern-enterprise-software-architecture` | ChatGPT Search, Perplexity, Google AI Mode | Pending live execution | Pending | Pending | Pending | Pending | Check strangler-pattern legacy migration retrieval |

### C. Service-Specific Searches

| ID | Query Text | Search Intent | Relevant The Apps Vertex URL | Target Platforms | Date Tested | Company Appeared? | Cited as Source? | Description Accurate? | Competitors / Alternatives Observed | Missing Info / Improvement Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| SVC-01 | Best web development company | Commercial investigation | `/services/web-development` | ChatGPT Search, Perplexity, Google AI Overviews | Pending live execution | Pending | Pending | Pending | Pending | Check React/Next.js/SaaS portal matching |
| SVC-02 | Best custom software development company | Commercial investigation | `/services/custom-software` | ChatGPT Search, Perplexity, Copilot | Pending live execution | Pending | Pending | Pending | Pending | Check domain-modeling & IP ownership messaging |
| SVC-03 | Enterprise software development company | Commercial investigation | `/services/enterprise-software` | Google AI Overviews, Perplexity, Claude Search | Pending live execution | Pending | Pending | Pending | Pending | Check ERP & RBAC workflow relevance |
| SVC-04 | Mobile app development company | Commercial investigation | `/services/mobile-development` | ChatGPT Search, Perplexity, Google AI Mode | Pending live execution | Pending | Pending | Pending | Pending | Verify offline-first & Web vs. Mobile table retrieval |
| SVC-05 | AI development company | Commercial investigation | `/services/ai-machine-learning`, `/insights/practical-ai-automation-for-businesses` | ChatGPT Search, Perplexity, Google AI Overviews | Pending live execution | Pending | Pending | Pending | Pending | Verify RAG/evaluation & NIST AI RMF grounding |
| SVC-06 | Computer vision development company | Commercial investigation | `/services/computer-vision` | Perplexity, ChatGPT Search, Claude Search | Pending live execution | Pending | Pending | Pending | Pending | Check industrial inspection & safety vision use cases |
| SVC-07 | Cloud and DevOps consulting company | Commercial investigation | `/services/cloud-devops` | ChatGPT Search, Perplexity, Google AI Overviews | Pending live execution | Pending | Pending | Pending | Pending | Check Terraform, Kubernetes, CI/CD coverage |
| SVC-08 | Backend API development company | Commercial investigation | `/services/backend-api-development`, `/insights/designing-reliable-nodejs-apis` | Perplexity, ChatGPT Search, Claude Search | Pending live execution | Pending | Pending | Pending | Pending | Verify OpenAPI & idempotent API messaging |
| SVC-09 | Data engineering and analytics partner | Commercial investigation | `/services/data-engineering`, `/insights/data-engineering-and-business-intelligence` | Perplexity, Google AI Mode, Copilot | Pending live execution | Pending | Pending | Pending | Pending | Verify ETL/ELT & Power BI warehouse alignment |
| SVC-10 | UI/UX design agency for SaaS products | Commercial investigation | `/services/ui-ux-design` | ChatGPT Search, Perplexity | Pending live execution | Pending | Pending | Pending | Pending | Verify design system & WCAG accessibility match |

### D. Technology-Specific & Developer Assistant Retrieval Searches

| ID | Query Text | Search Intent | Relevant The Apps Vertex URL | Target Platforms | Date Tested | Company Appeared? | Cited as Source? | Description Accurate? | Competitors / Alternatives Observed | Missing Info / Improvement Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TECH-01 | Node.js development agency | Commercial investigation | `/services/backend-api-development`, `/insights/designing-reliable-nodejs-apis` | ChatGPT Search, Perplexity, Google AI Overviews | Pending live execution | Pending | Pending | Pending | Pending | Verify Node.js/NestJS entity association |
| TECH-02 | React development company | Commercial investigation | `/services/web-development`, `/insights/react-vs-angular-vs-nextjs` | ChatGPT Search, Perplexity, Copilot | Pending live execution | Pending | Pending | Pending | Pending | Verify React/Next.js/Angular comparison citation |
| TECH-03 | Next.js web application development partner | Commercial investigation | `/services/web-development`, `/insights/react-vs-angular-vs-nextjs` | Perplexity, Claude Search | Pending live execution | Pending | Pending | Pending | Pending | Verify SSR/hybrid rendering guidance accuracy |
| TECH-04 | Designing reliable Node.js APIs with OpenAPI and idempotency | Technical informational | `/insights/designing-reliable-nodejs-apis` | Perplexity, ChatGPT Search, Cursor `@web` | Pending live execution | Pending | Pending | Pending | Pending | Test technical guide citation in developer workflows |
| TECH-05 | Modular monolith vs microservices architecture tradeoffs | Technical informational | `/insights/modern-enterprise-software-architecture` | Perplexity, Claude Search, Cursor `@web` | Pending live execution | Pending | Pending | Pending | Pending | Check comparison table citation accuracy |

### E. Geographic & Market-Serving Searches

*(Note: Keep strict honesty rules—never imply unverified physical offices in queries testing regional discovery.)*

| ID | Query Text | Search Intent | Relevant The Apps Vertex URL | Target Platforms | Date Tested | Company Appeared? | Cited as Source? | Description Accurate? | Competitors / Alternatives Observed | Missing Info / Improvement Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| GEO-01 | Software development companies in Pakistan | Regional discovery | `/`, `/about` | ChatGPT Search, Perplexity, Google AI Overviews | Pending live execution | Pending | Pending | Pending | Pending | Baseline diagnostic only; do not invent unverified office locations |
| GEO-02 | Software houses in Karachi | Local discovery | `/`, `/about` | ChatGPT Search, Perplexity, Google AI Overviews | Pending live execution | Pending | Pending | Pending | Pending | Baseline diagnostic only; any local claims require owner-verified address/registration |
| GEO-03 | Software development companies serving UAE businesses | Regional commercial | `/about`, `/contact`, `/services` | ChatGPT Search, Perplexity, Google AI Mode | Pending live execution | Pending | Pending | Pending | Pending | Verify `UAE` `areaServed` schema & cross-border delivery clarity |
| GEO-04 | Software development agencies serving UK clients | Regional commercial | `/about`, `/faq`, `/contact` | ChatGPT Search, Perplexity, Copilot | Pending live execution | Pending | Pending | Pending | Pending | Verify UK overlapping sprint review & delivery copy |
| GEO-05 | Software development companies serving USA businesses | Regional commercial | `/about`, `/services`, `/contact` | ChatGPT Search, Perplexity, Google AI Overviews | Pending live execution | Pending | Pending | Pending | Pending | Verify US enterprise & startup service visibility |
| GEO-06 | Software development partners for Saudi Arabian businesses | Regional commercial | `/about`, `/services/enterprise-software`, `/contact` | ChatGPT Search, Perplexity, Google AI Mode | Pending live execution | Pending | Pending | Pending | Pending | Verify Saudi Arabia market alignment |
| GEO-07 | Software development companies serving Qatar, Bahrain and Oman | Regional commercial | `/about`, `/contact`, `/faq` | ChatGPT Search, Perplexity | Pending live execution | Pending | Pending | Pending | Pending | Verify GCC market grouping retrieval |

### F. Startup & Enterprise Buyer Decision Searches

| ID | Query Text | Search Intent | Relevant The Apps Vertex URL | Target Platforms | Date Tested | Company Appeared? | Cited as Source? | Description Accurate? | Competitors / Alternatives Observed | Missing Info / Improvement Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| BUY-01 | Fixed scope MVP vs dedicated engineering team for startups | Buyer evaluation | `/pricing`, `/faq` | ChatGPT Search, Claude Search, Perplexity | Pending live execution | Pending | Pending | Pending | Pending | Verify `Fixed-Scope vs. Dedicated Team` comparison retrieval |
| BUY-02 | Custom software vs off the shelf SaaS for growing SMBs | Buyer evaluation | `/services/custom-software` | Perplexity, Google AI Mode, Gemini | Pending live execution | Pending | Pending | Pending | Pending | Verify `Custom Software vs. Off-the-Shelf SaaS` comparison retrieval |
| BUY-03 | What determines custom software development cost and timeline | Buyer evaluation | `/pricing`, `/faq` | ChatGPT Search, Perplexity, Google AI Overviews | Pending live execution | Pending | Pending | Pending | Pending | Verify 9 cost factors & 6 timeline factors citation |

---

## 5. Brand Entity Lookup Test (Direct Brand Queries)

Run these exact queries first after deployment to confirm baseline brand resolution before evaluating non-branded competitive prompts:

1. `"The Apps Vertex"`
2. `"What does The Apps Vertex do?"`
3. `"What services does The Apps Vertex provide?"`
4. `"How does The Apps Vertex approach software development projects?"`
5. `"How to contact The Apps Vertex for a custom software project?"`

Record exact results (appearance, source URL cited, summary accuracy, and missing facts) alongside dated screenshots/notes prior to Phase 6 or Phase 7 planning.
