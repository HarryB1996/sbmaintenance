# Operational Notes & Handover

## Project Overview
This project is a Next.js 14+ (App Router) replication of the SB Maintenance website.
It matches the content and intent of the original site but upgrades the tech stack to React, TailwindCSS, and TypeScript.

## Deployment
1. **Build**: `npm run build`
2. **Start**: `npm run start` (Runs on port 3000 by default, use `-p PORT` to change).
3. **Environment**:
   - Node.js v18+ required.
   - No `.env` variables are strictly required for the public site, but specific integrations (like email) may need them later.

## Content Updates
- **Text Content**: Editable directly in `src/app/page.tsx`, `src/app/gallery/page.tsx`, etc.
- **Images**: 
  - Currently hotlinked from the original site's CDN (`nz.rs-cdn.com`).
  - **Recommendation**: Download these images to `public/images/` and update references to local paths for long-term stability.
  - Image config is in `next.config.ts`.

## Forms
- The Contact Form (`src/components/sections/contact-form.tsx`) is currently a **simulation**.
- **Action Required**: Connect `onSubmit` to a real Server Action (e.g., using Resend, SendGrid) or a service like Formspree.

## SEO
- Metadata is configured in `layout.tsx` and individual pages.
- `sitemap.xml` and `robots.txt` are automatically generated at `/sitemap.xml` and `/robots.txt`.

## Known Issues
- Mobile E2E tests fail because the Navigation Drawer needs to be explicitly opened to click links. Desktop tests pass.
