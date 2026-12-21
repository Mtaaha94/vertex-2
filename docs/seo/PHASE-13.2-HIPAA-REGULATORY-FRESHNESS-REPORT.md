# Phase 13.2 — HIPAA regulatory freshness and editorial revision

**Status:** UNPUBLISHED EDITORIAL DRAFT — AWAITING OWNER AND QUALIFIED LEGAL REVIEW. Review date: 2026-12-16. No publication date assigned.

## Authoritative rule and timing

The primary source reviewed was the full [Federal Register final rule](https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23429.htm), **HIPAA Privacy Rule: Changes To Support Coordinated Care and Individual Engagement and Reduce Regulatory Burdens**, **91 FR 74848–74968**, FR Doc. **2026-23429**, published **2026-11-19**. The review covered the preamble, public-comment responses, and amendatory text for 45 CFR sections 164.502, 164.506, 164.524, and 164.532(e), rather than relying on a fact sheet alone.

| Date | Regulatory position relevant to this draft |
| --- | --- |
| **2026-12-16 — editorial review** | The existing Privacy Rule and existing Security Rule remain operative. The November 2026 Privacy Rule amendments are published but not yet effective. Current individual-access response rules are described in the final rule as a usual 30-day period with a possible one-time 30-day extension. |
| **2027-01-19 — effective** | The 2026 Privacy Rule final rule takes effect. Its provisions do not thereby become universal obligations for every health-related app; applicability depends on regulated role, records, function, and the specific provision. |
| **2027-07-19 — compliance** | Persons subject to the rule must comply with its **applicable** new requirements by this date. The rule changes the covered-entity access-response period to as soon as practicable and no more than 15 calendar days, with a possible one-time extension of up to 30 calendar days under the rule's conditions. |
| **Security Rule** | [HHS's current Security Rule summary](https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html) identifies the existing safeguards as the rule currently in effect. The [2025 Security Rule NPRM](https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/index.html) is a **separate proposal** and was not presented as operative law. |

The final rule provides a narrow deemed-compliance transition for certain **pre-existing written BAAs** at revised 45 CFR section 164.532(e): the agreement must have been in place before **2026-11-19** and meet the stated conditions, including no renewal or modification during **2027-01-19 through 2027-07-19**. The contract/documentation transition ends at the earlier of a renewal or modification on or after **2027-07-19** or **2028-01-18**. It does **not** defer other applicable duties, including access-response duties. The article mentions only the existence and limited scope of this transition; applying it to any contract requires counsel. [Federal Register transition text](https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23429.htm)

## Claim-by-claim reconciliation

| Draft topic | Assessment of prior wording | Revision or reason retained |
| --- | --- | --- |
| Privacy Rule and entity scope | **Unaffected, with date qualification.** The definitions and basic covered-entity/business-associate distinction still provide the right starting point. | Added an explicit December 2026 legal snapshot so the reader does not mistake the new final rule for an already-effective requirement. Applicability remains fact-specific. |
| Individual access to PHI | **Update needed.** The earlier draft mentioned patient access only generally. | Added the future 15-calendar-day response period, possible extension, and qualified personal-health-app form/format language. Did not claim that every product must create a new app interface; the rule says it does not independently require technology to gain that capability. |
| Business associate responsibilities | **Qualification needed.** The original direct-duties and subcontractor statements remain valid but omit access-request allocation. | Clarified that the business associate supplies PHI to the covered entity or, when the written arrangement specifies, directly to the individual/designee; the covered entity remains responsible for the right of access. No blanket direct-to-patient duty was asserted. |
| BAAs | **Qualification needed.** The general BAA planning guidance is still supported. | Added a limited reference to the final rule's qualifying pre-existing-contract transition and explicitly stated it does not suspend other duties. The source register gives exact conditions and dates. |
| Care coordination and case management | **Update needed.** The original article did not analyze these workflows. | Added a short conditional note on the final rule's health-care-operations clarification and permission for certain third-party disclosures. It does not equate a permission with a mandatory disclosure or assume every recipient is a business associate. |
| Minimum necessary | **Qualification needed.** The prior phrase “including treatment disclosures” was too broad for a sensitive distinction. | Specified the existing exception for disclosures to, or requests by, a provider for treatment. Explicitly noted that the proposed new exception for care-coordination/case-management **health care operations** was **not finalized**. |
| Security safeguards, risk analysis, encryption, audit controls, cloud, API practices | **Unaffected by this Privacy Rule amendment.** | Preserved the technical detail and the legal-versus-engineering distinction. The separate Security Rule NPRM is identified as a proposal. |
| Compliance assurances and claims about The Apps Vertex | **Unaffected.** | Preserved the warning that encryption, hosting, a BAA, or development work alone cannot guarantee compliance. No certification, deployment, or client outcome was added. |

## Exact document changes

1. `ARTICLE-HIPAA-COMPLIANT-HEALTHCARE-SOFTWARE-DRAFT.md` — updated the editorial review date and source-key range; added one dated Privacy Rule timing subsection; qualified individual access, BAA and business-associate response paths, care coordination, and minimum necessary; added one access-workflow checklist item. Existing section sequence, technical table, five FAQs, internal links, CTA, SEO fields, and image brief remain.
2. `ARTICLE-HIPAA-RESEARCH-SOURCES.md` — added H12 (full Federal Register rule with citation, publication/effective/compliance dates and relevant sections), H13 (HHS Privacy Rule overview/fact sheet), and H14 (HHS current Security Rule and NPRM status); documented the not-finalized minimum-necessary proposal and the narrow BAA transition.
3. `PHASE-13.1-HIPAA-ARTICLE-EDITORIAL-REVIEW.md` — labeled its 2026-12-15 findings as historical and added a current Phase 13.2 addendum and review gates.
4. This report — records the regulatory comparison, source limitations, and remaining gates.

## Source checks and limitations

- [Federal Register final-rule text](https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23429.htm): opened and examined, including operative amendment language. The [HHS 2026 Privacy Rule page](https://www.hhs.gov/hipaa/for-professionals/privacy/2026-privacy-final-rule/index.html) and [fact sheet](https://www.hhs.gov/hipaa/for-professionals/privacy/changes-support-coordinated-care-individual-engagement-reduce-regulatory-burdens-final-rule.html) were corroborating sources, not substitutes for the rule.
- [HHS current Security Rule summary](https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html) and [Security Rule NPRM page](https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/index.html): opened and checked. Both distinguish the operative rule from proposed modifications.
- [HHS regulatory initiatives index](https://www.hhs.gov/hipaa/for-professionals/regulatory-initiatives/index.html): rechecked via an indexed HHS search excerpt; direct browser-tool opening returned an internal error. No conclusion rests solely on that excerpt. This is the one official page not independently inspected in full.

## Unresolved legal and editorial questions

- Counsel should confirm which of a prospective project's records are in a designated record set, which access workflows and vendors are involved, and whether any patient-selected app is acting independently or on behalf of a covered entity.
- Counsel should classify the actual covered entities, business associates, subcontractors, and care-coordination recipients. A third party receiving PHI for its own services is not automatically a business associate, and the new disclosure permission is conditional.
- Counsel should determine whether a specific BAA qualifies for the limited transition and whether state law, other federal law, Part 2, court orders, or contractual terms impose additional or different duties.
- The owner should decide whether the final article will show linked source notes in the body or a references section. Current bracketed keys are for editorial review.
- The planned featured image still needs actual creation, inspection, and verification. No image path, dimensions, final alt text, or social-image metadata was invented.

Before publication, recheck regulatory and judicial status, obtain owner and qualified legal approval, convert source keys to reader-facing citations, verify the real image, and then run the ordinary application, SSR, metadata, structured-data, and sitemap checks under a separately authorized publication task. No application files or published content were modified in Phase 13.2; lint/build were not needed for documentation-only changes. No article was published or deployed.
