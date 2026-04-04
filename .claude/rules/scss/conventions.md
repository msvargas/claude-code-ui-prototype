---
description: SCSS conventions for CSS Modules architecture with CSS custom property token system
paths:
  - "**/*.scss"
  - "**/*.module.scss"
---

# SCSS Conventions

This project uses **SCSS Modules** (`.module.scss`) with a CSS custom property token system (`tokens.css`). These rules ensure consistent, maintainable, and performant styles.

---

## Nesting

- **Max 3 levels deep.** If you need a 4th level, the selector structure is wrong — flatten it.
- Use `&` only for pseudo-classes, pseudo-elements, and state modifiers:

```scss
// Correct
.card {
  &:hover { ... }
  &:focus-visible { ... }
  &--active { ... }   // BEM modifier
  &__title { ... }    // BEM element

  // Wrong — nested .other-class creates tight coupling
  .other-class { ... }
}
```

---

## `@use` over `@import`

- **Always use `@use`** — `@import` is deprecated in Dart Sass and will be removed.
- Use namespaced access to avoid conflicts:

```scss
// Correct
@use '../styles/mixins' as m;
.container { @include m.respond-to('md') { ... } }

// Wrong
@import '../styles/mixins';
```

---

## SCSS Variables vs CSS Custom Properties

| Use | For |
|-----|-----|
| CSS custom properties (`var(--token)`) | ALL runtime values: colors, spacing, typography, shadows, timing |
| SCSS variables (`$var`) | Compile-time only: breakpoint maps, unitless math constants, maps |

**`tokens.css` is the single source of truth.** Never duplicate a value from tokens.css as a SCSS variable.

```scss
// Correct
.button {
  background: var(--color-accent);
  padding: var(--space-2) var(--space-4);
  transition: opacity var(--duration-normal) var(--ease-out-expo);
}

// Wrong — hardcodes what's already in tokens.css
$accent: oklch(68% 0.21 250);
.button { background: $accent; }
```

---

## Colors

- **Never hardcode colors** in SCSS files — no hex, no `rgb()`, no `oklch()` literals.
- Always reference a token: `var(--color-surface)`, `var(--color-accent)`, etc.
- If a color isn't in tokens.css, add it there first, then reference it.

---

## Mixins & Functions

- **Names:** kebab-case (`respond-to`, `visually-hidden`, `focus-ring`)
- **Location:** If a mixin is used in 3+ files, extract to `app/styles/_mixins.scss`. Otherwise keep inline.
- **Responsive breakpoints:** Always via a mixin — never hardcode `@media` pixel values directly:

```scss
// Correct
@use '../styles/mixins' as m;
.sidebar {
  @include m.respond-to('md') { width: 240px; }
}

// Wrong
.sidebar {
  @media (min-width: 768px) { width: 240px; }
}
```

---

## CSS Modules Class Naming

This project uses **camelCase** class names directly in SCSS — CSS Modules passes them through as-is:

- **SCSS file:** camelCase (`.menuBar`, `.taskCardTitle`, `.isActive`)
- **TSX reference:** camelCase directly: `styles.menuBar`, `styles.taskCardTitle`
- **No BEM** — CSS Modules provides scope; no need for double-underscore or double-dash naming
- **No `:global`** unless wrapping a third-party library with unscoped classes
- **Stylelint config:** `selector-class-pattern: "^[a-z][a-zA-Z0-9]+$"` enforces this

---

## Selector Restrictions

- **No ID selectors** (`#id`) — IDs have too-high specificity and break composability
- **No `!important`** — a specificity problem is a structure problem; fix the structure
- **No bare element selectors** outside of `app/styles/typography.css` resets
- **No over-qualified selectors** (`div.card`, `ul.nav li a`) — class alone is sufficient
- **Max compound selectors:** 4 segments

---

## File Structure

- Every component gets its own `.module.scss` **co-located** next to the component file
- No distant `_partial` imports across feature boundaries
- Global shared styles live only in `app/styles/` (tokens, typography, mixins)

```
app/
├── components/
│   └── mac-window/
│       ├── MacWindow.tsx
│       └── mac-window.module.scss   ← co-located
└── styles/
    ├── tokens.css                   ← design tokens (CSS custom properties)
    ├── typography.css               ← base typography reset
    └── _mixins.scss                 ← shared mixins (only if used in 3+ places)
```

---

## Animation

- Animate only compositor-friendly properties: `transform`, `opacity`, `clip-path`, `filter`
- Duration and easing must come from tokens: `var(--duration-normal)`, `var(--ease-out-expo)`
- Always include `prefers-reduced-motion` override for meaningful motion:

```scss
.element {
  transition: transform var(--duration-normal) var(--ease-out-expo);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
```
