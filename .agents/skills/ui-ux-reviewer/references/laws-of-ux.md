# Laws of UX

A comprehensive reference guide to UX laws and psychological principles that govern how users interact with interfaces. Based on the work compiled at lawsofux.com by Jon Yablonski.

---

## Fitts's Law

> The time to acquire a target is a function of the distance to and size of the target.

### Core Principle

Make important interactive elements large and position them close to where the user's cursor or attention is likely to be. The bigger the target and the shorter the distance, the faster and easier it is to interact with.

### Application Tips

- **Primary actions should be large**: The main call-to-action button should be the largest interactive element in its region. Do not make a "Submit" button the same size as a "Cancel" link.
- **Reduce travel distance**: Place related actions close together. Put confirmation buttons near the content they affect, not at the far edge of the screen.
- **Edge and corner advantage**: On desktop, elements placed at screen edges and corners are effectively infinite in size because the cursor stops at the edge. Use this for navigation bars and toolbars.
- **Touch target sizing**: Interactive elements should be at least 44x44 CSS pixels. For dense UIs, ensure at least 8px spacing between adjacent targets.
- **Avoid tiny hit areas**: Do not make users click a small icon when the entire row or card could be clickable.

### Violation Examples

- A "Delete" button that is larger and more prominent than the "Save" button.
- A confirmation dialog where the primary button is far from the dialog content.
- Small icon-only buttons (16x16px) with no padding, requiring precise clicks.
- A dropdown menu where items are only 20px tall with no padding.

### Web Implementation

```css
/* Good: Adequately sized click targets with comfortable spacing */
.action-button {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 24px;
}

.icon-button {
  min-height: 44px;
  min-width: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Make entire card clickable, not just the title link */
.clickable-card {
  cursor: pointer;
  position: relative;
}

.clickable-card a::after {
  content: '';
  position: absolute;
  inset: 0;
}
```

---

## Hick's Law

> The time it takes to make a decision increases with the number and complexity of choices.

### Core Principle

Reduce the number of options presented at any given moment. Fewer choices lead to faster, more confident decisions. Too many options cause decision paralysis.

### Application Tips

- **Limit visible choices**: Present 5-7 options at a time. For longer lists, group them into categories with clear headings.
- **Highlight recommended options**: When presenting plans, tiers, or settings, clearly mark the recommended or most popular choice.
- **Smart defaults**: Pre-select the most common option. Users who want something different can change it; the majority benefit from not having to choose.
- **Break complex choices into steps**: Instead of one screen with 20 options, use a wizard pattern that asks 3-4 questions across multiple steps.
- **Search and filter**: For very large option sets (countries, products, fonts), provide search and filtering rather than a massive scrollable list.

### Violation Examples

- A navigation bar with 15+ top-level items and no grouping.
- A settings page with 40 toggles displayed in a flat list.
- A pricing page with 6 nearly identical tiers and no recommended option highlighted.
- A dropdown with 200+ items and no search functionality.

### Web Implementation

