# Platform Design Guidelines

A reference guide for web interface design adapted from platform-level design systems (Apple HIG, Material Design, and web-native conventions). Focuses on hierarchy, harmony, consistency, layout, accessibility, navigation, and color.

---

## Design Principles

### Hierarchy

Visual hierarchy communicates importance. Users should immediately understand what is primary, secondary, and tertiary on any given screen.

#### Typography Scale for Importance

Use a clear typographic scale to establish content hierarchy:

| Level | Role | Suggested Size | Weight |
|-------|------|----------------|--------|
| Display | Page titles, hero text | 32-48px | Bold (700) |
| Heading 1 | Section titles | 24-32px | Semibold (600) |
| Heading 2 | Subsection titles | 20-24px | Semibold (600) |
| Heading 3 | Card titles, group labels | 16-20px | Medium (500) |
| Body | Primary content | 16px | Regular (400) |
| Caption | Secondary text, metadata | 12-14px | Regular (400) |

#### Application Tips

- **One focal point per screen**: Every screen needs a single dominant element that draws the eye first -- a headline, a primary action button, or a key data point.
- **Size contrast**: Create hierarchy through size differences of at least 1.5x between levels. Subtle differences (18px vs. 20px) do not communicate hierarchy.
- **Weight and color**: Use font weight (bold vs. regular) and color (high-contrast vs. muted) as secondary hierarchy signals alongside size.
- **Whitespace as hierarchy**: More whitespace around an element elevates its perceived importance.

### Harmony

All elements on a screen should feel like they belong to the same design language. A harmonious interface builds trust and reduces cognitive load.

#### Application Tips

- **Consistent design tokens**: Define and use a shared set of colors, spacing values, radii, shadows, and type styles. Do not introduce one-off values.
- **Repeating patterns**: If cards use 12px border-radius, modals and dropdowns should use the same (or a deliberate multiple like 16px).
- **Tonal consistency**: All illustrations, icons, and imagery should share a tonal quality. Do not mix flat icons with detailed illustrations.
- **Motion consistency**: Transitions and animations should use the same easing curve and follow consistent duration rules across the product.

### Consistency

Follow platform and web conventions so that users can transfer knowledge from other experiences.

#### Application Tips

- **Standard web patterns**: Logo top-left (links to home), navigation in the header, search in the header, user menu top-right, content in the center, footer at the bottom.
- **Standard form patterns**: Labels above inputs, placeholders as examples (not labels), required field indicators, submit button bottom-right.
- **Standard interactive patterns**: Links look like links (underlined or colored), buttons look like buttons (filled or outlined), hover states on all interactive elements.
- **Platform conventions**: Respect browser behavior -- do not override native scrolling, do not disable right-click, do not break the back button.
- **Keyboard expectations**: Ctrl+C/V/X for clipboard, Escape to close modals, Tab to move between fields, Enter to submit.

---

## Layout

### Standard Spacing

Use a consistent spacing scale based on a 4px or 8px grid:

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 4px | Inline spacing, icon gaps |
| `--space-sm` | 8px | Tight component padding |
| `--space-md` | 16px | Standard padding, form gaps |
| `--space-lg` | 24px | Section padding |
| `--space-xl` | 32px | Section spacing |
| `--space-2xl` | 48px | Major section spacing |
| `--space-3xl` | 64px | Page section spacing |

### Content Areas

- **Maximum content width**: 1200-1440px for main content. Use `max-width` with auto margins for centering.
- **Reading width**: Limit text-heavy content to 65-75 characters per line (approximately 600-720px) for optimal readability.
- **Page margins**: Minimum 16px on mobile, scaling to 24-32px on tablet, and 48-64px on desktop.
- **Grid system**: Use CSS Grid with 12 columns for flexible layouts. Define consistent gutters (16px mobile, 24px desktop).

### Web Implementation

```css
:root {
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;

  --content-max-width: 1200px;
  --reading-max-width: 720px;
}

.page-container {
  max-width: var(--content-max-width);
  margin-inline: auto;
  padding-inline: var(--space-md);
}

@media (min-width: 768px) {
  .page-container {
    padding-inline: var(--space-lg);
  }
}

@media (min-width: 1024px) {
  .page-container {
    padding-inline: var(--space-2xl);
  }
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-md);
}

@media (min-width: 768px) {
  .content-grid {
    gap: var(--space-lg);
  }
}
```

