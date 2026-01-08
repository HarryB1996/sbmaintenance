# Revolutionary Agency Design

## Overview
The website has been transformed into a "Bespoke Agency" experience. It breaks free from the standard grid, utilizing "Swiss Style" asymmetry, massive "Poster" typography, and cinematic motion reveals.

## Key Features

### 1. The Manifesto Hero
- **Concept**: Typography as art. "Restoring Civic Pride" is presented in giant, staggered text.
- **Interaction**: Parallax image layers and smooth entry animations.

### 2. The Services Index
- **Concept**: Instead of cards, services are presented as a high-end catalogue/index list.
- **Interaction**: Hover effects slide content laterally (`translate-x`), creating a dynamic, fluid feel.

### 3. "Big Data" Stats
- **Concept**: Statistics are presented as monumental figures (`text-9xl`) that dominate the screen, reinforcing authority.

### 4. The Exhibition Gallery
- **Concept**: A masonry-hinted layout where images are treated as art exhibits with "Exhibit 01" metadata.

### 5. Motion System (`FadeIn`)
- All elements enter the stage with a choreographed `stagger`, `fade`, and `slide` using `framer-motion`.

## Verification
- **Build**: PASS (`npm run build`).
- **Performance**: Client-side animations are optimized with `whileInView` and `viewport: { once: true }` to reduce load.
