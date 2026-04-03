---
name: design-heuristics
description: UX heuristics, cognitive laws, and design decision-making checklist. Use when building, reviewing, or critiquing UI components. Combines Nielsen's 10, Laws of UX, cognitive biases, and AI-era principles into a single evaluative reference.
---

# Design Heuristics

Quick-reference for design decision-making. Use during prototyping to evaluate and improve UI quality.

## When to Use

- Before implementing a new component — scan relevant heuristics
- After building — run the Quick Diagnostic checklist
- During review — score against Nielsen's 10 with severity ratings
- When stuck on a design decision — check the Decision Heuristics

## Nielsen's 10 Usability Heuristics

| # | Heuristic | Check | Severity if Violated |
|---|-----------|-------|---------------------|
| 1 | **Visibility of System Status** | Does the UI show loading, saving, processing states? | 3-4 |
| 2 | **Match Between System and Real World** | Are labels and icons familiar to users, not dev jargon? | 2-3 |
| 3 | **User Control and Freedom** | Can users undo, cancel, go back easily? | 3-4 |
| 4 | **Consistency and Standards** | Do similar things look and behave the same way? | 2-3 |
| 5 | **Error Prevention** | Are destructive actions guarded? Are defaults safe? | 3-4 |
| 6 | **Recognition Over Recall** | Are options visible rather than requiring memory? | 2-3 |
| 7 | **Flexibility and Efficiency** | Are there shortcuts for power users? | 1-2 |
| 8 | **Aesthetic and Minimalist Design** | Does every element earn its place? | 2 |
| 9 | **Help Users Recover from Errors** | Are error messages clear, specific, and actionable? | 3-4 |
| 10 | **Help and Documentation** | Is contextual help available for complex features? | 1-2 |

**Severity Scale:** 0 = Not a problem. 1 = Cosmetic. 2 = Minor. 3 = Major. **4 = Catastrophe — fix immediately.**

## Laws of UX (Top 15 for Prototyping)

| Law | Rule of Thumb | Apply When |
|-----|---------------|------------|
| **Fitts's Law** | Big targets, close to action. Min 44×44px touch. | Buttons, CTAs, nav items |
| **Hick's Law** | Fewer choices = faster decisions. | Menus, settings, onboarding |
| **Jakob's Law** | Follow conventions users already know. | Layout, navigation, forms |
| **Miller's Law** | Group items in 5-9 chunks max. | Lists, nav items, dashboards |
| **Doherty Threshold** | Response < 400ms feels instant. | Loading, transitions, interactions |
| **Von Restorff Effect** | The different item gets remembered. | CTAs, pricing highlights, alerts |
| **Serial Position Effect** | First and last items are remembered best. | Nav order, list content |
| **Peak-End Rule** | Users judge by the peak moment and the ending. | Checkout, onboarding completion |
| **Goal-Gradient Effect** | Show progress — motivation increases near finish. | Multi-step forms, progress bars |
| **Zeigarnik Effect** | Incomplete tasks stick in memory. | Onboarding checklists, save states |
| **Law of Proximity** | Close things feel related. | Form groups, card layouts |
| **Law of Similarity** | Similar-looking things feel grouped. | Tags, categories, status badges |
| **Law of Common Region** | Borders/backgrounds group elements. | Cards, sections, toolbars |
| **Aesthetic-Usability Effect** | Beautiful = perceived as more usable. | Visual polish, consistency |
| **Tesler's Law** | Some complexity can't be removed — move it to the system. | Feature simplification |

## Cognitive Biases in UI

| Bias | Exploit Ethically | Avoid |
|------|-------------------|-------|
| **Anchoring** | Show premium option first to frame value | Misleading price comparisons |
| **Loss Aversion** | "Don't miss out" > "You'll get" | Fear-based dark patterns |
| **Social Proof** | Show usage stats, reviews, testimonials | Fake metrics |
| **Choice Overload** | Limit to 5-7 options, use filters | Dumping all options on one screen |
| **Status Quo Bias** | Safe defaults, incremental changes | Forcing workflow changes |
| **Framing Effect** | "95% success" > "5% failure" | Manipulative framing |
| **Sunk Cost** | Show progress to encourage completion | Trapping users in flows |
| **Decoy Effect** | Pricing tiers with strategic positioning | Deceptive pricing |

## Decision Heuristics (from the article)

Quick rules when stuck on a design choice:

1. **Jakob's Law** — When in doubt, do what users already know
2. **MAYA** — Most Advanced Yet Acceptable — innovate within comfort zone
3. **Don't Make Me Think** — If it needs explanation, simplify it
4. **Miller's Law** — Reduce to 7±2 items or chunk it
5. **Default or Design** — Use existing patterns unless custom UI adds clear value
6. **Tesler's Law** — Can't eliminate complexity? Hide it from the user
7. **Emphasize by De-emphasizing** — Reduce noise to highlight signal
8. **Doherty Threshold** — Under 400ms or show a loading state
9. **Pareto** — Focus on the 20% that covers 80% of use cases
10. **Occam's Razor** — Simplest solution that works wins

## AI-Era Additions (Microsoft HAX + UX of AI)

When prototyping AI-powered interfaces:

| Principle | Guidance |
|-----------|----------|
| **Show confidence levels** | Use visual indicators for AI certainty |
| **Support correction** | Make it easy to edit/reject AI output |
| **Balance automation + control** | Let users toggle AI assistance level |
| **Avoid anthropomorphizing** | Say "processing" not "thinking" |
| **Scope when uncertain** | Gracefully degrade, don't guess |
| **Remember context** | Maintain short-term memory of interactions |
| **Set expectations early** | Show what the AI can and can't do |

## Quick Diagnostic (10-Point Audit)

Run this checklist on any component before considering it done:

- [ ] Can a new user figure out what to do without instructions?
- [ ] Are all interactive elements obviously clickable (cursor, hover state)?
- [ ] Is there visible feedback for every action (click, submit, error)?
- [ ] Can the user undo or go back from any state?
- [ ] Is the text readable? (16px+ body, 4.5:1 contrast, 65-75 char line length)
- [ ] Are touch targets at least 44×44px?
- [ ] Does it work with keyboard only? (tab order, focus rings)
- [ ] Are loading states handled? (skeleton, spinner, or progress)
- [ ] Does `prefers-reduced-motion` disable animations?
- [ ] Would a first-time user know where they are and how to get back?

## Krug's Trunk Test

On any screen, a user should be able to answer:

1. What site/app is this?
2. What page am I on?
3. What are the major sections?
4. What can I do here?
5. Where am I in the structure?
6. How can I search?

If any answer is unclear → fix the navigation and hierarchy.

## Sources

- [Nielsen's 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) (NN/g, updated 2024)
- [Laws of UX](https://lawsofux.com/) (Jon Yablonski)
- [Microsoft HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) (18 AI interaction guidelines)
- [UX of AI](https://uxofai.com/) (16 AI design principles)
- [Google PAIR Guidebook](https://pair.withgoogle.com/guidebook/)
- [Don't Make Me Think](https://sensible.com/dont-make-me-think/) (Steve Krug)
- [The Design of Everyday Things](https://www.nngroup.com/books/design-everyday-things-revised/) (Don Norman)
