---
paths:
  - "app/**/*.{tsx,ts,scss,css}"
  - "**/*.module.scss"
---

# Accessibility Rules

## WCAG 2.2 AA Requirements

These are not optional. They're the minimum standard.

### Contrast Ratios

| Element | Minimum Ratio |
|---------|---------------|
| Normal text (< 18px, or < 14px bold) | **4.5:1** |
| Large text (≥ 18px, or ≥ 14px bold) | **3:1** |
| UI components (borders, icons, controls) | **3:1** |
| Focus indicators | **3:1** against adjacent colors |

Test with browser DevTools or `contrast-ratio` in OKLCH.

### Keyboard Navigation

- **All** interactive elements reachable via Tab
- Logical tab order: matches visual reading order (top→bottom, left→right)
- `Escape` closes modals, dropdowns, popovers
- `Enter` / `Space` activates buttons and links
- Arrow keys navigate within composite widgets (tabs, menus, radio groups)
- Skip link as first focusable element for pages with long navigation

### Focus Management

- Focus visible on every interactive element (`:focus-visible`)
- When opening a modal: move focus to the modal (first focusable element or heading)
- When closing a modal: return focus to the trigger element
- Focus trap inside modals — Tab should not escape to background content
- Never use `tabindex` > 0 — only `0` (natural order) or `-1` (programmatic only)

## Semantic HTML

Use native elements before reaching for ARIA:

```html
<!-- Prefer native -->
<button>Save</button>
<nav aria-label="Main">...</nav>
<dialog>...</dialog>

<!-- Not this -->
<div role="button" tabindex="0" onclick="...">Save</div>
<div class="nav">...</div>
<div class="modal" role="dialog">...</div>
```

The first rule of ARIA: don't use ARIA if a native HTML element does the job.

## ARIA Essentials

- `aria-label` on icon-only buttons and links
- `aria-labelledby` to connect headings to sections
- `aria-describedby` to connect help/error text to inputs
- `aria-live="polite"` for dynamic content updates (toasts, counters)
- `aria-live="assertive"` for errors and critical alerts
- `aria-expanded` on toggles that show/hide content
- `role="alert"` for error messages that appear dynamically

## Color Independence

Never convey information through color alone:

```
Bad:  Red circle = error, Green circle = success
Good: Red circle + ✕ icon + "Failed" text = error
Good: Green circle + ✓ icon + "Complete" text = success
```

Status indicators need: color + icon + text (any 2 of 3 minimum).

## Images and Media

- `alt` text on informational images — describe what it shows, not what it is
- `alt=""` (empty) on decorative images + `aria-hidden="true"`
- `loading="lazy"` on below-fold images
- `width` and `height` attributes to prevent layout shift
- Video: captions required, audio description recommended

## Forms

- Every input has a visible `<label>` (not placeholder-only)
- Labels above inputs, not floating or inline
- Required fields: indicate visually AND via `aria-required="true"`
- Error messages: connected via `aria-describedby`, use `role="alert"`
- Autocomplete attributes on all identity/address/payment fields
- Group related fields with `<fieldset>` + `<legend>`

## Touch/Pointer

- Minimum touch target: **44×44px** (visual element can be smaller, hit area must be 44px)
- Minimum gap between targets: **8px**
- All hover-dependent features must work via tap/click too
- No functionality gated behind drag, pinch, or multi-touch without alternative

## Reduced Motion

Respect `prefers-reduced-motion: reduce` — this is mandatory, not a nice-to-have:
- Remove or minimize all animations
- Keep opacity transitions (they don't cause motion sickness)
- Provide static alternatives for animated content

## Zoom

- Never disable zoom (`user-scalable=no`, `maximum-scale=1`)
- Use `rem`/`em` for font sizes so they scale with browser settings
- Layout must remain usable at 200% zoom

## Quick Checklist

Before any component is done:
- [ ] Keyboard-only navigation works
- [ ] Focus ring visible on all interactive elements
- [ ] Color contrast meets 4.5:1 (text) / 3:1 (UI)
- [ ] No color-only information
- [ ] `aria-label` on icon-only buttons
- [ ] Error messages connected to inputs
- [ ] Works at 200% zoom
- [ ] `prefers-reduced-motion` respected
