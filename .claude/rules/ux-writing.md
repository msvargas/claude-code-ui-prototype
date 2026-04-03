---
paths:
  - "app/**/*.tsx"
---

# UX Writing Rules

## Button Labels

Use **specific verb + object**. Never generic labels:

| Bad | Good |
|-----|------|
| OK | Save Changes |
| Submit | Create Account |
| Yes / No | Delete Task / Keep Task |
| Click Here | View Dashboard |
| Cancel | Discard Draft |

For destructive actions: use the destructive verb ("Delete", "Remove", "Revoke"), never euphemisms.

## Error Messages

Follow the formula: **What happened + Why + How to fix**

```
Bad:  "Error 422"
Bad:  "Something went wrong"
Good: "Couldn't save — the title is required. Add a title and try again."
Good: "Connection lost. Your changes are saved locally and will sync when you're back online."
```

- Place errors adjacent to the problem (below the field, not in a toast)
- Use `role="alert"` or `aria-live="assertive"` for dynamic errors
- Never blame the user ("Invalid input" → "Email needs an @ symbol")

## Empty States

Follow the pattern: **Acknowledge + Value + Action**

```
Acknowledge: "No tasks yet"
Value:       "Tasks help you organize your work and track progress"
Action:      [Create your first task] (button)
```

Never leave a blank area without explanation. Every empty list, table, and content area needs this.

## Loading Messages

Be specific, not generic:

| Bad | Good |
|-----|------|
| Loading... | Loading your dashboard... |
| Please wait | Saving your changes... |
| Processing | Analyzing 3 files... |

For long operations: show progress ("Uploading 2 of 5 files...")

## Confirmation Dialogs

Name the action and show consequences:

```
Title:   "Delete 'Project Alpha'?"
Body:    "This will permanently remove the project and all 12 tasks. This can't be undone."
Actions: [Cancel] [Delete Project]  ← destructive button is specific
```

Never: "Are you sure?" with "Yes / No" buttons.

## Terminology Consistency

Pick ONE term for each concept and enforce it everywhere:

| Concept | Pick One | Not |
|---------|----------|-----|
| Remove an item | Delete | Remove, Erase, Trash, Destroy |
| Undo a change | Undo | Revert, Roll Back, Restore |
| A collection | List | Collection, Set, Group, Catalog |

Document chosen terms in the design system. Search-and-replace violations.

## Microcopy

- Placeholder text: show format example ("jane@example.com"), not instruction ("Enter your email")
- Help text: below the field in muted text, not in tooltips
- Character counts: show remaining, not total ("23 characters left")
- Timestamps: relative for recent ("2 min ago"), absolute for old ("Mar 15, 2026")

## Voice vs Tone

- **Voice** = consistent personality (professional, friendly, direct) — never changes
- **Tone** = adapts to moment (celebratory on success, empathetic on error, neutral on routine)

## Avoid

- Exclamation marks in errors or warnings
- ALL CAPS for anything except tiny labels/badges
- Jargon, technical terms, or internal naming in user-facing text
- Humor in error states (frustration + jokes = worse experience)
- "Please" before every action — one "please" per flow is enough
