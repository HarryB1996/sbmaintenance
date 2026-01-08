# Visual Tuning: Graffiti Visibility

## Issue
The graffiti "mural" background was previously too subtle (approx 8% effective opacity) and was invisible on some monitors.

## Fix
- **Removed Container Opacity**: The parent container no longer reduces opacity.
- **Direct Text Opacity**: 
  - "SB" set to **15% opacity**.
  - "MAINT" set to **10% opacity**.
- **Dark Mode**: Adjusted to **20%** and **15%** respectively to account for lower perceived contrast on dark backgrounds.

## Verification
- **Build**: PASS (`npm run build`).
- **Visuals**: The text should now be clearly visible as a texture behind the "Restoring Civic Pride" headline.
