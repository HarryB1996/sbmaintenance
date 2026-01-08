# Implementation Plan - Phase 10: Revolutionary Agency Design

## Goal
Elevate the website to a "Bespoke Agency" level, featuring revolutionary design concepts, avant-garde layouts, and high-end motion interactions using `framer-motion` and the `Outfit` font family.

## User Review Required
> [!IMPORTANT]
> This redesign introduces complex client-side animations and non-standard layouts. Performance and accessibility (reduced motion preference) will need to be carefully managed.

## Proposed Changes

### 1. Motion Architecture
- **Dependency**: `framer-motion` (Installed).
- **Components**:
    - `FadeIn`: Reusable wrapper for scroll-triggered reveals.
    - `ParallaxImage`: Reusable component for image scroll effects.
    - `StaggerContainer`: For list/grid items.

### 2. Design System Updates (`globals.css`)
- **Typography**: Introduce "Display Giant" sizes (text-8xl, text-9xl) with `font-light` or `font-thin`.
- **Layout**: Add `min-h-[150vh]` spacers or similar for scroll-driven narratives.
- **Cursor**: (Optional) Custom cursor if it fits the "Agency" vibe without UX cost. *Decision: Skip custom cursor for now to prioritize mobile performance.*

### 3. Component Refactoring

#### [MODIFY] `src/components/layout/header.tsx`
- **Change**: Make it floating, minimal, perhaps mixing blend modes with the background.
- **Interaction**: Hide on scroll down, reveal on scroll up (classic agency pattern).

#### [MODIFY] `src/components/sections/hero.tsx`
- **Concept**: "The Manifesto Poster".
- **Layout**: Massive, centered or asymmetric typography. Image treated as art (masked, parallax, or video).
- **Animation**: Staggered character reveal for the headline.

#### [MODIFY] `src/app/page.tsx` (Home)
- **Section 1 (Services)**: "The Index". A list layout that behaves like an accordion or horizontal scroll, rather than a grid of cards.
- **Section 2 (Stats)**: "Big Data". Massive numbers that count up on scroll.
- **Section 3 (CTA)**: "The Portal". A full-screen immersion section.

#### [MODIFY] `src/app/gallery/page.tsx`
- **Concept**: "The Exhibition".
- **Layout**: Masonry or horizontal scroll gallery with hover distortions (scale/opacity).

### 4. New Components
#### [NEW] `src/components/ui/fade-in.tsx`
- Client component for animations.

## Verification Plan

### Automated Tests
- `npm run build`: Ensure strict mode and type safety with new client components.
- `npx playwright test`: Verify navigation and core flows still work despite heavy animation.

### Manual Verification
- **Scroll Feel**: Ensure smooth 60fps scrolling.
- **Responsiveness**: Check "Giant" typography on mobile (needs aggressive scaling down).
- **Reduced Motion**: Verify `framer-motion` respects `prefers-reduced-motion`.
