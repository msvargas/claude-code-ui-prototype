# Nielsen's 10 Usability Heuristics

Reference guide based on Jakob Nielsen's 10 Usability Heuristics for User Interface Design (Nielsen Norman Group).

---

## H1: Visibility of System Status

> The design should always keep users informed about what is going on, through appropriate feedback within a reasonable time.

### Core Principle

Users should never have to guess whether the system received their input, is processing something, or has completed an action. Every meaningful interaction needs visible feedback.

### Application Tips

- **Loading indicators**: Any operation taking longer than 400ms requires a visible loading indicator (Doherty Threshold). Below 100ms feels instantaneous; 100-400ms needs a subtle indicator; above 400ms needs an explicit spinner or progress bar.
- **Progress feedback**: For long-running operations, show a progress bar with percentage or step count rather than an indeterminate spinner.
- **Completion confirmation**: After a successful action, provide clear confirmation (toast notification, check icon, status message).
- **State changes**: Buttons should reflect their current state (active, disabled, loading). Toggle states must be visually distinct.
- **Real-time updates**: When data changes in the background, reflect it without requiring a manual refresh.

### Violation Examples

- A form submit button with no loading state -- user clicks multiple times thinking nothing happened.
- A file upload with no progress indicator -- user navigates away assuming it failed.
- A search that returns no results with no message -- user cannot tell if the search ran or the system is broken.
- A save action with no confirmation -- user is unsure whether changes persisted.

### Web Implementation

```tsx
// Good: Button with loading state
function SubmitButton({ isLoading, onClick }: { isLoading: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      aria-busy={isLoading}
      className="submit-button"
    >
      {isLoading ? (
        <>
          <span className="spinner" aria-hidden="true" />
          Saving...
        </>
      ) : (
        'Save Changes'
      )}
    </button>
  );
}
```

---

## H2: Match Between System and Real World

> The design should speak the users' language. Use words, phrases, and concepts familiar to the user, rather than internal jargon.

### Core Principle

The interface should feel intuitive by mirroring real-world conventions, language, and mental models that users already understand.

### Application Tips

- **User language**: Use terms your target audience understands. Say "Shopping Cart" not "Order Aggregation Queue." Say "Sign In" not "Authenticate."
- **Natural order**: Present information in a logical, natural order (e.g., chronological for timelines, alphabetical for directories).
- **Real-world metaphors**: Icons should map to familiar objects -- a trash can for delete, a pencil for edit, an envelope for email.
- **Cultural awareness**: Consider that metaphors and conventions vary across cultures and locales.
- **Units and formats**: Display dates, currencies, and measurements in the format the user expects.

### Violation Examples

- Using internal database field names as form labels (e.g., "cust_ref_id" instead of "Customer Reference").
- An icon that looks like a floppy disk for "Save" when the target audience has never seen a floppy disk -- consider a checkmark or download arrow instead.
- Error messages with technical jargon: "Error 500: Internal Server Exception" instead of "Something went wrong. Please try again."
- Date displayed as "2026-04-03T00:00:00Z" instead of "April 3, 2026."

---

## H3: User Control and Freedom

> Users often perform actions by mistake. They need a clearly marked "emergency exit" to leave the unwanted action without having to go through an extended process.

### Core Principle

Users must always feel in control. They should be able to undo mistakes, cancel operations, and navigate freely without fear of irreversible consequences.

### Application Tips

- **Undo/Redo**: Provide undo for destructive or significant actions. "Undo" toast notifications after delete are often better than confirmation dialogs.
- **Cancel operations**: Every multi-step process (wizards, forms, uploads) needs a cancel option that is easy to find.
- **Confirmation dialogs**: Show a confirmation dialog before truly destructive actions (permanent delete, bulk operations). Keep the dialog clear and specific about what will happen.
- **Back navigation**: The back button should restore the previous state reliably, including scroll position, form inputs, and filter selections.
- **Easy exit**: Modal dialogs should be closable via close button, Escape key, and clicking the backdrop.

### Violation Examples

