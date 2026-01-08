# Implementation Plan - Phase 11: Production Polish & Dark Mode

## Goal
Make the "Revolutionary Agency" design functional, production-ready, and support a high-end Dark Mode. Enhance the Service Design aspects by ensuring user flows are clear despite the avant-garde aesthetic.

## User Review Required
> [!NOTE]
> Dark Mode will invert the "Clean Light" theme (Off-White -> Deep Charcoal/Black). The "Revolutionary" typography and motion will remain, but tailored for a "Dark Art Gallery" feel.

## Proposed Changes

### 1. Theme Infrastructure
- **Dependency**: `next-themes` (Installed).
- **Files**:
    - `src/components/theme-provider.tsx` (New): Wrapper component.
    - `src/app/layout.tsx`: Wrap body in `ThemeProvider`.
    - `src/app/globals.css`:
        - Define CSS variables for `--background`, `--foreground`, `--accent`, etc.
        - Support `.dark` class overrides.

### 2. Dark Mode Design System
- **Light Mode**:
    - bg: `#F4F4F4` (Clean Stone)
    - text: `#111111` (Ink)
- **Dark Mode**:
    - bg: `#0a0a0a` (Deep Void)
    - text: `#ededed` (Mist)
    - accent: `#333333` (Graphite)

### 3. Functional UX Enhancements (Service Design)
- **Home Page**:
    - Add clear "Call to Actions" that stand out more in the list view.
    - Ensure hover states on the "Index" list provide sufficient feedback (cursor change, subtle indent).
    - Add a "Trust/Verification" section that details the *process* (e.g., "1. Inspect -> 2. Resolve -> 3. Protect") to ground the abstract design in service reality.

### 4. Components Refactor
#### [MODIFY] `src/components/layout/header.tsx`
- Add `ThemeToggle` button (Sun/Moon icon).
- Ensure readability in both modes (mix-blend-mode might be tricky, might need explicit colors).

#### [MODIFY] `src/components/sections/contact-form.tsx`
- Ensure form inputs look premium in Dark Mode (dark gray backgrounds, light text).

### 5. New Components
#### [NEW] `src/components/theme-toggle.tsx`
- Simple client component to switch themes.

## Verification Plan

### Automated Tests
- `npm run build`: Verify no hydration mismatches with `next-themes`.

### Manual Verification
- **Theme Switching**: Toggle between Light/Dark. Verify no "flash of wrong theme" and all text remains legible.
- **Mobile Responsiveness**: Check the "Exhibit" gallery and "Index" list on a phone screen.
- **Form Usability**: Verify inputs are clearly visible in Dark Mode.
