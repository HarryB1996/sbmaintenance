# Design Reversion: Clean Aesthetic Restored

## Overview
Per client request, we have reverted the "Graffiti Mural" experiment and restored the clean, high-end "Revolutionary Agency" design.

## Current State

### 1. Hero Section
- **Restored**: The "Manifesto Poster" design is back.
- **Visuals**: Clean "Restoring Civic Pride" typography against the high-quality restoration background image.
- **No Graffiti**: All `Rubik Wet Paint` fonts and wall textures have been removed.

### 2. Technical Cleanup
- **Fonts**: `Rubik Wet Paint` removed from `layout.tsx` and `globals.css` to reduce bundle size.
- **Config**: Unsplash image domain retained (harmless, good for future).

## Verification
- **Build**: PASS (`npm run build`).
- **Aesthetic**: The site returns to the "Art Gallery" feel—minimal, precise, and authoritative.