```tsx
// Good: Category-grouped options with recommended highlight
function PricingCards({ plans }: { plans: Plan[] }) {
  return (
    <div className="pricing-grid" role="list">
      {plans.map((plan) => (
        <div
          key={plan.id}
          role="listitem"
          className={`pricing-card ${plan.recommended ? 'pricing-card--recommended' : ''}`}
        >
          {plan.recommended && (
            <span className="pricing-badge">Most Popular</span>
          )}
          <h3>{plan.name}</h3>
          <p className="price">{plan.price}</p>
          <ul>
            {plan.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <button className={plan.recommended ? 'btn-primary' : 'btn-secondary'}>
            Choose {plan.name}
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

## Jakob's Law

> Users spend most of their time on other sites. This means that users prefer your site to work the same way as all the other sites they already know.

### Core Principle

Leverage existing mental models. Users bring expectations from every other website and application they have used. Deviating from common patterns creates friction and confusion.

### Application Tips

- **Standard component placement**: Place the logo top-left (linking to home), navigation at the top or left side, search in the header, user menu top-right, and footer at the bottom.
- **Familiar interaction patterns**: Shopping carts, login flows, comment sections, and settings pages all have established conventions. Follow them.
- **Standard form behavior**: Labels above inputs, required fields marked, submit at the bottom-right, cancel to the left of submit.
- **Innovate selectively**: Reserve novelty for your product's unique value proposition. The navigation, login, and checkout should be conventional.
- **Study competitors**: Understand the conventions in your product's category. If every project management tool puts the board view front-and-center, users will expect yours to do the same.

### Violation Examples

- Placing the login button in the footer instead of the header.
- A checkout flow that deviates from the standard address/shipping/payment/review pattern.
- Navigation that scrolls horizontally instead of using a standard vertical dropdown.
- Custom scrollbar behavior that breaks native browser scrolling expectations.

---

## Miller's Law

> The average person can only keep 7 (plus or minus 2) items in their working memory.

### Core Principle

Chunk information into groups of 5-9 items. When presenting lists, data, or navigation, break content into meaningful groups to stay within the limits of working memory.

### Application Tips

- **Chunk content**: Break long lists into groups with clear section headings. A settings page with 30 options should have 5-6 groups of 5-6 items each.
- **Phone number formatting**: Display "1234567890" as "(123) 456-7890" -- three chunks instead of ten digits.
- **Navigation grouping**: Group navigation items into logical categories. Use mega-menus or nested groups for large navigation structures.
- **Step indicators**: In multi-step processes, show the total number of steps (ideally 5-7) so users can mentally model the entire flow.
- **Data tables**: Group columns logically. Use visual separators (spacing, subtle borders, alternating background) to create scannable chunks.

### Violation Examples

- A 20-item flat navigation with no grouping or hierarchy.
- An order number displayed as "ORD2026040312345678" instead of "ORD-2026-0403-12345678."
- A form with 25 fields in a single unbroken column.
- A dashboard with 12 metrics displayed in an undifferentiated grid.

---

## Peak-End Rule

> People judge an experience largely based on how they felt at its peak (most intense point) and at its end, rather than the sum or average of every moment.

### Core Principle

Users remember the most emotionally intense moment and the final moment of an experience. Invest in making both the peak moment and the ending feel excellent.

### Application Tips

- **Celebrate completion**: When a user completes a significant action (finishes onboarding, completes a purchase, reaches a milestone), make the moment feel rewarding. Use animation, congratulatory messaging, or a summary of what was accomplished.
- **End on a positive note**: The final screen of any flow should feel satisfying. Order confirmation pages, completion screens, and sign-out pages should be well-designed, not afterthoughts.
- **Manage negative peaks**: If the user encounters a frustrating moment (error, long wait, complex form), address it immediately and recover gracefully. A poor peak will color the entire memory.
- **Delight at key moments**: Add thoughtful touches at high-engagement moments -- a smooth animation when data loads, a cheerful illustration on an achievement page.

### Violation Examples

- A checkout that ends with a plain text "Order placed" and no summary, next steps, or confirmation details.
- An onboarding flow that ends abruptly with no celebration or guidance on what to do next.
- A long form that shows a generic "Thanks" page after 10 minutes of user effort.
- Error recovery that leaves the user on a broken page with no clear way forward.

---

## Zeigarnik Effect

> People remember uncompleted or interrupted tasks better than completed tasks.

### Core Principle

Incomplete tasks create mental tension that motivates completion. Use progress indicators and incomplete states strategically to encourage users to finish what they started.

### Application Tips

- **Progress bars**: Show completion percentage for profile setup, onboarding, course progress, or multi-step forms. "Your profile is 60% complete" motivates users to finish.
- **Visual checklists**: Show completed and remaining items in a checklist format. The visual gap between done and not-done creates a pull toward completion.
- **Save and resume**: For long tasks, save progress and let users resume later. Show them where they left off.
- **Gentle nudges**: Remind users about incomplete tasks through notifications or dashboard indicators, but do not be aggressive or annoying.

### Violation Examples

- A profile setup with no indication of how complete it is or what is remaining.
- A multi-part form with no progress indicator -- users do not know if they are 10% or 90% done.
- A learning platform that does not show course progress or track completed lessons.
- An abandoned cart with no reminder or easy way to return to it.

### Web Implementation

```tsx
// Good: Profile completion indicator
function ProfileCompletion({ completedSteps, totalSteps, nextStep }: {
  completedSteps: number;
  totalSteps: number;
  nextStep: { label: string; href: string };
}) {
  const percentage = Math.round((completedSteps / totalSteps) * 100);

  return (
    <div className="profile-completion" role="status">
      <div className="progress-header">
        <span>Profile Completion</span>
        <span className="progress-percentage">{percentage}%</span>
      </div>
      <div
        className="progress-bar"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
      <a href={nextStep.href} className="next-step-link">
        Next: {nextStep.label}
      </a>
    </div>
  );
}
```

---

## Law of Proximity

> Objects that are near each other tend to be grouped together.

### Core Principle

Spatial proximity creates perceptual grouping. Items placed close together are perceived as related; items separated by space are perceived as belonging to different groups.

### Application Tips

- **Group related controls**: Place related form fields close together and separate groups with extra spacing. "First Name" and "Last Name" should be adjacent; "Address" should be in a separate group with clear spacing.
- **Spacing as grouping**: Use white space (not just lines or borders) to indicate relationships. Related items need tighter spacing; unrelated groups need more separation.
- **Label proximity**: Labels should be closer to the input they describe than to adjacent inputs. Ambiguous label placement is a common source of confusion.
- **Action proximity**: Place action buttons close to the content they affect. A delete button should be near the item it deletes, not in a distant toolbar.
- **Card grouping**: Group related metrics or content into cards. Items within a card are perceived as a unit.

### Violation Examples

- A label positioned equidistant between two inputs -- the user cannot tell which field it belongs to.
- A "Save" button positioned far below the form content, separated by unrelated UI elements.
- Form fields with uniform spacing between every element, making it impossible to see logical groups.
- Related actions (Edit, Delete, Share) spread across different areas of the page.

### Web Implementation

```css
/* Good: Spacing creates visual groups */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px; /* Tight spacing within group */
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 12px; /* Spacing between fields in a section */
}

