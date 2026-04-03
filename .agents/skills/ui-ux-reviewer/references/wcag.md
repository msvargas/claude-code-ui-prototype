# WCAG Accessibility Guidelines

A practical reference for implementing Web Content Accessibility Guidelines (WCAG) 2.2 in web applications. Organized by the four POUR principles: Perceivable, Operable, Understandable, and Robust.

---

## WCAG Conformance Levels

| Level | Description | Target |
|-------|-------------|--------|
| **A** | Minimum accessibility. Removes the most severe barriers. | Mandatory baseline |
| **AA** | Standard accessibility. Removes significant barriers for most users. | **Recommended target** for all web products |
| **AAA** | Enhanced accessibility. Addresses the widest range of users. | Aspirational; apply selectively |

Most legal and organizational requirements target **WCAG 2.2 Level AA**. This document focuses on Level AA criteria with notes on Level AAA where beneficial.

---

## Principle 1: Perceivable

Information and user interface components must be presentable to users in ways they can perceive.

### 1.1 Text Alternatives (Level A)

All non-text content must have a text alternative that serves the same purpose.

#### Icon Buttons

Every icon-only button must have an accessible name via `aria-label`:

```tsx
// Good: Icon button with aria-label
function DeleteButton({ onDelete }: { onDelete: () => void }) {
  return (
    <button onClick={onDelete} aria-label="Delete item">
      <TrashIcon aria-hidden="true" />
    </button>
  );
}

// Bad: No accessible name
function DeleteButton({ onDelete }: { onDelete: () => void }) {
  return (
    <button onClick={onDelete}>
      <TrashIcon />
    </button>
  );
}
```

#### Images

Meaningful images require descriptive `alt` text. Decorative images must be hidden from assistive technology:

```tsx
// Meaningful image: descriptive alt text
<img
  src="/charts/revenue-q1.png"
  alt="Revenue chart for Q1 2026 showing 15% growth from January to March"
  width={600}
  height={400}
/>

// Decorative image: empty alt or aria-hidden
<img src="/decorations/wave-pattern.svg" alt="" aria-hidden="true" />

// Background decoration: aria-hidden on wrapper
<div className="hero-pattern" aria-hidden="true" />
```

#### Icons with Text

When an icon accompanies visible text, hide the icon from screen readers to avoid redundant announcements:

```tsx
// Good: Icon is decorative when text is present
function SaveButton() {
  return (
    <button>
      <SaveIcon aria-hidden="true" />
      <span>Save Changes</span>
    </button>
  );
}
```

### 1.3 Adaptable (Level A)

Information, structure, and relationships conveyed through presentation must be programmatically determinable.

#### Semantic HTML

Use the correct HTML element for its purpose:

```html
<!-- Good: Semantic structure -->
<header>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/products">Products</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </nav>
</header>

<main>
  <section aria-labelledby="products-heading">
    <h1 id="products-heading">Our Products</h1>
    <p>Browse our catalog of products.</p>
  </section>
</main>

<aside aria-label="Related content">
  <h2>You may also like</h2>
</aside>

<footer>
  <p>&copy; 2026 Company Name</p>
</footer>
```

```html
<!-- Bad: Divs with no semantics -->
<div class="header">
  <div class="nav">
    <div class="nav-item">Home</div>
  </div>
</div>
<div class="main">
  <div class="section">
    <div class="title">Our Products</div>
  </div>
</div>
```

#### ARIA Roles

When native HTML elements are insufficient, use ARIA roles to convey semantics:

| Pattern | Role | Example |
|---------|------|---------|
| Tab interface | `role="tablist"`, `role="tab"`, `role="tabpanel"` | Navigation tabs |
| Alert | `role="alert"` | Error messages, urgent notifications |
| Status | `role="status"` | Non-urgent status updates |
| Dialog | `role="dialog"`, `aria-modal="true"` | Modal windows |
| Toolbar | `role="toolbar"` | Grouped action buttons |
| Search | `role="search"` | Search form containers |

```tsx
// Good: Custom tabs with proper ARIA
function Tabs({ tabs, activeTab, onTabChange }: {
  tabs: { id: string; label: string; content: React.ReactNode }[];
  activeTab: string;
  onTabChange: (id: string) => void;
}) {
  return (
    <div>
      <div role="tablist" aria-label="Content sections">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={activeTab !== tab.id}
          tabIndex={0}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
```

### 1.4 Distinguishable (Level AA)

Make it easy for users to see and hear content.

#### Contrast Requirements