---

## Click and Touch Targets

### Minimum Target Sizes

| Context | Minimum Size | Recommended Size |
|---------|-------------|-----------------|
| Touch devices | 44 x 44 CSS px | 48 x 48 CSS px |
| Desktop (mouse) | 32 x 32 CSS px | 44 x 44 CSS px |
| Minimum spacing between targets | 8 CSS px | 12 CSS px |

### Application Tips

- **Padding over content size**: A text link may be small, but its clickable area (via padding) should meet minimum size requirements.
- **Icon buttons**: Even if the icon is 24px, the button's interactive area should be at least 44x44px.
- **Adjacent targets**: Ensure enough spacing between clickable items to prevent accidental taps, especially on mobile.
- **Invisible hit areas**: Use transparent padding or `::after` pseudo-elements to extend hit areas without affecting visual layout.

### Web Implementation

```css
/* Minimum touch target with padding */
.touch-target {
  min-height: 44px;
  min-width: 44px;
  padding: 10px 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Extend hit area for small icons */
.icon-button {
  position: relative;
  padding: 10px;
}

/* Extend hit area with pseudo-element */
.small-link {
  position: relative;
}

.small-link::after {
  content: '';
  position: absolute;
  inset: -8px;
}
```

---

## Button Hierarchy

Establish a clear visual hierarchy for buttons so users can immediately identify the primary action.

### Button Types

| Type | Visual Style | Usage | Priority |
|------|-------------|-------|----------|
| **Filled** (Primary) | Solid background, contrasting text | Main action per screen (Submit, Save, Continue) | Highest |
| **Tinted** (Secondary) | Light background tint, colored text | Important but non-primary actions (Add Item, Export) | Medium-High |
| **Outlined** (Neutral) | Border only, no fill | Alternative actions, cancellation (Cancel, Back) | Medium |
| **Plain** (Minimal) | Text only, no background or border | Tertiary actions, navigation links (Learn more, View all) | Lowest |

### Application Tips

- **One primary per region**: Each content region should have at most one filled primary button. Multiple primary buttons create hierarchy confusion.
- **Destructive actions**: Use red or a warning color for destructive buttons (Delete, Remove). Never style a destructive action as the primary filled button unless it is the explicit purpose of the page (e.g., account deletion page).
- **Button grouping**: When showing multiple buttons together, place the primary action to the right (in LTR layouts) and the secondary/cancel action to the left.
- **Disabled state**: Disabled buttons should have reduced opacity (0.4-0.5) and show a `not-allowed` cursor. Provide a tooltip explaining why the button is disabled.

### Web Implementation

```css
/* Button hierarchy */
.btn {
  min-height: 44px;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 150ms ease, opacity 150ms ease;
}

.btn-primary {
  background-color: var(--color-accent);
  color: var(--color-on-accent);
  border: none;
}

.btn-secondary {
  background-color: var(--color-accent-tint);
  color: var(--color-accent);
  border: none;
}

.btn-outlined {
  background-color: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.btn-plain {
  background-color: transparent;
  color: var(--color-accent);
  border: none;
  padding: 10px 8px;
}

.btn-destructive {
  background-color: var(--color-error);
  color: var(--color-on-error);
  border: none;
}

.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
```

---

## Accessibility

### ARIA Labels and Roles

Every interactive element must be identifiable to assistive technology.

- **Buttons**: Use `<button>` for actions. If using a different element, add `role="button"` and handle keyboard events.
- **Links**: Use `<a href>` for navigation. Links that look like buttons should still be `<a>` if they navigate.
- **Icon buttons**: Add `aria-label` to describe the action. An icon button with a trash can icon needs `aria-label="Delete item"`.
- **Images**: Meaningful images need descriptive `alt` text. Decorative images use `alt=""` or `aria-hidden="true"`.
- **Landmarks**: Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) for page structure.

### Focus Order

