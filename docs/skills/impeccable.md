# Impeccable — Design Steering Skills

**Source:** [impeccable.style](https://impeccable.style/) · GitHub: [pbakaus/impeccable](https://github.com/pbakaus/impeccable)

Impeccable is a collection of 21 Claude Code skills for steering design quality. Each command refines a specific dimension of your UI — from typography to motion to accessibility.

## Commands

| Command | Purpose |
|---------|---------|
| `/audit` | Full design audit: scores the UI against quality standards, lists issues by severity |
| `/critique` | Detailed critique with actionable fixes per component |
| `/polish` | Refine visual details — spacing, radius, shadows, micro-interactions |
| `/normalize` | Enforce visual consistency (tokens, spacing rhythm, type scale) |
| `/colorize` | Analyze color palette, check contrast, suggest improvements |
| `/typeset` | Typography review: hierarchy, line-height, font pairing |
| `/animate` | Motion design review: timing, easing, purpose of each animation |
| `/adapt` | Responsive design check: breakpoints, fluid spacing, viewport handling |
| `/harden` | Accessibility hardening: ARIA, keyboard nav, color contrast, focus |
| `/frontend-design` | Full frontend design skill (foundation, extended by Impeccable) |
| `/bolder` | Make the design more distinctive and opinionated |
| `/quieter` | Reduce visual noise and unnecessary decoration |
| `/delight` | Add micro-interactions and moments of joy |
| `/distill` | Simplify and clarify — cut what doesn't earn its place |
| `/clarify` | Improve information architecture and content hierarchy |
| `/optimize` | Performance optimization for frontend code |
| `/onboard` | Onboarding flow design evaluation |
| `/overdrive` | Maximum design intensity — push quality to the limit |
| `/extract` | Extract reusable design tokens and patterns from existing UI |
| `/arrange` | Layout and spatial composition review |
| `/teach-impeccable` | Learn the Impeccable conventions and philosophy |

## Reference Files

Impeccable ships 7 reference documents used internally by the skills:

| Reference | Content |
|-----------|---------|
| `typography` | Type scale, hierarchy, font pairing strategy |
| `color-and-contrast` | Palette construction, contrast ratios, semantic color |
| `spatial-design` | Spacing rhythm, layout grids, density |
| `motion-design` | Animation principles, timing, easing, reduced motion |
| `interaction-design` | Hover/focus/active states, feedback patterns |
| `responsive-design` | Breakpoints, fluid sizing, adaptive layout |
| `ux-writing` | Microcopy, labels, error messages, tone |

## Typical Workflow

```
1. /audit          → Baseline: what's broken and how badly?
2. /critique       → Get specific fixes per problem area
3. Fix issues
4. /polish         → Final visual refinements
5. /harden         → Accessibility pass
```

## Quick Steering

Use single-dimension commands when you know the problem:

```
Too bland?     → /bolder
Too noisy?     → /quieter
Boring motion? → /animate
Font issues?   → /typeset
Color weak?    → /colorize
No delight?    → /delight
```

## Usage in This Project

Works on any component or route in the project. Example:

```
/audit app/routes/ui-ux/index.tsx
/critique app/components/mac-window/MacWindow.tsx
/harden app/components/sidebar/Sidebar.tsx
```
