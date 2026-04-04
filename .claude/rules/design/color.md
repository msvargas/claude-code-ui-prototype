---
paths:
  - "app/**/*.{tsx,ts,scss,css}"
  - "**/*.module.scss"
  - "app/styles/**"
---

# Color Rules

## Color Space

Use **OKLCH** for all color definitions — perceptually uniform, predictable lightness manipulation:

```css
--color-primary: oklch(55% 0.25 250);    /* lightness chroma hue */
--color-neutral-50: oklch(97% 0.01 250); /* tinted neutral */
```

Fall back to hex/rgba only for external constraints (brand guidelines, third-party).

## Palette Structure

Every project needs 4 color groups:

| Group | Purpose | Tokens |
|-------|---------|--------|
| **Primary** | Brand, CTAs, active states | 1-2 hues, 3-5 lightness steps |
| **Neutral** | Text, borders, backgrounds | Tinted grays (add brand hue at chroma ~0.01) |
| **Semantic** | Success, warning, error, info | Fixed hues: green, amber, red, blue |
| **Surface** | Backgrounds, cards, overlays | 3-4 levels of depth |

## 60-30-10 Rule

- **60%** — dominant surface/background (neutral)
- **30%** — secondary elements (text, borders, cards)
- **10%** — accent (CTA, active states, highlights)

A dominant accent color makes everything compete. Restraint creates hierarchy.

## Tinted Neutrals

Never use pure gray. Always tint neutrals with the brand hue:

```css
/* Pure gray — flat and lifeless */
--neutral: oklch(50% 0 0);

/* Tinted neutral — warm and cohesive */
--neutral: oklch(50% 0.01 250);
```

Same for black — never `#000000`. Use `oklch(10-15% 0.01 <hue>)`.

## Contrast Requirements (WCAG AA)

| Element | Minimum Ratio |
|---------|---------------|
| Normal text (< 18px) | 4.5:1 |
| Large text (≥ 18px bold, ≥ 24px) | 3:1 |
| UI components, icons | 3:1 |
| Decorative elements | No requirement |

Never convey meaning through color alone — always pair with text, icon, or pattern.

## Dark Mode

Dark mode is NOT inverted light mode:
- Lighter surfaces = higher elevation (opposite of light mode)
- Desaturate accent colors slightly (reduce chroma by ~0.03)
- Reduce text font-weight by one step (400 → 300) for optical balance
- Use `oklch(95% ...)` not pure white for text — too harsh
- Increase spacing slightly — dark backgrounds make elements feel denser

## Alpha Transparency

Prefer explicit color tokens over `rgba(..., 0.5)`. Alpha transparency is a code smell — it means the color wasn't designed, it was approximated.

Exception: backdrop-filter overlays, glassmorphism effects.

## Avoid

- Pure black (`#000`) or pure white (`#fff`) as backgrounds
- More than 3 accent colors in one view
- Color-only status indicators (always add text/icon)
- Copying brand hex values into CSS without converting to OKLCH