- **Logical tab order**: Focus should follow the visual reading order (top-to-bottom, left-to-right in LTR). Do not use positive `tabindex` values.
- **Focus management in modals**: When a modal opens, move focus to the first interactive element inside. When it closes, return focus to the trigger.
- **Focus trapping**: Modals and dialogs should trap focus -- Tab and Shift+Tab cycle within the modal, not behind it.
- **Visible focus indicator**: All focusable elements must have a visible focus ring. Never set `outline: none` without providing an alternative.

### Dynamic Content and Live Regions

- **`aria-live="polite"`**: For status messages, toast notifications, and updates that should be announced after the user finishes their current action.
- **`aria-live="assertive"`**: For urgent messages like errors that need immediate attention.
- **Loading states**: Use `aria-busy="true"` on containers that are loading, and announce completion.

### Respecting User Preferences

- **`prefers-reduced-motion`**: Disable or reduce animations for users who have enabled reduced motion in their OS settings.
- **`prefers-color-scheme`**: Respect the user's light/dark mode preference if both themes are supported.
- **Font scaling**: Use relative units (`rem`, `em`) for typography so the interface scales with the user's browser font size setting. Never use `px` for body text.

### Color-Blind Considerations

- **Never use color as the sole indicator**: Pair color with icons, text labels, or patterns. A red/green status indicator should also use labels ("Error" / "Success") or icons.
- **Test with simulation tools**: Use browser developer tools or extensions to simulate protanopia, deuteranopia, and tritanopia.
- **Sufficient contrast**: Text and interactive elements must meet WCAG AA contrast ratios (see Colors section).

### Web Implementation

```tsx
// Good: Accessible icon button
function IconButton({ icon, label, onClick }: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="icon-button"
    >
      {icon}
    </button>
  );
}

// Good: Focus trap in modal
function Modal({ isOpen, onClose, title, children }: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      const focusableElements = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements?.[0] as HTMLElement;
      firstElement?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        ref={modalRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="modal-title">{title}</h2>
        {children}
        <button onClick={onClose} aria-label="Close dialog">
          Close
        </button>
      </div>
    </div>
  );
}
```

```css
/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Visible focus indicator */
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
```

---

## Navigation

### Avoid Modal Overuse

Modals interrupt the user's flow and should be used sparingly.

#### When to Use Modals

- Confirmation of destructive actions (delete, discard unsaved changes).
- Quick, focused tasks that do not require navigation (rename, short forms).
- System-critical alerts that require immediate acknowledgment.

#### When NOT to Use Modals

- Complex forms with many fields -- use a dedicated page instead.
- Content that users may want to reference alongside other content -- use a side panel or inline expansion.
- Information that is not urgent -- use inline messages, banners, or toast notifications.
- Navigation or selection from a large set of options -- use a page or expandable section.

### Navigation Patterns

- **Persistent navigation**: The primary navigation should be visible on all pages (header nav, sidebar).
- **Breadcrumbs**: Show the user's location in hierarchical structures (Home > Category > Subcategory > Current Page).
- **Back navigation**: Ensure the browser's back button works correctly. Use `history.pushState` or framework routing that preserves browser history.
- **Deep linking**: Every meaningful state should have a URL. Users should be able to bookmark and share any view, including filtered and sorted states.

### Gestures and Keyboard Navigation

- **Escape to close**: Modals, dropdowns, and popovers should close on Escape.
- **Arrow keys in menus**: Vertical menus use Up/Down arrows. Horizontal menus use Left/Right.
- **Enter to activate**: Focused buttons and links activate on Enter. Checkboxes toggle on Space.
- **Skip navigation**: Provide a "Skip to content" link as the first focusable element.

---

## Colors

### Semantic Colors

Define colors by their semantic meaning, not their visual value:

| Token | Purpose | Example |
|-------|---------|---------|
| `--color-text-primary` | Main body text | Dark on light, light on dark |
| `--color-text-secondary` | Supporting text, captions | Lower contrast |
| `--color-text-disabled` | Disabled labels | Minimum 3:1 contrast |
| `--color-surface` | Page background | White, near-white |
| `--color-surface-secondary` | Card backgrounds, sections | Slightly offset from surface |
| `--color-border` | Dividers, input borders | Subtle separator |
| `--color-accent` | Primary brand color, links, primary buttons | Must meet contrast on surface |
| `--color-success` | Positive states, confirmations | Green family |
| `--color-warning` | Cautionary states | Amber/yellow family |
| `--color-error` | Error states, destructive actions | Red family |
| `--color-info` | Informational states | Blue family |