| Element | Minimum Ratio (AA) | Enhanced Ratio (AAA) |
|---------|--------------------|--------------------|
| Normal text (< 18px, or < 14px bold) | **4.5:1** | 7:1 |
| Large text (>= 18px, or >= 14px bold) | **3:1** | 4.5:1 |
| UI components (borders, icons, form controls) | **3:1** | -- |
| Graphical objects (charts, infographics) | **3:1** | -- |
| Focus indicators | **3:1** against adjacent colors | -- |

#### No Color-Only Meaning

Color must never be the only means of conveying information:

```tsx
// Good: Color + icon + text
function StatusBadge({ status }: { status: 'success' | 'error' | 'warning' }) {
  const config = {
    success: { icon: <CheckIcon />, label: 'Success', className: 'badge--success' },
    error: { icon: <AlertIcon />, label: 'Error', className: 'badge--error' },
    warning: { icon: <WarningIcon />, label: 'Warning', className: 'badge--warning' },
  };

  const { icon, label, className } = config[status];

  return (
    <span className={`badge ${className}`}>
      <span aria-hidden="true">{icon}</span>
      {label}
    </span>
  );
}

// Bad: Color is the only indicator
function StatusDot({ status }: { status: 'success' | 'error' }) {
  return <span className={`dot dot--${status}`} />;
}
```

#### Text Spacing and Reflow

- Text content must reflow without loss of information when the viewport is resized to 320 CSS pixels wide (Level AA).
- Users must be able to adjust text spacing (line height, letter spacing, word spacing, paragraph spacing) without breaking the layout (Level AA).
- Never use fixed-height containers for text content. Use `min-height` or let content dictate height.

```css
/* Good: Flexible text container */
.text-content {
  max-width: 65ch;
  line-height: 1.5;
  /* No fixed height -- content determines height */
}

/* Bad: Fixed height clips content when text size increases */
.text-content {
  height: 200px;
  overflow: hidden;
}
```

---

## Principle 2: Operable

User interface components and navigation must be operable.

### 2.1 Keyboard Accessible (Level A)

All functionality must be available from a keyboard.

#### Tab Navigation

```tsx
// Good: Skip navigation link
function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Skip to content
    </a>
  );
}

// CSS for skip link (visible only on focus)
```

```css
.skip-link {
  position: absolute;
  top: -100%;
  left: 0;
  z-index: 1000;
  padding: 12px 24px;
  background: var(--color-accent);
  color: var(--color-on-accent);
  text-decoration: none;
  font-weight: 600;
}

.skip-link:focus {
  top: 0;
}
```

#### Focus Management

```tsx
// Good: Modal focus management
function Dialog({ isOpen, onClose, title, children }: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement as HTMLElement;
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
      triggerRef.current?.focus(); // Return focus to trigger
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="dialog-title"
      onClose={onClose}
    >
      <h2 id="dialog-title">{title}</h2>
      {children}
      <button onClick={onClose}>Close</button>
    </dialog>
  );
}
```

#### Keyboard Patterns for Custom Widgets

| Widget | Keys | Behavior |
|--------|------|----------|
| Tabs | Arrow Left/Right | Move between tabs |
| Menu | Arrow Up/Down | Move between items |
| Menu | Enter/Space | Activate item |
| Menu | Escape | Close menu |
| Dialog | Escape | Close dialog |
| Dialog | Tab | Cycle through focusable elements (trapped) |
| Accordion | Enter/Space | Toggle section |
| Combobox | Arrow Down | Open dropdown/move through options |
| Combobox | Enter | Select option |
| Combobox | Escape | Close dropdown |

### 2.4 Navigable (Level AA)

#### Focus Order

Focus order must follow a logical sequence matching the visual layout:

```tsx
// Good: Logical focus order in a form
function ContactForm() {
  return (
    <form>
      {/* Focus order: name -> email -> message -> submit */}
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" type="text" />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" rows={4} />
      </div>
      <button type="submit">Send Message</button>
    </form>
  );
}
```

#### Link Purpose

Every link's purpose must be determinable from its text alone or from its context:

```tsx
// Good: Descriptive link text
<a href="/reports/q1-2026">View Q1 2026 Revenue Report</a>

// Bad: Ambiguous link text
<a href="/reports/q1-2026">Click here</a>

// Acceptable: Context from surrounding content + aria-label
<article>
  <h3>Q1 2026 Revenue Report</h3>
  <p>Revenue grew 15% in Q1...</p>
  <a href="/reports/q1-2026" aria-label="Read full Q1 2026 Revenue Report">
    Read more
  </a>
</article>
```

