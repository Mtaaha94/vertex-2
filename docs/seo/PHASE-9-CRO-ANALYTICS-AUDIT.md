# Phase 9 CRO, Lead Generation, and Analytics Audit

## Existing Conversion Journey

1. A visitor arrives through the homepage, a service, industry, solution, project, or insight page.
2. The visitor reaches `/start-a-project` or `/contact`.
3. The Contact form collects name, work email, organization, capability, and a project overview.
4. The RFP form collects capability, engagement model, timeline, budget range, scope, name, email, organization, and role.
5. `/api/contact` and `/api/rfp` validate and persist leads to `data/leads.json`.
6. The Admin CRM exposes records through authenticated endpoints.

## Audit Findings

- CTAs were present across the website but analytics did not exist.
- Contact and RFP validation was already present on the client and server.
- Both submission flows have loading indicators and success/failure states.
- No consent mechanism or optional analytics loader was present.
- The lead APIs and Admin CRM are compatible with a privacy-safe event layer.
- No analytics account, property, or measurement ID was configured.
- Article 03 was not published and has not been modified.

## Friction Addressed

- Consistent ThemeButton CTA clicks now emit a privacy-safe event with label and destination, without PII.
- Contact and RFP forms emit start, submit, success, and error events.
- Success events fire only after the backend returns success.
- Form focus begins form-start measurement once per mounted form.
- The server rejects exact recent duplicate submissions for 30 seconds.
- An optional consent dialog prevents analytics loading until the visitor chooses.
- The Privacy Policy exposes allow and withdraw controls.

## Not Changed

- Lead schemas and persistence
- `/api/contact` and `/api/rfp` contracts
- Admin CRM behavior
- Website routes or visual design
- Published articles
- Crawler policies
- Lead storage
