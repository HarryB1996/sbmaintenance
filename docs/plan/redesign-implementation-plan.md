# Implementation Plan: Enterprise Redesign

## Goal
Transform the operational Next.js clone into an "Enterprise-Grade" credibility system.
**Key Metrics**: "Calm", "Trust", "Performance", "No Gimmicks".

## User Review Required
> [!IMPORTANT]
> This plan overwrites the previous "modern" design with a stricter "institutional" design system. Confirming this direction before code execution.
> **Breaking Change**: The typography and color palette will be completely reset.

## Proposed Changes

### 1. Foundation Re-platform
#### [MODIFY] [globals.css](file:///c:/Dev/antigravity-workspace/sb-maintenance/src/app/globals.css)
- Reset CSS variables to the "Concrete & Steel" palette.
- Enforce strict `Inter` typography.
- Remove any existing "soft" shadows or gradients.

#### [MODIFY] [tailwind.config.ts](file:///c:/Dev/antigravity-workspace/sb-maintenance/tailwind.config.ts) (or via CSS variables)
- Define the `4px` spacing grid strictness.
- Define utility colors (`slate-50` to `slate-900`, `orange-600`).

### 2. Component Architecture (The "System")
#### [MODIFY] [button.tsx](file:///c:/Dev/antigravity-workspace/sb-maintenance/src/components/ui/button.tsx)
- **Style Update**: Sharp corners (or very tight 2px radius), solid colors, uppercase distinct labels.
- **Variants**: Remove "ghost" softness; replace with strict "border" or "link" styles.

#### [MODIFY] [header.tsx](file:///c:/Dev/antigravity-workspace/sb-maintenance/src/components/layout/header.tsx)
- **Layout**: Switch to "Utility Bar" aesthetic.
- **Typography**: Monospace font for phone numbers (Data-like).

#### [NEW] [section.tsx](file:///c:/Dev/antigravity-workspace/sb-maintenance/src/components/ui/section.tsx)
- A wrapper component to enforce the `py-24` vertical rhythm and `max-w-7xl` container alignment.

### 3. Page Re-Factoring
#### [MODIFY] [page.tsx](file:///c:/Dev/antigravity-workspace/sb-maintenance/src/app/page.tsx) (Home)
- **Hero**: Implement "Split Screen" or "Tech Spec" layout.
- **Content**: Replace "marketing blurbs" with "Service Matrix" (Grid of specs).
- **Trust**: Add "The Stat Line" component.

#### [MODIFY] [gallery/page.tsx](file:///c:/Dev/antigravity-workspace/sb-maintenance/src/app/gallery/page.tsx)
- Implement "Masonry" or "Grid" with metadata display (Surface, Method) overlay or caption.

#### [MODIFY] [contact/page.tsx](file:///c:/Dev/antigravity-workspace/sb-maintenance/src/app/contact/page.tsx)
- Re-style form to look like a "Service Request" (Ticket system aesthetic) rather than a "Chat" form.

## Verification Plan

### Automated
- **Lint**: Ensure no hardcoded hex values (use tokens).
- **E2E**: Verify critical paths (Contact Form) still function with new structure.

### Manual Verification
- **Visual Check**:
  - Does the site look "calm"? (Check for layout shifts).
  - Is the phone number visible instantly?
  - Are trust signals (SafetyContractor etc.) visible above the fold?
