# Implementation Plan: SB Maintenance Redesign

## 1. Architecture Overview
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Type Checking**: Strict
- **Deployment**: Static Export or Vercel/Node (assumed Node based on form requirements, but can be Static with external form service). *Decision: Standard Build.*

## 2. Dependencies to Add
- `lucide-react` (Icons)
- `clsx`, `tailwind-merge` (Class utility)
- `react-hook-form` + `zod` (Form validation)

## 3. Phase A: Foundation (Setup)
- [ ] Install dependencies.
- [ ] Configure Fonts (`next/font/google`: Inter, Manrope).
- [ ] Configure Tailwind (`globals.css`, colors).
- [ ] Create `components/ui` folder (Button, Input, Textarea).

## 4. Phase B: Components & Layout
- [ ] **Header**: Sticky, responsive, hamburger menu.
- [ ] **Footer**: Grid layout with contact info.
- [ ] **Hero**: Background image support, prominent CTA.
- [ ] **ContactForm**: Server Action handling, Zod validation.

## 5. Phase C: Pages Implementation
- [ ] **Home (`/`)**: Hero -> Features -> Services -> Text Content -> CTA.
- [ ] **Gallery (`/gallery`)**: Grid layout, Next.js Image component optimization.
- [ ] **Contact (`/contact`)**: Form + Google Map embed (or static map image).
- [ ] **Privacy (`/privacy`)**: Static text.

## 6. Phase D: SEO & Performance
- [ ] Implement `Metadata` API for all pages.
- [ ] Generate `sitemap.xml` using `next-sitemap` or built-in `sitemap.ts`.
- [ ] Generate `robots.txt`.
- [ ] Audit Lighthouse score (Target >95).

## 7. Phase E: Quality Assurance
- [ ] **Unit Tests**: Test Form validation logic.
- [ ] **E2E Tests**: Verify navigation flow, form submission simulation.
- [ ] **Accessibility**: Axe check for contrast and aria-labels.
