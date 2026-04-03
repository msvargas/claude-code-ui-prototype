# Emil Design Engineering Skill

**Source:** [emilkowal.ski/skill](https://emilkowal.ski/skill) · GitHub: [emilkowalski/skill](https://github.com/emilkowalski/skill)  
**Course:** [animations.dev](https://animations.dev/)

A skill that encodes Emil Kowalski's philosophy on UI polish, component design, animation decisions, and the invisible details that make software feel great. Emil is one of the most-referenced design engineers in the web community, known for his work on Sonner, Vaul, and exquisite animation craft.

## Core Philosophy

### Taste is trained, not innate

Good taste is a trained instinct — the ability to recognize what elevates. Develop it by surrounding yourself with great work, thinking deeply about why something feels good, and practicing.

> "All those unseen details combine to produce something that's just stunning, like a thousand barely audible voices all singing in tune." — Paul Graham

### Unseen details compound

Most details users never consciously notice. That is the point. When a feature functions exactly as assumed, users proceed without friction — that is the goal.

## Key Principles

### 1. Timing is everything in animation

- Durations that feel right: **150–300ms** for micro-interactions, **400–600ms** for transitions
- Easing: always ease out for entering elements (`cubic-bezier(0.16, 1, 0.3, 1)`)
- Overshoot sparingly — playful but not cartoonish
- Exit animations are often faster than entrances

### 2. Interaction feedback must be immediate

- Visual response within **100ms** of user action
- Use optimistic UI — show the result before confirming with the server
- Loading states should feel like progress, not waiting

### 3. Details that compound into delight

- Hover states that anticipate intent
- Smooth focus rings that move with keyboard navigation
- Drag-and-drop with momentum and snap
- Toasts that stack and dismiss naturally (Sonner-style)
- Drawers that respect inertia (Vaul-style)

### 4. Motion communicates hierarchy

- Elements that appear together should animate together
- Stagger related items subtly (20–50ms between items)
- Don't animate everything — reserve motion for what matters

## How to Use

```
/emil-design-eng
```

Then ask questions about:
- Whether an animation approach is correct
- How to make an interaction feel more natural
- Whether a component detail is worth the effort
- How to handle specific UI edge cases (empty states, loading, errors)

**Example prompts:**
```
Emil, is 200ms the right duration for this dropdown?
Emil, how should the toast dismiss when the user drags it?
Emil, should I stagger these list items?
Emil, the focus ring on this button feels wrong — what should I fix?
```

## Design Engineering Mindset

Emil's approach: code and design are inseparable. The best design decisions are made at implementation time — in the component, not in Figma.

Key habits:
- Always build it, don't just design it
- Test on real devices — phone in your hand
- Record interactions at 120fps and watch frame-by-frame
- Study animations you admire and reverse-engineer the timing

## Reference Projects

- **[Sonner](https://sonner.emilkowal.ski/)** — Toast notifications with stacking and swipe-to-dismiss
- **[Vaul](https://vaul.emilkowal.ski/)** — Drawer with native-feel physics
- **[animations.dev](https://animations.dev/)** — Emil's full course on animation engineering
