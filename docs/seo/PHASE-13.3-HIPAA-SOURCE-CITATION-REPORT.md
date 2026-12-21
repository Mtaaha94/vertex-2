# Phase 13.3 — HIPAA source citation and editorial preparation

**Status:** UNPUBLISHED EDITORIAL DRAFT — AWAITING OWNER AND QUALIFIED LEGAL REVIEW. Reviewed 2026-12-16. This phase does not grant publication approval.

## Citation coverage

Every H1–H14 key used in the Phase 13.2 draft was checked against `ARTICLE-HIPAA-RESEARCH-SOURCES.md`. All bracketed keys were removed from the article. The Markdown draft now has **31 descriptive, clickable external references to 15 unique primary-source URLs**; every external URL appears in the source register. The repeated links are concentrated at substantive legal statements and the FAQs, which may be read independently. H13 is retained in the research register as corroborating HHS context rather than repeated in the article, because H12 is the operative final-rule text. One supplemental HHS Breach Notification Rule source was added without changing the H1–H14 audit keys.

| Former source key | Reader-facing use in the revised draft |
| --- | --- |
| H1 — HHS Security Rule summary | Linked at the Security Rule definition, current safeguards, required/addressable implementation specifications, audit controls, documentation retention, and the final FAQ. |
| H2 — HHS Privacy Rule summary | Linked at the Privacy Rule definition; the minimum-necessary paragraph also links more specific H8 guidance. |
| H3 — HHS BAA sample and guidance | Linked in the BAA section. BAA-dependent design recommendations remain clearly separate from universal legal duties. |
| H4 — HHS covered-entity/BA guidance and app-designation FAQ | Both linked in the entity-classification paragraph; HHS applicability guidance is linked again in FAQ 1. |
| H5 — HHS risk-analysis guidance | Linked with the data-flow inventory and in the risk-analysis section. |
| H6 — HHS cloud guidance | Linked at encrypted cloud-provider status, cloud hosting, and FAQ 2. |
| H7 — NIST SP 800-66 Rev. 2 | Linked below the safeguard table and in secure-delivery guidance as **engineering guidance**, not law. |
| H8 — HHS minimum-necessary guidance | Linked at the minimum-necessary rule; H12 supports the separate not-finalized exception finding. |
| H9 — HHS encryption FAQ | Linked at the addressable-encryption explanation and FAQ 3. |
| H10 — OWASP API Security Top 10 | Linked directly to the object-level authorization risk page; presented as technical guidance, not a HIPAA requirement. |
| H11 — HHS record-retention FAQ | Linked at the distinction between medical records and Security Rule documentation and in FAQ 4. |
| H12 — 2026 Privacy Rule final text, 91 FR 74848 | Linked at the dates, access rights, BA response path, minimum-necessary decision, and care-coordination permission. |
| H13 — HHS 2026 final-rule overview and fact sheet | Retained as corroborating research in the register; omitted from body citations to prefer the full final-rule text for precise legal claims. |
| H14 — HHS current Security Rule and separate NPRM | Current-rule summary linked in the article; the proposed Security Rule page is linked where its proposal status is explained. |

The [Federal Register final rule](https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23429.htm), [HHS current Security Rule summary](https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html), [HHS BAA guidance](https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html), and [HHS Privacy Rule summary](https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html) were reopened for this review. Risk, cloud, encryption, retention, NIST, and OWASP source URLs were also reopened; no article link was found missing from the register.

## Editorial assessment and changes

- The article now names its sources where readers encounter the related claims. Source keys remain only in the audit register; the draft is readable without that file.
- The opening is shorter and the entity-classification paragraph no longer implies that US location alone determines HIPAA status. The Privacy Rule description now acknowledges certain business-associate duties.
- The article body is approximately **2,990 whitespace-delimited words** from the answer-first opening through the CTA, excluding draft-only metadata. It retains **one H1**, the existing H2/H3 hierarchy, the five FAQs, the safeguard table, the illustrative architecture, the checklist, six existing internal links, and the restrained The Apps Vertex CTA.
- The table differentiates the safeguard area, buyer question, and *example* engineering response. The following sentence explicitly says that listed techniques are not each universal legal mandates. No client, deployment, certification, or guaranteed compliance claim was added.
- The Breach Notification Rule sentence now cites HHS's rule page directly. No other unreferenced general legal proposition was identified after the citation pass. The role and applicability of a particular project, BAA, access workflow, or third-party disclosure remain legal questions for qualified advisers. FHIR/HL7 is mentioned only as a possible integration format; no standards-specific or certification claim is made.

## Regulatory statements preserved

As of **2026-12-16**, the existing Privacy Rule and Security Rule govern. The separate **2026 Privacy Rule final rule** was published **2026-11-19**, becomes effective **2027-01-19**, and requires affected persons to comply with applicable new provisions by **2027-07-19**. The draft retains the qualified future 15-calendar-day individual-access period, possible one-time extension, personal-health-app form/format condition, covered-entity responsibility for access, and conditional BA response path. It also retains the limited BAA contract transition, the care-coordination permission without blanket disclosure, and the fact that HHS did **not** adopt a new minimum-necessary exception for care-coordination health care operations. The [separate Security Rule NPRM](https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/index.html) is explicitly described as a proposal, while current Security Rule encryption remains addressable under HHS guidance. The six-year documentation rule is not presented as a medical-record retention period.

## Publication presentation and remaining gates

The Markdown file’s external links are clickable for editorial review. The current `renderInsightMarkdown` implementation in `src/data/insightMarkdown.ts` only renders **local** body links; it would not render these external links as anchors if this draft were copied unchanged into `bodyMarkdown`. The existing `InsightArticle.references` field is already rendered as external links on the article page and in server-rendered HTML. At the separately approved publication step, map the reviewed sources into that field and verify the result. The same renderer currently gives every Markdown table a caption about the older dedicated-team article; the HIPAA safeguard table needs a topic-appropriate caption before publication. Neither issue was changed in this documentation-only phase.

**Later Phase 13.5 update:** The preceding paragraph records the Phase 13.3 state. Phase 13.5 added safe in-context HTTPS rendering and an explicit Markdown table-caption field shared by client and SSR. See `PHASE-13.5-HIPAA-RENDERING-FIX-REPORT.md`. The HIPAA draft remains unpublished, and its future article entry must set the proposed caption and undergo publication-time verification.

Owner and qualified legal reviewers must still confirm case-specific entity roles, designated record sets, access and care-coordination workflows, BAA applicability and transition eligibility, other applicable laws, and the release-time regulatory status. The actual featured image must be created and inspected before assigning its path, dimensions, or final alt text. After explicit owner approval, a separate publication task must validate the final article rendering, external references, image, SSR, metadata, structured data, sitemap, lint, and build.

No application code, `INSIGHTS` entry, route, live metadata, sitemap, robots directive, structured data, published article, or production configuration was changed. The article remains unpublished; no deployment occurred. Lint and build were not run because this phase changed documentation only.
