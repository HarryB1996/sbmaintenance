# Enterprise Visual System Specification

## 1. Color Palette: "Industrial Clarity"
We eschew "brand colors" in favor of "utility colors." The palette is derived from materials: Concrete, Steel, Safety Orange.

### Neutral Foundation (The Concrete)
Used for backgrounds, borders, and structure.
- `slate-50`: Background (Main application surface)
- `slate-100`: Secondary Background (Panels, Cards)
- `slate-200`: Borders (Subtle definition of space)
- `slate-900`: Text (Primary content, max contrast)

### Functional Accent (The Safety Gear)
Used *only* for interactive elements that require attention (Buttons, Links).
- `orange-600` (#ea580c): Primary Action (High visibility, standard safety color)
- `orange-700` (#c2410c): Interactive State (Hover/Active)

### Semantic Signals
- `emerald-700`: Success/Verified (Darker green for authority, not "success-popup" neon)
- `red-700`: Alerts/Errors

## 2. Typography: "Engineered Legibility"
Typefaces are tools for communication, not decoration.

### Primary Typeface: `Inter` (Variable)
- **Rationale**: The standard for digital product legibility. Neutral, unadorned, high x-height.
- **Usage**: All interface text, body copy, and metadata.

### Display Typeface: `Archivo` or `JetBrains Mono` (Option)
- *Decision*: Stick to single family (`Inter`) for maximum restraint, OR use a slightly more "technical" header font.
- *Selected*: **Inter** for everything. We rely on weight and spacing, not font variety, to create hierarchy. This signals "System" over "Magazine."

### Hierarchy Scale (Mobile First)
- **H1**: `text-4xl` (Mobile) / `text-5xl` (Desktop) — Tracking `-0.02em` — `font-semibold`
- **H2**: `text-2xl` / `text-3xl` — Tracking `-0.01em` — `font-medium`
- **H3**: `text-lg` / `text-xl` — `font-medium`
- **Body**: `text-base` (16px) — `leading-relaxed` (1.6) — `text-slate-600`
- **Label**: `text-xs` (12px) — `uppercase` — `tracking-wider` — `font-bold` — `text-slate-500`

## 3. Layout System: "The Grid"
- **Container**: `max-w-7xl` (1280px). Wide but controlled.
- **Spacing Unit**: 4px base. All padding/margins are multiples of 4.
  - `p-4` (16px): Compact components
  - `p-8` (32px): Card padding
  - `py-24` (96px): Section spacing (Generous vertical rhythm)

## 4. Iconography
- **Set**: `Lucide React`
- **Style**: Stroke width `1.5px` (Fine, precise lines).
- **Color**: `slate-400` (Subtle) or `orange-600` (Active). Never black.

## 5. Components & "The Card"
- Avoid drop shadows where possible. Use **borders** (`border border-slate-200`) to define edges.
- If shadows are needed for depth, use `shadow-sm` (ultra subtle).
- **Buttons**:
  - *Primary*: Solid Orange, sharp corners (rounded-sm), uppercase label optional.
  - *Secondary*: Border only, Slate text.