- A delete action with no confirmation and no undo.
- A multi-step form where clicking "Back" loses all entered data.
- A modal that can only be closed by finding a tiny X button -- no Escape key, no backdrop click.
- A settings change that takes effect immediately with no way to revert.

### Web Implementation

```tsx
// Good: Undo toast after delete
function DeleteWithUndo({ itemId, onDelete, onUndo }: {
  itemId: string;
  onDelete: (id: string) => void;
  onUndo: (id: string) => void;
}) {
  const handleDelete = () => {
    onDelete(itemId);
    showToast({
      message: 'Item deleted',
      action: {
        label: 'Undo',
        onClick: () => onUndo(itemId),
      },
      duration: 5000,
    });
  };

  return <button onClick={handleDelete}>Delete</button>;
}
```

---

## H4: Consistency and Standards

> Users should not have to wonder whether different words, situations, or actions mean the same thing. Follow platform and industry conventions.

### Core Principle

Consistency reduces cognitive load. The same action should always look the same, be labeled the same, and be in the same position. Follow established platform conventions (Jakob's Law: users spend most of their time on other sites).

### Application Tips

- **Internal consistency**: The same function should use the same label, icon, color, and position throughout your application. If "Delete" is red in one place, it must be red everywhere.
- **External consistency**: Follow platform conventions. Links should look like links. Buttons should look like buttons. Navigation should be where users expect it.
- **Jakob's Law**: Users transfer expectations from other products. If every other web app puts the search bar at the top, yours should too.
- **Terminology**: Pick one term and stick with it. Do not alternate between "Remove," "Delete," and "Discard" for the same action.
- **Visual consistency**: Maintain consistent spacing, typography scales, border radii, and color usage across the entire product.

### Violation Examples

- "Save" button is green on one page and blue on another.
- The profile menu is in the top-right on the dashboard but in a sidebar on the settings page.
- One form says "Cancel" and another says "Dismiss" for the same behavior.
- Custom-styled checkboxes that look nothing like standard checkboxes.

---

## H5: Error Prevention

> Good error messages are important, but the best designs carefully prevent problems from occurring in the first place.

### Core Principle

Rather than relying on error messages after the fact, design the interface so that errors are difficult or impossible to make.

### Application Tips

- **Real-time validation**: Validate inputs as the user types or when a field loses focus, not only on submit. Show inline error messages next to the relevant field.
- **Confirmation for dangerous actions**: Require explicit confirmation (type the project name to delete, two-step confirmation) for irreversible operations.
- **Selection over free text**: Use dropdowns, radio buttons, date pickers, and autocomplete instead of free-text inputs whenever the set of valid values is known.
- **Smart defaults**: Pre-fill fields with sensible defaults to reduce the chance of invalid input.
- **Constraints**: Disable invalid options rather than letting users select them and then showing an error. Use input masks for formatted data (phone numbers, credit cards).

### Violation Examples

- A date field that accepts free text and then rejects "04/03/2026" because it expected "2026-04-03."
- A quantity field with no min/max constraints that allows negative numbers.
- A "Delete Account" button with no confirmation, sitting right next to "Update Profile."
- A form that only validates on submit, forcing the user to scroll back and find which of 15 fields has an error.

### Web Implementation

```tsx
// Good: Inline validation with immediate feedback
function EmailInput({ value, onChange }: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const validate = (email: string) => {
    if (!email) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address';
    return null;
  };

  const handleBlur = () => {
    setTouched(true);
    setError(validate(value));
  };

  return (
    <div className="field">
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={handleBlur}
        aria-invalid={touched && !!error}
        aria-describedby={error ? 'email-error' : undefined}
      />
      {touched && error && (
        <span id="email-error" className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
```

---

## H6: Recognition Rather than Recall

> Minimize the user's memory load by making elements, actions, and options visible. The user should not have to remember information from one part of the interface to another.

### Core Principle

Interfaces should present information, options, and context so that users can recognize what they need rather than recall it from memory.

### Application Tips

- **Visible navigation**: Always show menu items, tabs, and navigation labels. Do not hide primary navigation behind icons without labels.
- **Autocomplete and suggestions**: For search fields and inputs, suggest previous entries or popular options.
- **Breadcrumbs**: Show the user's current location within the information hierarchy.
- **Recently used**: Surface recently accessed items, files, or searches.
- **Contextual help**: Show tooltips, inline hints, and placeholder text to remind users what is expected.
- **Persistent context**: When navigating between related views, keep relevant context visible (e.g., selected filters, active project name).

### Violation Examples

- An icon-only toolbar with no labels or tooltips -- users must memorize what each icon means.
- A multi-step form that does not show a summary of previous steps.
- A search field with no autocomplete or recent searches.
- A deep navigation hierarchy with no breadcrumbs -- users get lost.

---

## H7: Flexibility and Efficiency of Use

> Shortcuts -- invisible to the novice user -- speed up the interaction for the expert user so that the design can cater to both inexperienced and experienced users.

### Core Principle

The interface should be efficient for both beginners and power users. Provide accelerators that experts can discover without cluttering the novice experience.

### Application Tips

- **Keyboard shortcuts**: Provide shortcuts for common actions (Ctrl+S to save, Ctrl+K to open command palette). Document them in a discoverable way.
- **Command palette**: A searchable command palette (Ctrl+K / Cmd+K) lets power users access any feature instantly.
- **Customization**: Allow users to customize their workspace, pin frequently used items, and set preferences.
- **Tooltips for beginners**: Show tooltips and onboarding hints that explain features without blocking the workflow.
- **Gesture support**: Support standard gestures and keyboard navigation patterns that power users expect.
- **Batch operations**: Let users select multiple items and apply actions in bulk rather than one at a time.

### Violation Examples

- No keyboard shortcuts for any action -- every operation requires mouse clicks.
- A frequently used action buried three menu levels deep with no shortcut.
- No way to customize the dashboard or pin frequently accessed sections.
- A tooltip system that blocks interaction instead of appearing on hover.

---

## H8: Aesthetic and Minimalist Design

> Interfaces should not contain information that is irrelevant or rarely needed. Every extra unit of information in an interface competes with the relevant units of information and diminishes their relative visibility.

### Core Principle

Each screen should have one clear primary purpose. Remove or de-emphasize anything that does not directly support the user's current task.

### Application Tips

- **One primary action per screen**: Make the main call-to-action prominent. Secondary actions should be visually subordinate.
- **Information hierarchy**: Use typography scale, color, and spacing to create a clear visual hierarchy. The most important content should be the most prominent.
- **Minimize decorative elements**: Remove purely decorative elements that do not serve a functional purpose. Every visual element should earn its place.
- **Progressive disclosure**: Show only the essential information upfront. Reveal secondary details on demand (expand, "Show more," advanced settings).
- **White space**: Use generous white space to reduce visual clutter and group related content.

### Violation Examples

- A dashboard with 20 equally styled cards and no visual hierarchy -- everything competes for attention.
- A form with 30 fields on a single page when only 5 are required.
- Heavy decorative borders, gradients, and backgrounds that distract from the content.
- A notification banner that takes up 25% of the viewport for non-critical information.

---

## H9: Help Users Recognize, Diagnose, and Recover from Errors

> Error messages should be expressed in plain language (no error codes), precisely indicate the problem, and constructively suggest a solution.

### Core Principle

When errors occur, the message should clearly explain what went wrong and how the user can fix it. Never leave the user stranded.

### Application Tips

- **Plain language**: Write error messages in simple, human-readable language. No error codes, no technical jargon.
- **Specific problem**: Tell the user exactly what went wrong. "Password must be at least 8 characters" not "Invalid input."
- **Constructive solution**: Suggest how to fix the problem. "Check your internet connection and try again" not just "Network error."
- **Recovery actions**: Provide actionable buttons -- "Try Again," "Go Back," "Contact Support."
- **Visual placement**: Place error messages close to the source of the error (inline for form fields, top of form for general errors).
- **Preserve input**: Never clear the user's input when showing an error. Let them correct the specific mistake.

### Violation Examples

- "Error 403" with no explanation.
- "Something went wrong" with no recovery option.
- A form that clears all fields on validation failure.
- An error message at the top of a long form with no indication of which field caused the error.

### Web Implementation

```tsx
// Good: Specific, actionable error state
function ErrorState({ error, onRetry }: {
  error: { code: string; field?: string };
  onRetry: () => void;
}) {
  const getMessage = (code: string) => {
    switch (code) {
      case 'NETWORK_ERROR':
        return {
          title: 'Connection problem',
          description: 'Please check your internet connection and try again.',
        };
      case 'VALIDATION_ERROR':
        return {
          title: 'Please fix the highlighted fields',
          description: 'Some information needs to be corrected before you can continue.',
        };
      default:
        return {
          title: 'Something went wrong',
          description: 'We could not complete your request. Please try again.',
        };
    }
  };

  const msg = getMessage(error.code);

  return (
    <div role="alert" className="error-banner">
      <h3>{msg.title}</h3>
      <p>{msg.description}</p>
      <button onClick={onRetry}>Try Again</button>
    </div>
  );
}
```

---

## H10: Help and Documentation

> It is best if the system can be used without documentation, but it may be necessary to provide help and documentation. Such information should be easy to search, focused on the user's task, and list concrete steps.

### Core Principle

While the goal is an interface that needs no explanation, provide accessible, contextual help for complex features.

### Application Tips

- **Contextual help icons**: Place a `?` icon or "Learn more" link next to complex features, settings, or unfamiliar terminology.
- **Empty state guidance**: When a section has no content, explain what it is for and how to get started. Show a clear call-to-action.
- **Onboarding flows**: For first-time users, provide a brief tour or explanation of key features. Make it skippable and re-accessible.
- **Inline hints**: Use placeholder text, helper text below fields, and tooltips to explain what is expected.
- **Searchable documentation**: If there is a help center, make it searchable and organized by task, not by feature name.

### Violation Examples

- A complex settings panel with no explanation of what each option does.
- An empty dashboard with just "No data" -- no guidance on how to populate it.
- An onboarding flow that cannot be skipped or revisited.
- Help documentation that uses internal terminology the user does not understand.

### Web Implementation

```tsx
// Good: Empty state with guidance
function EmptyState({ title, description, actionLabel, onAction }: {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="empty-state">
      <img src="/illustrations/empty.svg" alt="" aria-hidden="true" />
      <h3>{title}</h3>
      <p>{description}</p>
      <button onClick={onAction} className="btn-primary">
        {actionLabel}
      </button>
    </div>
  );
}

// Usage
<EmptyState
  title="No projects yet"
  description="Create your first project to start organizing your work."
  actionLabel="Create Project"
  onAction={handleCreateProject}
/>
```

---

## Good Redundancy

### Core Principle

> Multiple entry points to the same destination are beneficial when they leverage different cognitive channels (visual, textual, spatial).

Redundancy is not always bad. Providing multiple ways to reach the same function helps different types of users find what they need through their preferred interaction model.

### Application Tips

- **Multiple navigation paths**: A user should be able to reach a feature through the sidebar, through search, through a keyboard shortcut, and through contextual links.
- **Icon + label**: Use both an icon and a text label together. Icons alone are ambiguous; labels alone lack scannability. Together they are faster and more accessible.
- **Contextual links**: Place links to related features within the content area, not only in the navigation. "Edit your profile" within a settings page that also has a navigation link to "Profile."
- **Cross-references**: Link related content together. A help article about billing should link to the billing settings page.

### When Redundancy Is Harmful

- Redundancy that creates confusion about which path is "correct."
- Duplicate controls that are visually identical and sit next to each other without distinction.
- Multiple ways to do the same thing that produce different results.

---

## Progressive Disclosure

### Core Principle

> Show only the essential options and information upfront. Reveal secondary features, details, and advanced options on explicit user request.

Progressive disclosure reduces cognitive load by presenting the minimum necessary interface at each level of interaction.

### Application Tips

- **Default to simple**: Show the most commonly needed options first. Hide advanced settings behind an "Advanced" toggle or expandable section.
- **Expand on demand**: Use accordions, "Show more" links, and expandable rows to reveal additional detail.
- **Staged forms**: Break long forms into logical steps. Show one section at a time with clear progress indication.
- **Detail on hover/click**: Show additional information (tooltips, popovers, detail panels) when the user explicitly requests it.
- **Sensible defaults**: Pre-configure advanced options with reasonable defaults so most users never need to see them.

### Violation Examples

- A settings page that shows every possible configuration option on a single page with no grouping.
- A product listing that shows all 20 specifications upfront instead of the 3 most important ones.
- A form that forces the user through 8 steps when only 2 are relevant to their use case.

### Web Implementation

```tsx
// Good: Progressive disclosure with expandable section
function AdvancedSettings({ children }: { children: React.ReactNode }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="settings-section">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        aria-controls="advanced-settings"
        className="settings-toggle"
      >
        Advanced Settings
        <span aria-hidden="true">{isExpanded ? '\u25B2' : '\u25BC'}</span>
      </button>
      {isExpanded && (
        <div id="advanced-settings" className="settings-content">
          {children}
        </div>
      )}
    </div>
  );
}
```

---

## Web UX Principles

### State Preservation

- **Scroll position**: Preserve scroll position when navigating back to a previously visited page.
- **Form state**: Preserve form inputs when navigating away and returning. Use `sessionStorage` or state management to persist draft data.
- **Filter and sort state**: Persist user selections (filters, sort order, view mode) across navigation. Encode shareable state in URL parameters.
- **Tab and accordion state**: Remember which sections the user expanded or collapsed within a session.

### Content Prioritization

- **Above the fold**: Place the most critical content and primary action above the fold. Users should immediately understand the page's purpose.
- **Responsive hierarchy**: On smaller viewports, ruthlessly prioritize. Not everything visible on desktop needs to be immediately visible on mobile -- use progressive disclosure.
- **Loading priority**: Load critical above-the-fold content first. Lazy-load below-the-fold content, images, and secondary data.

### Keyboard Navigation

- **Tab order**: Ensure all interactive elements are reachable via Tab in a logical order matching the visual layout.
- **Focus management**: When opening modals, move focus into the modal. When closing, return focus to the triggering element.
- **Skip links**: Provide a "Skip to content" link as the first focusable element for keyboard and screen reader users.
- **Arrow keys**: Within composite widgets (tabs, menus, radio groups), use arrow keys for internal navigation per WAI-ARIA patterns.

### Responsive Adaptation

- **Flexible layouts**: Use CSS Grid and Flexbox for layouts that adapt naturally to viewport size. Avoid fixed-width containers.
- **Breakpoint strategy**: Design for mobile-first, then enhance for larger viewports. Test at 320, 768, 1024, 1440, and 1920 pixels.
- **Touch targets**: Ensure interactive elements are at least 44x44 CSS pixels on touch devices. Add adequate spacing between adjacent targets.
- **Content reflow**: At narrow widths, stack elements vertically. Avoid horizontal scrolling for primary content. Tables should use responsive patterns (horizontal scroll container or card-based layout on narrow viewports).

---

## Review Checklist

Use this checklist when reviewing any web interface:

- [ ] **H1**: Does the system provide timely feedback for every user action?
- [ ] **H2**: Does the interface use language and metaphors the user understands?
- [ ] **H3**: Can the user undo, cancel, and navigate back without losing data?
- [ ] **H4**: Are labels, colors, positions, and behaviors consistent throughout?
- [ ] **H5**: Does the design prevent errors before they happen?
- [ ] **H6**: Are options visible rather than requiring recall from memory?
- [ ] **H7**: Are there shortcuts and accelerators for experienced users?
- [ ] **H8**: Is each screen focused with a clear information hierarchy?
- [ ] **H9**: Are error messages specific, human-readable, and actionable?
- [ ] **H10**: Is contextual help available for complex features?
- [ ] **Good Redundancy**: Are there multiple paths to key features?
- [ ] **Progressive Disclosure**: Is complexity revealed gradually?
- [ ] **State Preservation**: Is user state maintained across navigation?
- [ ] **Keyboard Navigation**: Can the entire interface be operated by keyboard?
