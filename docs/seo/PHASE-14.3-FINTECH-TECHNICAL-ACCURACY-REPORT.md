# Phase 14.3 — Fintech technical accuracy report

**Scope:** Independent architecture and implementation-level review of the [unpublished Phase 14.2 draft](drafts/ARTICLE-FINTECH-SECURE-SOFTWARE-DRAFT.md), revised 2026-12-16. This is an editorial technical audit, not a production design review or verification of a deployed system.

## Corrections made in the draft

| Finding | Revision | Reason |
| --- | --- | --- |
| “Queues, outbox and reconciliation can close” the local/remote transaction gap overstated their guarantee. | The draft now says these patterns **manage failures** but cannot make a remote provider action atomic. | A local database commit and external API call are separate failure domains. Recovery and reconciliation remain necessary. |
| Gateway and processor were treated as interchangeable. | The draft now distinguishes a gateway connection from processor functions and notes one provider may supply both. | Avoids obscuring contractual and technical roles. |
| Orchestration “fallback” could imply that a timed-out payment may safely be resent to another provider. | Added a warning to resolve or isolate the unknown first outcome before cross-provider failover. | An ambiguous first attempt plus second-provider retry can produce two charges. |
| Provider idempotency could be read as the whole duplicate-prevention mechanism. | Added a stable business-operation identifier and local uniqueness alongside provider-supported idempotency. | Provider key windows and semantics differ; local command deduplication must be designed independently. [Stripe's documentation](https://docs.stripe.com/api/idempotent_requests) explicitly distinguishes API-version behavior and key retention. |
| Ledger wording did not say how balancing should be enforced. | The double-entry example now calls for debits and credits balanced in the relevant currency and committed together. | Prevents a partial posting from appearing to be a valid transfer; actual ledger and accounting rules remain product-specific. |
| The illustrative wallet reservation was ambiguous about failure and uncertainty. | The draft now releases a reservation on definitive failure, finalizes on relevant provider confirmation, and leaves uncertainty pending for investigation. | Avoids equating an API request with final funds movement. |
| PSD2 and its RTS were grouped as though both define payment-service roles. | The draft now assigns the framework to PSD2 and the SCA/communication controls to the RTS. | More accurately reflects the function of each instrument. |
| The editorial image brief sat after the public CTA and could be copied into the published body. | Moved the approved brief into draft metadata. | Preserves the brief without presenting production instructions to readers. No image asset or properties were invented. |

## Technical coverage and judgment

| Area | Audit assessment | Remaining implementation decision |
| --- | --- | --- |
| Transaction lifecycle | Explicit authorization, capture, settlement, refund and exception states; warns that rail/provider sequences vary. | Define the actual state machine and monotonic transition rules from selected provider contracts. |
| Data consistency | Correctly separates local atomic commits from remote effects and proposes queues/outbox/replay/reconciliation as recovery patterns. | Specify durable event IDs, replay behavior, concurrency control and correction authority. |
| Duplicate payments | Timeout example, local operation identity, provider idempotency, expired-key policy and cross-provider failover risk are covered. | Determine provider-specific key scopes/windows and the product's repeat-purchase semantics. |
| Webhooks | Authentication, deduplication, asynchronous handling, retry and operational investigation are covered. | Verify raw-payload/signing procedure, ordering assumptions and acknowledgements for each provider. |
| Wallet/ledger | Distinguishes UI, custody, stored value and ledger; explains balanced postings, reservations, reversals and customer-visible pending state. | Define account taxonomy, currency/rounding, holds, fees, posting finality, adjustments and reconciliation source of truth. |
| Reconciliation | Separates internal records from provider settlement evidence and assigns exception handling. | Establish cadence, matching keys, tolerances, ownership, ageing and escalation for each rail. |
| Banking APIs | Handles consent, token lifecycle, stale data and third-party outages; no universal open-banking law asserted. | Confirm market-specific access rights, contracts, authentication and consent expiry. |
| Identity and fraud | Distinguishes KYC vendor evidence, risk decisions, fraud alerts and an AML program; considers false positives and review. | Qualified advisers must identify any actual CDD/monitoring duties and retention policy. |
| API and data protection | Per-object authorization, least privilege, secrets, key controls, encryption and log minimisation are covered as engineering controls. | Threat-model actual tenants, privileged paths, backup copies and vendor access; choose concrete controls. |
| Availability and recovery | Bounded retries, queues, provider outage handling, RTO/RPO selection and restoration tests are described without invented targets. | Set business-specific recovery objectives and test evidence. |
| Mobile/dashboard UX | Distinguishes pending/settled balances, data freshness and interrupted-connectivity behavior. | Confirm which balances and statuses have authoritative financial meaning. |
| Build versus buy | Table compares provider-hosted capture, identity checks, ledger and orchestration through ownership and failure modes. | Verify each vendor's contract, data export, portability, support and scope allocation. |

## Limits of this audit

The article contains design principles and hypothetical scenarios, not executable specifications. No transaction schema, provider integration, ledger implementation, mobile application, or recovery test was available for hands-on validation. The proposed patterns are technically plausible but must be adapted and tested against chosen payment rails, currencies, jurisdictions, volumes and operational responsibilities. The source-by-source regulatory check is recorded separately in the [verification matrix](PHASE-14.3-FINTECH-SOURCE-VERIFICATION-MATRIX.md).

**Technical conclusion:** The corrected draft is useful for a buyer's architecture-planning conversation and avoids the most consequential implied guarantees. It is ready for qualified legal and editorial review, not implementation or publication approval.
