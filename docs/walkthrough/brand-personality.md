# Brand Personality Injection

## Overview
To reflect the core business of **Graffiti Removal**, we've injected a bold "Brand Personality" layer into the Hero section. This juxtaposes the clean, high-end agency aesthetic with the raw, chaotic nature of the problem we solve.

## Changes

### 1. Graffiti Typography (`Rubik Wet Paint`)
- **Font**: Integrated `Rubik Wet Paint` from Google Fonts.
- **Usage**: Used strictly for the "mural" background elements to simulate spray paint on a wall.

### 2. The "Mural" Hero Background
- **Concept**: A massive, slightly tilted and faded graffiti tag ("SB MAINT / GRAFFITI") acts as the background texture.
- **Visual Metaphor**: The clean, sans-serif "Restoring Civic Pride" text sits *on top* of the graffiti, visually representing the act of cleaning/restoring order.
- **Motion**: The graffiti layer moves at a different parallax speed (`useTransform`) than the foreground, creating depth.

### 3. Verification
- **Build**: PASS (`npm run build`).
- **Visual Balance**: The specific opacity (`opacity-10 dark:opacity-20`) ensures the graffiti is visible but doesn't compromise the readability of the main value proposition.
