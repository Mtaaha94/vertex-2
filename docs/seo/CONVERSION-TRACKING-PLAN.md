# Conversion Tracking Plan

## Environment Configuration

Set `VITE_GA_MEASUREMENT_ID` only when an approved GA4 property is available.

Example:

```text
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

No measurement ID is hardcoded. Without configuration, tracking remains inactive.

## Event Definitions

| Event | Trigger | Parameters |
| :--- | :--- | :--- |
| `page_view` | SPA route change | `page_path` |
| `cta_click` | ThemeButton link or contextual architecture CTA | `cta_label`, `destination` |
| `contact_form_start` | First focus inside contact form | None |
| `contact_form_submit` | Valid or invalid contact submission attempt | None |
| `contact_form_success` | Backend confirms contact persistence | None |
| `contact_form_error` | Client, server, or network contact failure | `error_type` |
| `rfp_form_start` | First focus inside RFP form | None |
| `rfp_form_submit` | RFP submission attempt | None |
| `rfp_form_success` | Backend confirms RFP persistence | None |
| `rfp_form_error` | Client, server, or network RFP failure | `error_type` |
| `service_page_view` | A service detail route is visited | `page_path` |
| `industry_page_view` | A detailed industry route is visited | `page_path` |

## Privacy Rules

- No names, emails, phone numbers, company names, project descriptions, or lead IDs are sent.
- Query parameters and form values are not sent as event parameters.
- GA4 is not loaded until analytics consent is granted and a measurement ID is configured.
- Local consent is stored as `granted` or `denied`.
- Declining or withdrawing removes the loaded analytics script, stops events, and resets the local gtag state.
- IP anonymization is requested during GA4 configuration.

## Funnel

1. Page view
2. Relevant service or industry view
3. CTA click
4. Form start
5. Submission attempt
6. Successful backend persistence

Submission attempts are not qualified leads. Only backend-confirmed success records a successful inquiry.

## Consent Requirements

Owner or legal review may be required for jurisdiction-specific consent and retention rules. The implementation is consent-aware and optional, but it does not claim legal compliance.
