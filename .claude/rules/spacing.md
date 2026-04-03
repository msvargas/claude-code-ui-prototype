---
paths:
  - "app/**/*.{tsx,ts,scss,css}"
  - "**/*.module.scss"
  - "app/styles/**"
---

# Spacing Rules

## Base Grid

Use a **4px base unit**. All spacing values should be multiples of 4:

```css
--space-xs:  4px;   /* tight: icon padding, inline gaps */
--space-sm:  8px;   /* compact: between related items */
--space-md:  16px;  /* standard: component padding, form gaps */
--space-lg:  24px;  /* comfortable: between sections */
--space-xl:  32px;  /* spacious: major section breaks */
--space-2xl: 48px;  /* generous: page sections */
```

8px grid is too coarse for UI work — 4px gives the control needed for polished interfaces.

## Gap Over Margins

Use `gap` for sibling spacing. Margins are for one-off adjustments:

```css
/* Prefer */
.card-list { display: flex; flex-direction: column; gap: var(--space-md); }

/* Avoid */
.card + .card { margin-top: var(--space-md); }
```

`gap` is cleaner: no margin collapse, no `:first-child` / `:last-child` overrides.

## Hierarchy Through Spacing

Spacing creates visual grouping more effectively than borders or backgrounds:

- **Related items**: tight spacing (4-8px)
- **Grouped sections**: medium spacing (16-24px)
- **Distinct sections**: generous spacing (32-48px+)

The ratio matters more than the absolute values. Related items should be **at least 2x closer** than unrelated items.

## Padding Consistency

Components of the same type should share padding values:

| Component | Padding Pattern |
|-----------|----------------|
| Buttons | `8px 16px` (sm), `12px 24px` (md), `16px 32px` (lg) |
| Cards | `16px` uniform or `24px` for spacious |
| Inputs | Match button height for alignment |
| Modals | `24px` or `32px` |

## Optical Adjustments

Mathematically equal spacing doesn't always look equal:

- Text next to icons: add 1-2px extra to the text side
- Rounded containers: increase internal padding slightly (content touches curves)
- Center-aligned text in buttons: may need `padding-bottom: 1px` less than top
- Icons in circles: offset down-right by ~1px for optical center

## The Squint Test

Squint at your layout. If you can't distinguish 3 clear levels of visual grouping, the spacing hierarchy is too flat.

## Container Queries

Use container queries for component-level responsiveness instead of media queries when the component's size depends on its container, not the viewport:

```css
.card-container { container-type: inline-size; }
@container (min-width: 400px) { .card { flex-direction: row; } }
```

## Avoid

- Uniform padding everywhere (creates flat, unintentional layouts)
- Mixing spacing values that aren't on the 4px grid
- Using margins for layout (use gap or padding)
- Hard-coded pixel values in components (use tokens)