.form-section + .form-section {
  margin-top: 32px; /* Larger gap between sections */
}

/* Label stays close to its input, far from previous field */
.form-group label {
  margin-bottom: 4px;
}
```

---

## Law of Common Region

> Elements tend to be perceived into groups if they share an area with a clearly defined boundary.

### Core Principle

A visible boundary (border, background color, card surface) groups enclosed elements together, even if they are not close to each other. Common region is a stronger grouping cue than proximity alone.

### Application Tips

- **Cards as groups**: Use cards (with background, border, or shadow) to group related content. A card containing a user's avatar, name, and role immediately signals these elements belong together.
- **Section backgrounds**: Alternate background colors between page sections to create distinct regions.
- **Fieldsets in forms**: Use `<fieldset>` with a visible border or distinct background to group related form fields (e.g., "Billing Address" fields).
- **Toolbar regions**: Toolbars and action bars use a shared background to group their contained actions.
- **Avoid too many regions**: Too many nested boundaries create visual noise. Use common region selectively for meaningful groupings.

### Violation Examples

- Related items scattered across the page without a shared visual container.
- A settings page where related toggles have no grouping -- everything floats in a flat list.
- Form sections that look identical to each other with no visual separation.

### Web Implementation

```tsx
// Good: Fieldset with common region
function AddressFieldset({ legend, children }: {
  legend: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="form-fieldset">
      <legend className="fieldset-legend">{legend}</legend>
      <div className="fieldset-content">
        {children}
      </div>
    </fieldset>
  );
}
```

```css
.form-fieldset {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 24px;
  background: var(--color-surface-secondary);
}

