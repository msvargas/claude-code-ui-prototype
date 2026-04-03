---
paths:
  - "app/**/*.{tsx,ts,scss,css}"
  - "**/*.module.scss"
---

# Motion Rules

## Duration System

| Category | Duration | Use For |
|----------|----------|---------|
| Feedback | 100-150ms | Hover, focus, toggle, color change |
| State change | 200-300ms | Expand/collapse, tab switch, modal open |
| Layout | 300-500ms | Page transition, content shift, resize |
| Entrance | 400-800ms | First load, staggered reveals |

**Exit animations: 75% of entrance duration.** Things should leave faster than they arrive.

## Easing

Never use generic `ease` or `linear`. Use intentional curves:

| Easing | When | CSS |
|--------|------|-----|
| **ease-out** (decelerate) | Elements entering, appearing | `cubic-bezier(0.16, 1, 0.3, 1)` |
| **ease-in** (accelerate) | Elements leaving, disappearing | `cubic-bezier(0.55, 0, 1, 0.45)` |
| **ease-in-out** | Toggles, position changes | `cubic-bezier(0.45, 0, 0.55, 1)` |
| **spring** | Playful, physical interactions | Use CSS spring() or JS library |

Define as tokens:

```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-expo: cubic-bezier(0.55, 0, 1, 0.45);
--ease-in-out: cubic-bezier(0.45, 0, 0.55, 1);
```

## Compositor-Only Properties

Only animate properties that don't trigger layout or paint:

**Safe to animate:**
- `transform` (translate, scale, rotate)
- `opacity`
- `clip-path`
- `filter` (sparingly)

**Never animate:**
- `width`, `height` → use `transform: scale()` or `grid-template-rows: 0fr → 1fr`
- `top`, `left` → use `transform: translate()`
- `margin`, `padding`, `border` → triggers layout recalc
- `font-size` → use `transform: scale()`

## Stagger Animations

When revealing multiple items, stagger with increasing delay:

- Base delay: 50-80ms per item
- Cap total stagger at **500ms** (don't make users wait)
- Start from the item closest to the user's attention point

## Reduced Motion (MANDATORY)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Or per-component:

```css
--duration-fast: 120ms;
@media (prefers-reduced-motion: reduce) { --duration-fast: 0ms; }
```

This is not optional. 1 in 3 mobile users have reduced motion enabled.

## Perceived Performance

- Show content progressively (staggered skeleton → real content)
- Optimistic UI: update immediately, reconcile later
- Don't animate loading states longer than the actual load time
- Use `will-change` narrowly and remove when animation completes

## Avoid

- `transition: all` — specify exact properties
- Duration > 800ms for any single animation
- Animations that block interaction (user must wait)
- Bouncing, wobbling, or attention-seeking loops on static content
- Motion that doesn't serve a purpose (decoration without meaning)
