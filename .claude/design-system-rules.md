# Design System Rules — LaCaja AI

> SGI para PYMEs colombianas. Purple-first. Offline-first. Built by BARVAZ.
>
> Full token source: `.kb/design/tokens.md`
> Full design spec: `DESIGN.md`
> App conventions: `.kb/claude-code/instructions-app.md`

---

## Token System

All colors, spacing, and radii **must** use `var(--token)`. Zero raw hex in components.
Zero hardcoded values in Tailwind classes unless they map to a token.

### Primitive tokens (source-of-truth, not for direct use in components)

```css
/* Purple scale */
--primitive-purple-950: #0E0D20;   /* dark bg */
--primitive-purple-900: #1C1A3E;   /* sidebar, dark cards */
--primitive-purple-800: #2E2C58;   /* dark borders */
--primitive-purple-500: #4845A8;   /* brand — identical in both modes */
--primitive-purple-300: #B0AEE0;   /* AI badges, copilot accents */
--primitive-purple-50:  #F4F4FA;   /* light app background */

/* Neutrals (always lavender-tinted, never cool blue-gray) */
--primitive-white:     #FFFFFF;
--primitive-gray-200:  #DDDDF0;    /* light borders */
--primitive-gray-500:  #6B6B90;    /* muted text */
--primitive-gray-800:  #E8E7F8;    /* dark mode text */

/* Status (identical in both modes) */
--primitive-green-700: #15803D;
--primitive-amber-700: #B45309;
--primitive-red-700:   #B91C1C;
```

### Semantic tokens — Light mode (default)

```css
--color-surface:       var(--primitive-purple-50);
--color-card:          var(--primitive-white);
--color-border:        var(--primitive-gray-200);
--color-text:          var(--primitive-purple-900);
--color-muted:         var(--primitive-gray-500);
--color-primary-900:   var(--primitive-purple-900);
--color-primary:       var(--primitive-purple-500);
--color-primary-300:   var(--primitive-purple-300);
--color-success:       var(--primitive-green-700);
--color-warning:       var(--primitive-amber-700);
--color-danger:        var(--primitive-red-700);
```

### Semantic tokens — Dark mode (`:root[data-theme="dark"]` or `.dark`)

```css
--color-surface:       var(--primitive-purple-950);
--color-card:          var(--primitive-purple-900);
--color-border:        var(--primitive-purple-800);
--color-text:          var(--primitive-gray-800);
--color-muted:         var(--primitive-gray-500);
/* brand + status tokens: identical to light mode */
```

### Component tokens

```css
/* Buttons */
--button-primary-bg:       var(--color-primary);
--button-primary-text:     var(--primitive-white);
--button-primary-radius:   var(--radius-md);
--button-secondary-bg:     transparent;
--button-secondary-border: var(--color-border);
--button-secondary-text:   var(--color-primary);

/* Inputs */
--input-bg:                var(--color-card);
--input-border:            var(--color-border);
--input-border-focus:      var(--color-primary);
--input-text:              var(--color-text);
--input-placeholder:       var(--color-muted);
--input-radius:            var(--radius-md);

/* Badges */
--badge-success-bg:        #DCFCE7;
--badge-success-text:      var(--color-success);
--badge-warning-bg:        #FEF3C7;
--badge-warning-text:      var(--color-warning);
--badge-danger-bg:         #FEE2E2;
--badge-danger-text:       var(--color-danger);
--badge-ai-bg:             var(--color-primary-300);
--badge-ai-text:           var(--color-primary-900);

/* Sidebar / Nav */
--nav-bg:                  var(--color-primary-900);  /* #1C1A3E — same in both modes */
--nav-text:                var(--primitive-gray-800);
--nav-item-active-bg:      var(--color-primary);
--nav-item-active-text:    var(--primitive-white);
--nav-item-hover-bg:       var(--primitive-purple-800);
```

---

## Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-primary` | `'IBM Plex Sans', system-ui, sans-serif` | All UI text |
| `--font-mono` | `'IBM Plex Mono', monospace` | Prices, codes, IDs, percentages |
| `--font-size-xs` | `12px` | Badges, nav labels, table headers (uppercase) |
| `--font-size-sm` | `14px` | Metadata, dates, secondary info |
| `--font-size-base` | `16px` | **Minimum for body and labels — non-negotiable** |
| `--font-size-lg` | `18px` | Card titles, topbar page title |
| `--font-size-xl` | `20px` | Section titles |
| `--font-size-2xl` | `24px` | **Minimum for totals and KPI values** |
| `--font-size-3xl` | `30px` | Reserved |
| `--font-size-4xl` | `36px` | Dashboard hero numbers |

