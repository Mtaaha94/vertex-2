# The Apps Vertex responsive audit

**Date:** 21 December 2026  
**Preview tested:** local production build at `http://127.0.0.1:4173`

## Scope and route inventory

The frontend uses React 19, Vite 8, Tailwind CSS 4, and React Router. I inspected the route table, shared header and footer, page templates, detail-page data, forms, media wrappers, and existing responsive styles. The audit exercised **48 URL paths**: **43 public content pages**, the admin route, the explicit 404 route, and three industry slugs without a full detail page (which correctly show the not-found page). All **43 public content routes** received the shared responsive fixes below. The browser audit script derives service, project, industry, and insight detail URLs from `src/data`, so these detail templates were included rather than checking only index pages.

The tested widths were 320, 360, 375, 390, 414, 430, 480, 600, 640, 768, 820, 912, 1024, 1280, 1366, 1440, 1536, 1600, 1920, 2560, and 3440 CSS pixels. Additional hero checks covered 1479 and 1480 pixels. Short landscape checks used a 360-pixel viewport height at 320, 640, 768, and 912 pixels wide.

## Issues found and changes made

| Area | Finding | Change |
| --- | --- | --- |
| Shared call-to-action button | An unshrinkable pill caused page-level horizontal scrolling on the homepage at 320 px and Pricing at 320–390 px. | Allowed the pill and text to shrink and wrap within the viewport while retaining its visual style. |
| Homepage hero | Supporting copy and calls to action did not share the left edge of “PRODUCTS” when “DIGITAL” and “PRODUCTS” sat on the same row. | Put the title and copy on a shared responsive grid. Their measured left edges now match at every checked width from 320 to 3440 px. |
| Filters, carousel pager, search, pagination | Several discrete controls were smaller than the preferred 44 × 44 px touch target. | Increased target sizes in the homepage, Services, Projects, Insights, and FAQ. |
| Header | Mobile accordion state could persist across route changes and did not expose its expanded state to assistive technology. The search overlay could exceed a short landscape screen. | Reset accordion state on navigation, added `aria-expanded`, and allowed the search overlay to scroll vertically. |
| Consent banner | The banner could occupy too much of a short landscape viewport. | Capped its height against the dynamic viewport and enabled internal vertical scrolling. |
| Footer actions | Two action links were under 44 px tall. | Set a 44 px minimum height. |

The existing Tailwind breakpoints remain in use: `sm` 640 px, `md` 768 px, `lg` 1024 px, `xl` 1280 px, and `2xl` 1536 px. The hero uses layout-specific transitions at 600 and 1480 px because its title changes between one and two columns there. The brand colors, content, imagery, and page sections were preserved.

## Browser and viewport results

| Test | Scope | Result |
| --- | --- | --- |
| Headless Chrome | 48 paths × 21 widths = 1008 combinations | No document/body horizontal overflow; no captured JavaScript exceptions. |
| Headless Edge | 48 paths × 21 widths = 1008 combinations | No document/body horizontal overflow; no captured JavaScript exceptions. |
| Chrome mobile emulation | 20 representative paths × 4 widths (320, 390, 480, 768 px) | No page-level overflow or captured JavaScript exceptions. |
| Short landscape | Home, Pricing, Contact × 4 widths at 360 px high | No page-level overflow. The consent banner fits within the viewport and can scroll. |
| Hero alignment | 320, 375, 600, 640, 768, 1024, 1280, 1366, 1440, 1479, 1480, 1536, 1920, 3440 px | “PRODUCTS” and the supporting-copy block had identical measured left positions. |

Interaction checks passed in both Chrome and Edge: mobile menu opening, nested Services expansion, mobile search opening and closing with Escape, desktop mega menu, Services and Projects filters, FAQ accordion, Insights pagination, Pricing table's controlled horizontal scroll, Contact field fit, and request-for-proposal step validation. The Pricing table's own horizontal scroll is intentional and does not make the page scroll sideways.

Representative screenshots: [home at 320 px](screenshots/home-320x900.png), [home at 640 px](screenshots/home-640x900.png), [home at 1440 px](screenshots/home-1440x900.png), [home at 3440 px](screenshots/home-3440x900.png), [Pricing at 320 px](screenshots/pricing-320x360.png), and [Contact at 768 × 360](screenshots/contact-768x360.png). The audit runner is [`tests/responsive-browser-audit.py`](../../tests/responsive-browser-audit.py).

## Project checks

- `npm.cmd run lint`: passed (`tsc --noEmit`).
- `npm.cmd test`: 10 passed, 0 failed.
- `npm.cmd run build`: passed. Vite reported an existing large JavaScript chunk warning; it is a bundle-size warning, not a build failure.

## Remaining verification and limits

Firefox, Safari, iOS Safari, Android Chrome on a physical device, and actual touch hardware were unavailable in this environment. Chrome's mobile emulation checks viewport and touch-mode behavior but is not a substitute for those devices. The local frontend preview did not exercise live backend submission or production hosting. The automated width check detects page-level overflow, not every possible visual overlap; representative screenshots were reviewed manually. A 320 px touch-target scan still finds compact inline text links, footer navigation links, and 40 px logo links. Enlarging every inline link would materially alter the current typography and spacing, so those remain for a dedicated accessibility review. These are the remaining items before claiming universal device and browser coverage.