### 2.5 Input Modalities (Level AA)

#### Target Sizes

| Level | Minimum Target Size |
|-------|-------------------|
| **AA** (2.5.8) | 24 x 24 CSS pixels |
| **Recommended** | 44 x 44 CSS pixels |
| **AAA** (2.5.5) | 44 x 44 CSS pixels |

Exceptions: Inline text links, targets where a specific size is essential to the information (e.g., map pins), and browser-native controls.

```css
/* Minimum AA target size */
.interactive-element {
  min-height: 24px;
  min-width: 24px;
}

/* Recommended target size */
button,
[role="button"],
input[type="checkbox"] + label,
input[type="radio"] + label {
  min-height: 44px;
  min-width: 44px;
}

/* Custom checkbox with adequate target size */
.checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 0;
  cursor: pointer;
}
```

---

## Principle 3: Understandable

Information and the operation of the user interface must be understandable.

### 3.3 Input Assistance (Level A/AA)

#### Error Identification (Level A)

When an input error is detected, the error must be identified and described to the user in text:

```tsx
// Good: Error identification with description
function FormField({ label, id, error, type = 'text', ...props }: {
  label: string;
  id: string;
  error?: string;
  type?: string;
}) {
  const errorId = `${id}-error`;

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <span id={errorId} className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

// Usage
<FormField
  label="Email Address"
  id="email"
  type="email"
  error={errors.email ? "Please enter a valid email address (e.g., name@example.com)" : undefined}
/>
```

#### Error Suggestions (Level AA)

When an input error is detected and suggestions for correction are known, provide the suggestion to the user:

```tsx
// Good: Error with suggestion
function PasswordField({ value, onChange }: {
  value: string;
  onChange: (value: string) => void;
}) {
  const getError = (password: string): string | undefined => {
    if (password.length > 0 && password.length < 8) {
      return 'Password must be at least 8 characters. You have entered ' + password.length + '.';
    }
    if (password && !/[A-Z]/.test(password)) {
      return 'Password must include at least one uppercase letter.';
    }
    if (password && !/[0-9]/.test(password)) {
      return 'Password must include at least one number.';
    }
    return undefined;
  };

  const [touched, setTouched] = useState(false);
  const error = touched ? getError(value) : undefined;

  return (
    <FormField
      label="Password"
      id="password"
      type="password"
      value={value}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      onBlur={() => setTouched(true)}
      error={error}
    />
  );
}
```

#### Error Prevention -- Avoiding Duplicate Submissions (Level AA)

Prevent users from accidentally submitting forms multiple times:

```tsx
// Good: Prevent duplicate submission
function SubmitForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await submitFormData();
      showSuccessMessage();
    } catch (error) {
      showErrorMessage(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}
```

#### Redundant Entry Prevention (Level A -- WCAG 2.2)

Do not require users to re-enter information they have already provided in the same process:

```tsx
// Good: Auto-populate from previous step
function ShippingAddress({ billingAddress }: { billingAddress: Address }) {
  const [useSameAddress, setUseSameAddress] = useState(true);
  const [shippingAddress, setShippingAddress] = useState(billingAddress);

  return (
    <fieldset>
      <legend>Shipping Address</legend>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={useSameAddress}
          onChange={(e) => {
            setUseSameAddress(e.target.checked);
            if (e.target.checked) setShippingAddress(billingAddress);
          }}
        />
        Same as billing address
      </label>
      {!useSameAddress && (
        <AddressForm
          address={shippingAddress}
          onChange={setShippingAddress}
        />
      )}
    </fieldset>
  );
}
```

---

## Principle 4: Robust

Content must be robust enough that it can be interpreted by a wide variety of user agents, including assistive technologies.

### 4.1 Compatible (Level A/AA)

#### Name, Role, Value (Level A)

All user interface components must have an accessible name, an appropriate role, and expose their current state:

```tsx
// Good: Custom toggle with name, role, and value
function Toggle({ label, checked, onChange }: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="toggle-label">
      <span>{label}</span>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`toggle ${checked ? 'toggle--on' : 'toggle--off'}`}
      >
        <span className="toggle-thumb" />
      </button>
    </label>
  );
}

// Good: Custom select with proper semantics
function CustomSelect({ label, options, value, onChange }: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="select-wrapper">
      <label htmlFor="custom-select">{label}</label>
      <select
        id="custom-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
```

#### Status Messages (Level AA)

