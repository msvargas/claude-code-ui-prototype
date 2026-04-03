---
paths:
  - "app/**/*.{tsx,ts,scss,css}"
  - "**/*.module.scss"
---

# Typography Rules

## Type Scale

Use a modular scale with 5 core sizes. Define as CSS custom properties in `tokens.css`:

```
--text-xs    → captions, labels (11-12px)
--text-sm    → secondary text, metadata (13px)
--text-base  → body text, UI elements (14-16px)
--text-lg    → subheadings, emphasis (16-18px)
--text-xl+   → headings, hero (20px+, use clamp() for fluid)
```

Body text minimum: **16px on mobile**, 14px acceptable on desktop for dense UI.

## Font Pairing

- Maximum **2 font families** per project
- Pair on contrast: one display/heading + one body/UI font
- Heading and body should differ on at least 2 axes (weight, width, serif vs sans, geometric vs humanist)
- For prototyping: system font stack (`-apple-system, BlinkMacSystemFont`) is a valid choice — it's not lazy, it's native fidelity

## Line Height

| Context | Line Height |
|---------|-------------|
| Body text | 1.5 — 1.6 |
| UI labels / buttons | 1.2 — 1.3 |
| Headings (large) | 1.0 — 1.2 |
| Code / monospace | 1.5 — 1.7 |

## Line Length

Optimal: **65-75 characters** per line for body text. Use `max-width` on text containers, not on the whole layout.

## Fluid Typography

Use `clamp()` for headings only. Keep body/UI text at fixed `rem` values:

```css
--text-hero: clamp(2.5rem, 1rem + 5vw, 5rem);  /* fluid */
--text-base: 0.875rem;                            /* fixed */
```

## Font Loading

- `font-display: swap` always
- Preload only the critical weight/style (usually regular 400)
- Subset if using Google Fonts (latin only unless needed)
- Provide fallback font metrics to minimize CLS

## OpenType Features

- `font-variant-numeric: tabular-nums` for data tables, clocks, prices
- `font-feature-settings: "liga" 0` in code blocks
- `letter-spacing: 0.02-0.08em` for uppercase labels only — never on body text

## Avoid

- Using more than 3 font weights in one component
- Pixel values for font-size (use rem/em)
- Generic fonts without deliberate choice (Inter, Roboto for "distinctive" work)
- `text-transform: uppercase` on more than labels/badges
