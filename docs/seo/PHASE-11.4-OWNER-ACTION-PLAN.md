# Phase 11.4 - Owner Action Plan

**Date:** 2026-12-15

## P0 - Before deployment

| Action | Status | Required evidence |
|---|---|---|
| Confirm canonical production domain | OWNER ACTION | Final HTTPS hostname |
| Configure DNS | OWNER ACTION | Production DNS records |
| Configure HTTPS certificate | OWNER ACTION | Valid certificate and renewal |
| Supply strong ADMIN_ACCESS_CODE | OWNER ACTION | Secret available only in protected environment |
| Choose single vs multiple instances | OWNER ACTION | Deployment topology |
| Configure absolute lead storage | OWNER ACTION | Non-public path and write permissions |
| Establish lead backup | OWNER ACTION | Frequency, retention and restore test |
| Configure trusted reverse proxy | OWNER ACTION | Loopback/CIDR and forwarded-header behavior |
| Approve public/legal business name | OWNER ACTION | Verified legal identity |
| Approve public contact email | OWNER ACTION | Only verified public email |

## P1 - Before launch

| Action | Status |
|---|---|
| Legal review of privacy and terms | OWNER ACTION |
| Approve Article 02 publication | OWNER ACTION |
| Approve Article 03 publication | OWNER ACTION |
| Approve or reject GA4 | OWNER ACTION |
| Supply GA4 Measurement ID if approved | OWNER ACTION |
| Set HSTS only after HTTPS/subdomain review | OWNER ACTION |
| Configure monitoring/error alerting | OWNER ACTION |
| Document deployment/rollback procedure | OWNER ACTION |
| Configure Search Console | OWNER ACTION |
| Configure Bing Webmaster Tools | OWNER ACTION |

## P2 - Post-deployment verification

| Action | Status |
|---|---|
| Run Lighthouse and Core Web Vitals | NOT TESTED |
| Run full automated accessibility scan | NOT TESTED |
| Run real mobile/desktop visual regression | PARTIAL |
| Submit sitemap | OWNER ACTION |
| Verify canonical/indexation | OWNER ACTION |
| Complete real GA4 live verification | OWNER ACTION |
| Test backup restoration | OWNER ACTION |

