# Rules Reference (`.claude/rules/`)

19 path-scoped rules organized in 4 subfolders. Auto-load based on file type — only relevant rules load per edit, no token waste on non-matching work.

## `design/` — Visual design standards (7 rules)

Scope: `app/**/*.{tsx,ts,scss,css}`

| Rule | Covers |
|------|--------|
| `typography.md` | Type scale, font pairing, fluid type, line height, OpenType |
| `color.md` | OKLCH, palette structure, 60-30-10, tinted neutrals, dark mode |
| `spacing.md` | 4pt grid, gap over margins, hierarchy, optical adjustments |
| `interaction-states.md` | 8 states, focus rings, forms, touch targets, empty states |
| `motion.md` | Duration system, easing tokens, compositor-only, reduced motion |
| `ux-writing.md` | Button labels, error formula, empty states, terminology (`.tsx` only) |
| `accessibility.md` | WCAG AA, keyboard nav, ARIA, color independence, zoom |

## `typescript/` — TypeScript coding standards (5 rules)

Scope: `**/*.{ts,tsx,js,jsx}`

| Rule | Covers |
|------|--------|
| `coding-style.md` | Strict types, no `any`, React props, immutability, error handling |
| `testing.md` | Playwright for E2E |
| `patterns.md` | ApiResponse<T>, custom hooks, repository pattern |
| `hooks.md` | Prettier, tsc typecheck, console.log hooks |
| `security.md` | No hardcoded secrets, `process.env`, security-reviewer agent |

## `web/` — Web frontend standards (6 rules)

Scope: `app/**/*.{tsx,ts,scss,css}`

| Rule | Covers |
|------|--------|
| `coding-style.md` | CSS custom properties, compositor-only animations, semantic HTML |
| `performance.md` | Core Web Vitals targets, bundle budgets, image/font optimization |
| `security.md` | CSP, XSS prevention, HTTPS headers, form protection |
| `design-quality.md` | Anti-template policy, required design qualities, style directions |
| `patterns.md` | Compound components, state management, URL as state, data fetching |
| `hooks.md` | Recommended hooks for format, lint, typecheck |

## `scss/` — SCSS conventions (1 rule)

Scope: `**/*.scss`, `**/*.module.scss`

| Rule | Covers |
|------|--------|
| `conventions.md` | Nesting depth, `@use` over `@import`, CSS Modules camelCase naming, no hardcoded colors, breakpoint mixins |

**Stylelint** (`npx stylelint "app/**/*.scss"`) enforces SCSS rules automatically. A PostToolUse hook runs it after every `.scss` edit.
