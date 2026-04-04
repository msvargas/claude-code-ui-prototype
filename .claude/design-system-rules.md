# Design System Rules

## Color Space

All colors use **OKLCH** (perceptually uniform). Never use hex or rgb in component code — always reference a token.

```css
var(--color-accent)           /* oklch(68% 0.21 250) dark / oklch(52% 0.18 250) light */
```

## Token → Figma Variable Mapping

### Surfaces
| Token | Figma Variable | Dark | Light |
|-------|---------------|------|-------|
| `--color-desktop-bg` | `surface/desktop` | Gradient (#3B1068…) | Gradient (soft purples) |
| `--color-window-bg` | `surface/window` | oklch(20% 0.02 270) | oklch(99% 0.003 250) |
| `--color-window-chrome` | `surface/chrome` | oklch(15% 0.01 270) | oklch(95% 0.005 250) |
| `--color-sidebar-bg` | `surface/sidebar` | oklch(14% 0.01 270) | oklch(98% 0.004 250) |
| `--color-surface-root` | `surface/root` | oklch(10% 0.01 270) | oklch(97% 0.005 250) |
| `--color-surface-card` | `surface/card` | oklch(16% 0.02 270) | oklch(99% 0.003 250) |
| `--color-surface-inset` | `surface/inset` | oklch(18% 0.02 270) | oklch(96% 0.006 250) |

### Text
| Token | Figma Variable | Dark | Light |
|-------|---------------|------|-------|
| `--color-text-primary` | `text/primary` | oklch(95% 0 0) | oklch(15% 0.01 250) |
| `--color-text-secondary` | `text/secondary` | oklch(70% 0 0) | oklch(40% 0.01 250) |
| `--color-text-muted` | `text/muted` | oklch(50% 0 0) | oklch(55% 0.008 250) |

### Semantic
| Token | Figma Variable | Usage |
|-------|---------------|-------|
| `--color-success` | `semantic/success` | Completed states, positive feedback |
| `--color-warning` | `semantic/warning` | Medium priority, caution |
| `--color-error` | `semantic/error` | High priority, destructive actions |
| `--color-info` | `semantic/info` | Low priority, informational |

### Borders
| Token | Figma Variable | Opacity |
|-------|---------------|---------|
| `--color-border-subtle` | `border/subtle` | 6% |
| `--color-border-default` | `border/default` | 10% |
| `--color-border-hover` | `border/hover` | 12% |
| `--color-border-strong` | `border/strong` | 20% |

## Component → Figma Component Mapping

| Code Component | Figma Component | Notes |
|----------------|----------------|-------|
| `MacMenuBar` | `Menu Bar / macOS` | Fixed top, 32px height |
| `MacWindow` | `Window / macOS` | Resizable chrome, traffic lights |
| `SwatchBar` | `Swatch Bar` | 9 palettes, fixed bottom |
| `Sidebar` | `Sidebar / Navigation` | Off-canvas on mobile |
| Task Card | `Card / Task` | Checkbox, priority badge, tags |

## Icon Set

**Lucide** via `react-icons/lu`. Apple icon via `react-icons/fa` (FaApple).

Do not use emoji in UI. All icons must come from the Lucide set for consistency.

## Spacing

4px base grid. Use tokens `--space-xs` (4) through `--space-2xl` (48).

## Typography

System font stack: `-apple-system, BlinkMacSystemFont, "SF Pro Text"`. Scale from `--text-xs` (11px) to `--text-hero` (fluid clamp).

## Motion

- Feedback: `--duration-fast` (120ms) with `--ease-out-expo`
- State changes: `--duration-normal` (250ms) with `--ease-out-expo`
- Exits: `--duration-exit` (90ms) with `--ease-in-expo`
- Always respect `prefers-reduced-motion: reduce`