.fieldset-legend {
  font-weight: 600;
  padding: 0 8px;
}
```

---

## Doherty Threshold

> Productivity soars when a computer and its users interact at a pace (<400ms) that ensures neither has to wait on the other.

### Core Principle

System response times under 400 milliseconds maintain the user's flow state and sense of direct manipulation. Above this threshold, the user's attention shifts from the task to the system's performance.

### Application Tips

- **Target < 400ms response**: Page transitions, search results, form validations, and filter updates should complete within 400ms.
- **Perceived performance**: When actual response time exceeds 400ms, use skeleton screens, optimistic updates, and progressive loading to maintain perceived speed.
- **Optimistic UI**: Apply changes to the UI immediately, then sync with the server in the background. Revert if the server call fails.
- **Skeleton screens**: Show content placeholders (skeleton loaders) instead of blank screens or spinners during loading.
- **Prefetch and preload**: Anticipate user actions and prefetch data. Preload the next page when the user hovers over a link.
- **Animation as distraction**: Short, purposeful animations (200-400ms) during transitions can mask loading time and maintain the sense of continuity.

### Violation Examples

- A filter that reloads the entire page, taking 2+ seconds, instead of updating content dynamically.
- A button click that shows a blank screen for 1+ seconds before the spinner even appears.
- Search results that take 3 seconds to appear with no intermediate feedback.
- Navigating between tabs that requires a full page reload each time.

### Web Implementation

```tsx
// Good: Skeleton screen for perceived performance
function UserCardSkeleton() {
  return (
    <div className="user-card skeleton" aria-hidden="true">
      <div className="skeleton-avatar" />
      <div className="skeleton-lines">
        <div className="skeleton-line skeleton-line--name" />
        <div className="skeleton-line skeleton-line--role" />
      </div>
    </div>
  );
}