### WCAG AA Contrast Requirements

| Element | Minimum Contrast Ratio |
|---------|----------------------|
| Normal text (< 18px or < 14px bold) | 4.5:1 |
| Large text (>= 18px or >= 14px bold) | 3:1 |
| UI components and graphical objects | 3:1 |
| Focus indicators | 3:1 against adjacent colors |

### Application Tips

- **Test every color combination**: Use contrast checker tools to verify all text-on-background combinations.
- **Do not rely on color alone**: Pair color with text, icons, or patterns for status indication. A red border alone is not sufficient for an error state -- add an icon and text.
- **Dark and light themes**: If supporting both themes, define all colors as semantic tokens. Never hardcode hex values in components.
- **State colors**: Every interactive element needs distinct colors for default, hover, active, focus, and disabled states.

### Web Implementation

```css
/* Semantic color tokens */
:root {
  --color-text-primary: oklch(18% 0 0);
  --color-text-secondary: oklch(40% 0 0);
  --color-text-disabled: oklch(60% 0 0);

  --color-surface: oklch(99% 0 0);
  --color-surface-secondary: oklch(96% 0 0);

  --color-border: oklch(85% 0 0);

  --color-accent: oklch(55% 0.2 250);
  --color-accent-hover: oklch(48% 0.2 250);
  --color-accent-tint: oklch(92% 0.05 250);

  --color-success: oklch(55% 0.18 145);
  --color-warning: oklch(70% 0.15 80);
  --color-error: oklch(55% 0.22 25);
  --color-info: oklch(55% 0.15 240);

  --color-on-accent: oklch(99% 0 0);
  --color-on-error: oklch(99% 0 0);
}

/* Dark theme override */
@media (prefers-color-scheme: dark) {
  :root {
    --color-text-primary: oklch(92% 0 0);
    --color-text-secondary: oklch(70% 0 0);
    --color-text-disabled: oklch(50% 0 0);

    --color-surface: oklch(15% 0 0);
    --color-surface-secondary: oklch(20% 0 0);

    --color-border: oklch(30% 0 0);
  }
}
```

---

## Web Design Checklist

Use this checklist to review any web interface against platform design guidelines:

### Hierarchy and Harmony
- [ ] There is one clear focal point per screen.
- [ ] Typography uses at least 3 distinct levels of hierarchy (heading, subheading, body).
- [ ] Spacing, radii, and shadows are consistent across all components.
- [ ] Icons and illustrations share a consistent style.

### Layout
- [ ] Content area has a maximum width and is centered on wide viewports.
- [ ] Text content respects a readable line length (65-75 characters).
- [ ] Page margins scale appropriately across breakpoints (16px mobile, 24-48px desktop).
- [ ] Grid gutters are consistent.

### Interactive Elements
- [ ] All click/touch targets are at least 44x44 CSS pixels.
- [ ] Spacing between adjacent interactive elements prevents accidental activation.
- [ ] Button hierarchy is clear: one primary action per section, subordinate actions are visually lighter.
- [ ] Destructive actions are visually distinct and require confirmation.

### Accessibility
- [ ] All interactive elements have accessible names (`aria-label`, visible text, or `alt`).
- [ ] Focus order matches visual reading order.
- [ ] Focus indicators are visible on all interactive elements.
- [ ] Modals trap focus and return it to the trigger on close.
- [ ] Animations respect `prefers-reduced-motion`.
- [ ] Typography uses `rem` units and scales with browser settings.

### Color and Contrast
- [ ] Normal text meets 4.5:1 contrast ratio.
- [ ] Large text and UI components meet 3:1 contrast ratio.
- [ ] Color is never the sole indicator of meaning.
- [ ] All colors are defined as semantic tokens, not hardcoded values.
- [ ] Both light and dark themes (if applicable) meet contrast requirements.

### Navigation
- [ ] Primary navigation is persistent and accessible from all pages.
- [ ] Browser back button works correctly.
- [ ] All meaningful states are deep-linkable via URL.
- [ ] Modals are used sparingly and only for focused, interruptive tasks.
- [ ] Escape key closes overlays, dropdowns, and modals.