Status messages that provide information about success, errors, or progress must be programmatically announced without receiving focus:

```tsx
// Good: Toast notification with aria-live
function ToastContainer({ toasts }: { toasts: Toast[] }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="toast-container"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`toast toast--${toast.type}`}
        >
          <span className="toast-icon" aria-hidden="true">
            {toast.type === 'success' ? <CheckIcon /> : <InfoIcon />}
          </span>
          <span>{toast.message}</span>
          <button
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <CloseIcon aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}

// Good: Inline status update
function SearchResults({ results, query, isLoading }: {
  results: Item[];
  query: string;
  isLoading: boolean;
}) {
  return (
    <div>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {isLoading
          ? `Searching for "${query}"...`
          : `${results.length} results found for "${query}"`
        }
      </div>
      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

```css
/* Screen reader only -- visually hidden but accessible */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

---

## Common ARIA Patterns Reference

### Live Regions

| Attribute | Value | Use Case |
|-----------|-------|----------|
| `aria-live="polite"` | Announced after current speech | Status updates, toast notifications, search result counts |
| `aria-live="assertive"` | Announced immediately | Error messages, urgent alerts |
| `aria-atomic="true"` | Announce entire region on change | Counters, status text that should be read as a whole |
| `aria-atomic="false"` | Announce only changed parts | Lists where items are added/removed |

### States and Properties

| Attribute | Use Case |
|-----------|----------|
| `aria-expanded="true/false"` | Accordions, dropdown triggers, collapsible sections |
| `aria-selected="true/false"` | Tabs, list items in a selection list |
| `aria-checked="true/false"` | Checkboxes, switches, toggle buttons |
| `aria-pressed="true/false"` | Toggle buttons (bold, italic, etc.) |
| `aria-disabled="true"` | Elements that are visible but not interactive |
| `aria-busy="true"` | Content areas that are loading |
| `aria-invalid="true"` | Form fields with validation errors |
| `aria-required="true"` | Required form fields |
| `aria-describedby="id"` | Links additional description text (error messages, help text) |
| `aria-labelledby="id"` | Labels element by referencing another element's text |
| `aria-hidden="true"` | Hides element from assistive technology (decorative content) |

---

## Quick Checklist

### Perceivable
- [ ] All images have appropriate `alt` text (descriptive or empty for decorative).
- [ ] Icon-only buttons have `aria-label`.
- [ ] Decorative elements use `aria-hidden="true"`.
- [ ] Normal text contrast is at least 4.5:1.
- [ ] Large text contrast is at least 3:1.
- [ ] UI component contrast is at least 3:1.
- [ ] Color is never the sole means of conveying information.
- [ ] Content reflows at 320px wide without horizontal scrolling.
- [ ] Page structure uses semantic HTML (`header`, `nav`, `main`, `section`, `footer`).

### Operable
- [ ] All functionality is accessible via keyboard.
- [ ] Focus order follows the visual layout.
- [ ] Focus indicators are visible on all interactive elements.
- [ ] Skip navigation link is present.
- [ ] Modals trap focus and return it on close.
- [ ] Custom widgets follow WAI-ARIA keyboard patterns.
- [ ] Link text describes the destination (no "click here").
- [ ] Touch targets are at least 24x24 CSS pixels (44x44 recommended).

### Understandable
- [ ] Form errors are identified in text, not just by color.
- [ ] Error messages suggest how to fix the problem.
- [ ] Forms prevent duplicate submission.
- [ ] Previously entered data is not re-requested in the same flow.
- [ ] Page language is set via `lang` attribute on `<html>`.

### Robust
- [ ] Custom components have appropriate ARIA roles.
- [ ] Interactive elements expose name, role, and value.
- [ ] Status messages use `aria-live` regions.
- [ ] HTML validates without critical errors.
- [ ] `aria-expanded`, `aria-selected`, `aria-checked` reflect current state.

---

## Testing Tools

| Tool | Purpose |
|------|---------|
| **axe DevTools** (browser extension) | Automated accessibility audits |
| **Lighthouse** (Chrome DevTools) | Accessibility score and issues |
| **WAVE** (browser extension) | Visual accessibility evaluation |
| **Contrast Checker** (WebAIM) | Color contrast ratio verification |
| **NVDA / VoiceOver / JAWS** | Screen reader testing |
| **Keyboard only** | Navigate without mouse to verify operability |
| **Browser zoom (200%)** | Verify content reflows correctly |
| **Browser developer tools** | Simulate vision deficiencies |
