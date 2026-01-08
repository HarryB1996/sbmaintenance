# Issues Log

## Missing / Blocked items
- **Sitemap**: Only 2 public pages found (Home, Gallery). Dashboard is ignored.
- **Fonts**: Site uses obfuscated font names (`kldz`, `nqdy`). Will need to substitute with similar Google Fonts (e.g., Roboto, Open Sans, or Inter).
- **Images**: Images are hosted on CDN (`rs-cdn`). Need to ensure we download them or use them via `next/image` with remote patterns.

## Technical Observations
- **Platform**: Rocketspark (Identified via `rs-` classes and CDN).
- **Responsiveness**: Site has mobile specific assets (`hcrop...`).
- **Accessibility**: Minimal ARIA labels detected in raw capture. H1 seems missing or styling used on H2 instead.

## Assumptions
- "Dashboard" link is for internal admin use and will not be replicated.
- Contact form will be reimplemented using a standard email handler.