**Rules:**
- No Inter, Roboto, DM Sans, or any font other than IBM Plex
- No italic text — use weight changes (400 → 600 → 700) for emphasis
- No weight above 700 (bold)
- COP currency always in IBM Plex Mono: `$1.250.000` (period as thousands separator)

---

## Border Radius

```css
--radius-sm:   6px;     /* small inputs, internal badge radius */
--radius-md:   8px;     /* buttons, inputs */
--radius-lg:   12px;    /* cards, table containers, KPI cards */
--radius-full: 9999px;  /* badges/pills only */
```

No `border-radius > 12px` on rectangular elements.

---

## Spacing (4px grid)

```css
--space-xs:  4px;
--space-sm:  8px;
--space-md:  12px;
--space-lg:  16px;
--space-xl:  20px;
--space-2xl: 24px;
--space-3xl: 32px;
```

---

## Elevation & Depth

Depth is communicated via **border contrast and surface color**, never dramatic shadows.

| Allowed | Forbidden |
|---------|-----------|
| Primary button shadow: `0 2px 8px rgba(72,69,168,0.25)` | Drop shadows on cards or containers |
| Modal backdrop: `blur(4px)` overlay | Gradients on card/table backgrounds |
| Dark KPI ambient glow: `0 0 40px [accent] at 6% opacity` | Illustrations, decorative patterns, textures |

---

## Component Quick Reference

| Component | Key Rules |
|-----------|-----------|
| **Primary button** | 44px height, 8px radius, brand purple bg, shadow allowed |
| **Secondary button** | Transparent bg, 1.5px border, text shifts to purple on hover |
| **Inputs** | 44px min height, 8px radius, focus shifts border to primary |
| **Cards** | 12px radius, 1px border, no shadow — white (light) / `#1C1A3E` (dark) |
| **KPI cards** | 3px top accent line (purple/green/red/amber by semantic) |
| **Table headers** | 11px, weight 600, uppercase, 0.5px letter-spacing |
| **Badges** | Full pill (`9999px`), 12px weight 600, translucent status bg |
| **Sidebar** | 220px, `#1C1A3E` always (never changes between modes) |
| **Topbar** | 56px height, white (light) / `#1C1A3E` (dark), bottom border |
| **Modals** | 520px max-width, 16px radius, 32px padding, backdrop blur |

---

## Icons

- **Library:** Lucide React only (`react-icons/lu`)
- **Sizes:** 20px nav · 16px inline/toolbar · 14px table actions
- **Stroke:** 1.8 nav · 2.0 inline
- **Color:** inherits via `currentColor`
- **No emojis — ever.** Not in nav, badges, buttons, or empty states

---

## UI Stack (prototype → production)

This prototype uses SCSS Modules. The production app targets:

| Layer | Technology |
|-------|-----------|
| Styling | Tailwind CSS v4 + `@lacaja/design-system` tokens |
| Primitives | Radix UI (WAI-ARIA headless) |
| Components | shadcn/ui (copy-paste, lives in repo) |
| Isolation | CSS Layers (per microfrontend) |
| Linter | OXC (oxlint) |
| Formatter | Biome |

When prototyping components here, use SCSS Modules + CSS custom properties from `tokens.css`. The token names must match the production token system above so migration is a token swap, not a redesign.

---

## Non-Negotiable UX Constraints

| Rule | Detail |
|------|--------|
| Min body font | `16px` — users include 50+ year old owners on budget Android |
| Min totals font | `24px` — numbers glanced at 100×/day |
| Min touch target | `44×44px` on all interactive elements |
| WCAG AA | 4.5:1 contrast for all text |
| Sale flow | Max 3 steps |
| Language | Colombian Spanish — "Factura" not "Invoice", "Cobrar" not "Checkout" |
| COP format | `$1.250.000` (period as thousands separator, no decimals) |
| Focus ring | 2px `#4845A8` on all focusable elements |
| Color + text | Status always communicated with color **and** label — never color alone |
| No raw hex | Zero hex values in components — always `var(--token)` |

---

*LaCaja AI by BARVAZ — design-system-rules.md — April 2026*
