---
paths:
  - "app/**/*.{tsx,ts,scss,css}"
  - "**/*.module.scss"
---

# Interaction States Rules

## The 8 States

Every interactive element must account for all applicable states:

| State | Visual Treatment | Required For |
|-------|-----------------|--------------|
| **Default** | Base appearance | All elements |
| **Hover** | Subtle bg/color shift, cursor change | Clickable elements (desktop) |
| **Focus** | Visible focus ring | All interactive elements |
| **Active/Pressed** | Slight scale-down or color darken | Buttons, links, cards |
| **Disabled** | Reduced opacity (0.4-0.5), no pointer | Elements that can be disabled |
| **Loading** | Skeleton, spinner, or pulsing | Async actions |
| **Error** | Red border/text + error message | Form inputs, submissions |
| **Success** | Green indicator + confirmation | Completed actions |

Not every element needs all 8 — but every state that CAN occur MUST be designed.

## Focus Rings

```css
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
```

- Use `:focus-visible` not `:focus` — only show for keyboard navigation
- Minimum 3:1 contrast against adjacent colors
- Never `outline: none` without a replacement
- Focus rings go OUTSIDE the element (positive offset), never inside

## Form Design

- Labels **above** inputs (not inline, not floating)
- Validate on blur, not on every keystroke
- Error messages below the input, connected via `aria-describedby`
- Success state: brief green indicator, auto-dismiss after 2s
- Required fields: mark optional ones instead ("Optional") — most fields are required
- Autocomplete attributes on every form input

## Touch/Click Targets

- Minimum **44×44px** interactive area
- Visual element can be smaller — use padding or `::after` pseudo-element to extend hit area
- Minimum **8px** gap between adjacent targets
- Primary actions: full-width on mobile, prominent size on desktop

## Loading States

Priority order:
1. **Optimistic update** — show result immediately, reconcile on response (low-stakes actions)
2. **Skeleton screen** — show content shape placeholder (content loading)
3. **Inline spinner** — small spinner inside the element (button submissions)
4. **Progress bar** — for operations with known duration
5. **Full-page spinner** — last resort only

Disable the trigger element during loading to prevent double-submission.

## Destructive Actions

- Prefer **undo** over confirmation dialogs (less disruptive)
- If confirmation is needed: name the action explicitly ("Delete 3 items" not "Are you sure?")
- Red color + destructive verb in the confirm button
- Never make the destructive option the default/focused button

## Empty States

Every list, table, and content area needs an empty state:
- Acknowledge the emptiness ("No tasks yet")
- Explain the value ("Tasks help you track progress")
- Provide a clear action ("Create your first task")

## Cursor

- `cursor: pointer` on all clickable elements
- `cursor: not-allowed` on disabled elements
- `cursor: grab` / `cursor: grabbing` for draggable elements
- `cursor: ew-resize` / `cursor: ns-resize` for resize handles
