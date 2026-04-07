# Design System — [PROJECT NAME]

> **Setup required.** This file is a placeholder.
>
> Run `npm run setup:design` to select a pre-built design system from the
> [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) collection
> (58 systems: Apple, Linear, Vercel, Raycast, Cursor, Warp, and more),
> or fill in this template manually following the
> [Stitch DESIGN.md standard](https://stitch.withgoogle.com/docs/design-md/overview).
>
> **Token prefix:** The setup script will ask you for a CSS custom property prefix
> (e.g. `--myapp-`, `--ds-`, `--proto-`). Once set, that prefix is used throughout
> this file and in `app/styles/tokens.css`.

---

## 1. Visual Theme & Atmosphere

_Describe the overall visual direction: dark-first or light-first, key aesthetic qualities
(glassmorphism, brutalism, editorial, etc.), atmosphere, and defining characteristics._

---

## 2. Color Palette & Roles

_Define all color tokens with their CSS custom property names (using your chosen prefix),
their values in OKLCH, and their roles (background, text, accent, border, semantic)._

### Primary
| Token | OKLCH | Use |
|-------|-------|-----|
| `--[prefix]-color-bg` | `oklch(...)` | Primary background |
| `--[prefix]-color-text` | `oklch(...)` | Primary text |

### Secondary & Accent
_..._

### Surface & Background
_..._

### Neutrals & Text
_..._

### Semantic Colors
_..._

---

## 3. Typography Rules

_Font families, size hierarchy (xs → hero), line heights, letter spacing, OpenType features._

### Font Family
- **Primary**: ...
- **Monospace**: ...

### Hierarchy
| Role | Token | Size | Weight | Line Height |
|------|-------|------|--------|-------------|
| Hero | `--[prefix]-text-hero` | ... | ... | ... |
| Body | `--[prefix]-text-base` | ... | ... | ... |

---

## 4. Component Stylings

_Buttons, cards, inputs, navigation, badges, and any domain-specific components._

---

## 5. Layout Principles

_Spacing system, max-width, grid patterns, whitespace philosophy, border radius scale._

### Border Radius Scale
| Token | Value | Use |
|-------|-------|-----|
| `--[prefix]-radius-sm` | `...` | Buttons, tags |
| `--[prefix]-radius-md` | `...` | Cards, inputs |
| `--[prefix]-radius-pill` | `...` | Pill buttons |

---

## 6. Depth & Elevation

_Shadow levels with CSS values. Aim for 3–5 distinct elevation levels._

| Level | Token | CSS | Use |
|-------|-------|-----|-----|
| 0 | — | none | Background |
| 1 | `--[prefix]-shadow-sm` | `...` | Subtle lift |
| 2 | `--[prefix]-shadow-md` | `...` | Cards |
| 3 | `--[prefix]-shadow-lg` | `...` | Floating panels |

---

## 7. Do's and Don'ts

### Do
_..._

### Don't
_..._

---

## 8. Responsive Behavior

_Breakpoints, touch targets, collapsing strategies._

---

## 9. Agent Prompt Guide

> **Stack note:** This project uses React 19 + SCSS Modules + CSS custom properties.
> All tokens live in `app/styles/tokens.css`. Reference them with `var(--[prefix]-token)`.
> No Tailwind. No shadcn.

### Quick Color Reference
_Add your token → OKLCH mapping here after filling §2._

### Example Component Prompts
_Add 3–5 example prompts tailored to your design system after filling §2–§4._

### Iteration Guide
_Add project-specific refinement checklist after the design system is defined._