function UserCard({ userId }: { userId: string }) {
  const { data: user, isLoading } = useQuery(['user', userId], () => fetchUser(userId));

  if (isLoading) return <UserCardSkeleton />;

  return (
    <div className="user-card">
      <img src={user.avatar} alt="" className="user-avatar" />
      <div>
        <h3>{user.name}</h3>
        <p>{user.role}</p>
      </div>
    </div>
  );
}
```

---

## Aesthetic-Usability Effect

> Users often perceive aesthetically pleasing design as design that is more usable.

### Core Principle

Beautiful interfaces are perceived as easier to use and more trustworthy, even when they have the same functionality as less attractive alternatives. Aesthetics create a positive emotional response that increases tolerance for minor usability issues.

### Application Tips

- **First impressions matter**: The initial visual impression strongly influences the user's perception of the entire product. Invest in a polished first screen.
- **Consistent visual quality**: Maintain the same level of visual polish across all screens, not just the landing page. A beautiful home page followed by a rough settings page breaks trust.
- **Typography and spacing**: Good typography and generous spacing alone can make an interface feel significantly more professional and usable.
- **Color harmony**: Use a cohesive color palette with intentional relationships between colors. Avoid clashing or arbitrary color choices.
- **Do not rely on aesthetics alone**: Aesthetics mask usability problems -- they do not fix them. A beautiful interface with broken functionality will eventually frustrate users. Use aesthetics to complement good usability, not replace it.

### Violation Examples

- A landing page with polished design that leads to a crude, unstyled dashboard.
- An interface that prioritizes visual novelty over basic usability (form fields hidden behind an animation).
- A beautiful but non-functional prototype presented as a finished product.

---

## Serial Position Effect

> Users have a propensity to best remember the first and last items in a series.

### Core Principle

Items at the beginning (primacy effect) and end (recency effect) of a list are remembered better than items in the middle. Place the most important items at these positions.

### Application Tips

- **Navigation bar ordering**: Place the most important navigation items first and last. Put less critical items in the middle.
- **Bottom navigation**: In bottom navigation bars (common on mobile web), place the primary action (Home) first and the user-related action (Profile) last. Supporting actions go in the middle.
- **Lists and menus**: Place the most important or most used items at the top and bottom of dropdown menus and lists.
- **Onboarding steps**: The first and last steps of an onboarding flow have the highest impact. Make the first step compelling and the last step memorable.
- **Content ordering**: In a feature list or comparison table, lead with the strongest differentiator and end with a compelling closer.

### Violation Examples

- The most important navigation item buried in the middle of a 7-item nav bar.
- An onboarding flow that starts with a boring step (terms and conditions) and ends with a mundane one (notification preferences).
- A pricing comparison that puts the key differentiating feature in the middle of a long feature list.

### Web Implementation

```tsx
// Good: Important items at first and last positions in nav
function BottomNav({ items }: { items: NavItem[] }) {
  // items[0] = Home (primary), items[last] = Profile (personal)
  // Middle items = secondary features
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className={`nav-item ${item.active ? 'nav-item--active' : ''}`}
          aria-current={item.active ? 'page' : undefined}
        >
          <span className="nav-icon" aria-hidden="true">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
```

---

## Goal-Gradient Effect

> The tendency to approach a goal increases with proximity to the goal.

### Core Principle

As users get closer to completing a task, their motivation accelerates. Make progress visible and show users how close they are to the finish line.

### Application Tips

- **Progress bars**: Show explicit progress toward completion. Users who see they are 80% done are more motivated to finish than users who see no progress indicator.
- **Pre-filled progress**: Starting a progress bar at a small non-zero value (e.g., "1 of 5 steps complete -- you've already started!") leverages the effect by making users feel they have already invested effort.
- **Step indicators**: Show "Step 3 of 4" rather than just "Step 3." The denominator gives context for how close completion is.
- **Reward milestones**: Celebrate intermediate milestones to sustain motivation through longer processes.
- **Reduce friction at the end**: As users approach completion, remove any unnecessary obstacles. The final step should be the easiest.

### Violation Examples

- A multi-step form with no indication of total steps -- users cannot judge how close they are to finishing.
- A loyalty program that shows points earned but not points remaining to the next reward.
- An onboarding process where the final step is the most complicated (uploading documents, verifying identity).
- A progress bar that jumps unpredictably (0% to 50% to 52% to 98%) giving no reliable sense of progress.

### Web Implementation

```tsx
// Good: Step progress with goal visibility
function StepProgress({ currentStep, totalSteps, stepLabels }: {
  currentStep: number;
  totalSteps: number;
  stepLabels: string[];
}) {
  return (
    <div className="step-progress" role="navigation" aria-label="Form progress">
      <div className="step-indicators">
        {stepLabels.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <div
              key={label}
              className={`step ${isCompleted ? 'step--completed' : ''} ${isCurrent ? 'step--current' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span className="step-number">
                {isCompleted ? '\u2713' : stepNumber}
              </span>
              <span className="step-label">{label}</span>
            </div>
          );
        })}
      </div>
      <p className="step-summary" aria-live="polite">
        Step {currentStep} of {totalSteps}
        {currentStep === totalSteps && ' -- Almost done!'}
      </p>
    </div>
  );
}
```

---

## Quick Reference Table

| Law | Key Takeaway | Common Violation |
|-----|-------------|------------------|
| **Fitts's Law** | Big targets, close placement | Tiny buttons, distant actions |
| **Hick's Law** | Fewer choices, faster decisions | 15+ nav items, no grouping |
| **Jakob's Law** | Follow conventions | Reinventing standard patterns |
| **Miller's Law** | Chunk into 7 plus or minus 2 | Long flat lists, no grouping |
| **Peak-End Rule** | Nail the peak and the ending | Anticlimatic completion screens |
| **Zeigarnik Effect** | Show incomplete = motivate | No progress indicators |
| **Law of Proximity** | Close = related | Ambiguous label placement |
| **Law of Common Region** | Boundaries group elements | No visual containers for groups |
| **Doherty Threshold** | Under 400ms response | Slow page loads, no feedback |
| **Aesthetic-Usability** | Beautiful = perceived usable | Inconsistent polish across pages |
| **Serial Position** | First and last are remembered | Important items buried in middle |
| **Goal-Gradient** | Closer to goal = more motivated | No progress toward completion |
