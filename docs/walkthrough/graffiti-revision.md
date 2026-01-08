# Visual Tuning: Graffiti Mural Revision

## Changes
To address the feedback that the previous iteration lacked "graffiti" context, we have completely overhauled the Hero section.

### 1. Concrete Wall Background
- **Texture**: Integrated a high-resolution concrete wall image from Unsplash.
- **Vignette**: Added a gradient overlay to blend the wall into the page content.

### 2. "SB MAINTENANCE" Mural
- **Full Text**: Now displays "SBMAINT" / "ENANCE" in giant lettering.
- **Blending**: Used `mix-blend-overlay` and `blur-[2px]` to make the text look like it is *painted on the wall*, interacting with the concrete texture.
- **Font**: Confirmed use of `Rubik Wet Paint` for that "dripping paint" aesthetic.

## Verification
- **Build**: PASS (`npm run build`).
- **Visuals**: The Hero now looks like a physical wall being restored, with the clean "Restoring Civic Pride" text floating in front of it.
