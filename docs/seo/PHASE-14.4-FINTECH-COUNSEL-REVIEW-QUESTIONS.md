# Phase 14.4 — Questions for qualified fintech legal and compliance counsel

**Status:** Review handoff for the [unpublished draft](drafts/ARTICLE-FINTECH-SECURE-SOFTWARE-DRAFT.md), not counsel's answers or approval. The [claim register](PHASE-14.4-FINTECH-LEGAL-CLAIM-REGISTER.md) maps article wording to sources. The [owner decision register](PHASE-14.4-FINTECH-OWNER-DECISION-REGISTER.md) contains unknown business facts that counsel will need. Ask counsel to identify the governing jurisdiction, entity, activity, rule version and effective date for every answer, including any exemption or partner-dependent allocation.

## United States

1. Given the actual customer, contract and fund flows, which activities might bring an entity within FinCEN's money-services-business/money-transmitter definitions? Which exceptions or agent arrangements require analysis, and who would register if registration is required?
2. In each intended state, could money-transmitter licensing, an exemption, a bank/partner arrangement or another state rule apply? What activities must be withheld until the answer is settled?
3. Which business entity is merchant of record, payment-service provider, technology vendor or agent under the actual contracts? What do provider agreements assign to it for authorisation, settlement, refunds, chargebacks, complaints and records?
4. Which federal/state AML, customer-identification, customer-due-diligence, sanctions, transaction-monitoring, suspicious-activity and recordkeeping duties attach to that entity and activity? Which may be performed by vendors, and which accountability remains?

## United Kingdom

5. Does the proposed flow constitute a payment service, issuance of e-money, a wallet that only displays another institution's balance, or another model under the Payment Services Regulations 2017 and Electronic Money Regulations 2011? What facts about receipt, custody, redeemability and the customer claim decide?
6. Which authorisation, registration, agent, exemption or partner-structure questions arise for each entity? Does the software supplier itself take on any regulated role, or only the operator?
7. If customer funds are received or held, what safeguarding, redemption, reconciliation, disclosure and customer-terms obligations may apply, and to whom?

## European Union

8. Does the actual service fall within PSD2 and the relevant national implementing law? Which party is an account-servicing PSP, payment-initiation provider, account-information provider, other PSP or technical service provider? Which authorisation/exemption or passporting rules matter?
9. For the specific transaction and actor, which PSD2 strong-customer-authentication and secure-communication RTS provisions apply, including transaction monitoring and exemptions? Who performs each control and retains evidence?
10. As of the proposed publication date, what is the formal legislative status of PSD3 and the proposed Payment Services Regulation? Have either been adopted/published, and what later transposition or application dates exist? Which wording in the draft must change if the position has moved since 2026-12-16?
11. Does GDPR apply to the contemplated processing under its territorial rules? Identify controller, joint-controller and processor roles, lawful bases, notices, data-subject rights, Article 28 agreements, transfers, security, breach and retention obligations for the actual data flows.
12. Does DORA apply to the proposed entity under Article 2, or to a relevant ICT third-party relationship? What operational-resilience, incident, testing, contract and third-party-risk obligations would be the operator's, supplier's or partner's? Check later amendments and delegated measures.

## Cards, payment providers and contracts

13. Which entities, systems, pages, scripts, logs, support tools and providers are in the cardholder-data environment? Which PCI DSS version, validation method and payment-party requirements apply to each? Is the platform a merchant, service provider, both or neither for the particular flow?
14. If hosted card capture or tokenisation is selected, which data and functions actually stay outside the platform, and what PCI or contractual responsibilities remain? What evidence is needed rather than an assumed exemption?
15. Which provider terms govern payment authorisation, capture, settlement finality, refunds, disputes, reconciliation reports, idempotent retries and incident reporting? Who contracts with end users and handles complaints?

## Wallet and ledger

16. Does the proposed wallet hold or represent customer funds, stored value, a redeemable claim, payment credentials or only a displayed balance? Who legally holds and owes the funds at each stage, and who can instruct transfer or redemption?
17. What licensing, safeguarding, redemption, segregation, insolvency, reconciliation, ledger, audit and recordkeeping duties follow from that exact arrangement in each market? Does a provider's regulated status change the operator's duties, and how do contracts document that allocation?
18. Are the draft's terms “available,” “pending,” “settled,” “reserve,” “payout” and “refund” consistent with the legal rights and provider rails in the actual design? Could any customer-facing display misstate an enforceable balance or settlement state?

## KYC, AML, fraud and privacy

19. Which party owns customer due diligence, sanctions screening, risk decisions, ongoing monitoring, escalation, reporting and evidence retention? Which verification tasks can be outsourced, and what oversight is required?
20. Which fraud controls are product-risk choices and which are legally mandated transaction-monitoring or AML/CFT controls for the actual entity? What separate review, appeal, escalation and reporting paths are needed?
21. For identity documents, device signals, transaction records and provider evidence, what collection, use, sharing, access, deletion and retention rules apply in each jurisdiction? How should conflicting preservation and erasure duties be handled?

## Editorial sign-off requested from counsel

22. Review [claims L01–L31](PHASE-14.4-FINTECH-LEGAL-CLAIM-REGISTER.md) and mark each **approved as qualified**, **revise with exact wording**, **remove**, or **not applicable**. Cite the operative text and version; distinguish legislation, binding delegated rules, regulator guidance, international/industry standards, provider contracts and editorial engineering recommendations.
23. Identify any material obligation omitted from this high-level buyer guide that makes its framing misleading for the owner's *actual* intended product and launch markets. Identify any wording that could imply The Apps Vertex is licensed, a bank/processor, PCI validated, or able to guarantee compliance.
24. Confirm whether counsel's review covers only general editorial accuracy or also a particular owner's business model. Record review date, jurisdictions and limitations. Counsel review does **not** authorize publication; the owner must separately approve the final wording and publication.
