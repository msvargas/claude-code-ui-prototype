# Design: Apply TypeScript Rules, Web Rules, SCSS Conventions & Stylelint

**Date:** 2026-04-03
**Status:** Draft

---

## Context

The project uses React 19 + TypeScript + SCSS Modules + CSS custom properties (tokens.css). The user has comprehensive global Claude rules for TypeScript (`~/.claude/rules/typescript/`, 5 files) and web (`~/.claude/rules/web/`, 6 files), but none are applied at the project level. The existing 7 design-system rules in `.claude/rules/` are loose (not in subfolders). There are no SCSS-specific rules anywhere, and no linting/formatting tooling for SCSS is installed.

**Goal:** Organize all rules into clean subfolders, copy global TypeScript + web rules into the project, create new SCSS conventions, and install stylelint with a PostToolUse hook.

---

## Design

### 1. Reorganize `.claude/rules/` into Subfolders

**Current state:** 7 design rule files sit directly in `.claude/rules/`.

**Target structure:**

```
.claude/rules/
├── design/                          # Moved from root (7 existing files)
│   ├── accessibility.md
│   ├── color.md
│   ├── interaction-states.md
│   ├── motion.md
│   ├── spacing.md
│   ├── typography.md
│   └── ux-writing.md
├── typescript/                      # Copied from ~/.claude/rules/typescript/
│   ├── coding-style.md
│   ├── testing.md
│   ├── patterns.md
│   ├── hooks.md
│   └── security.md
├── web/                             # Copied from ~/.claude/rules/web/
│   ├── coding-style.md
│   ├── performance.md
│   ├── security.md
│   ├── design-quality.md
│   ├── patterns.md
│   └── hooks.md
└── scss/                            # New — SCSS-specific conventions
    └── conventions.md
```

**Path-scoped globs** in frontmatter remain unchanged — they already target `app/**/*.{tsx,ts,scss,css}` etc. Moving files into subfolders doesn't affect glob resolution.

### 2. TypeScript Rules (copy from global)

Copy all 5 files from `~/.claude/rules/typescript/` into `.claude/rules/typescript/`:

| File | Covers |
|------|--------|
| `coding-style.md` | Strict types, no `any`, React props, immutability, error handling, Zod validation |
| `testing.md` | Playwright for E2E |
| `patterns.md` | ApiResponse<T>, custom hooks, repository pattern |
| `hooks.md` | Prettier format, tsc typecheck, console.log warning hooks |
| `security.md` | No hardcoded secrets, `process.env`, security-reviewer agent |

### 3. Web Rules (copy from global)

Copy 6 files from `~/.claude/rules/web/` into `.claude/rules/web/`:

| File | Covers |
|------|--------|
| `coding-style.md` | CSS custom properties, compositor-only animations, semantic HTML, naming |
| `performance.md` | Core Web Vitals targets, bundle budgets, image/font optimization |
| `security.md` | CSP, XSS prevention, HTTPS headers, form protection |
| `design-quality.md` | Anti-template policy, required design qualities, style directions |
| `patterns.md` | Compound components, state management, URL as state, data fetching |
| `hooks.md` | Recommended hooks for format, lint, typecheck, CSS lint |

### 4. New SCSS Conventions Rule

Create `.claude/rules/scss/conventions.md` scoped to `**/*.scss`, `**/*.module.scss`.

**Content covers:**

- **Nesting:** Max 3 levels. Use `&` for pseudo-classes/elements and state modifiers only.
- **`@use` over `@import`:** Always `@use` with namespaces. `@import` is deprecated.
- **Variables vs Custom Properties:** SCSS variables (`$var`) for compile-time only (breakpoints, math, maps). CSS custom properties (`var(--token)`) for all runtime values — `tokens.css` is the single source of truth.
- **Mixins & Functions:** kebab-case names. Co-locate in `app/styles/_mixins.scss` if shared across 3+ files. Inline if used once.
- **CSS Modules conventions:** camelCase class references in TSX (`styles.menuBar`), kebab-case in SCSS (`.menu-bar`). No `:global` unless wrapping third-party styles.
- **Selectors:** No ID selectors. No `!important`. No bare element selectors outside resets. No deeply qualified selectors (`.a .b .c .d`).
- **File structure:** Co-located `.module.scss` next to component. No `_partials` imports from distant directories.
- **Responsive:** Use `@use`-based breakpoint mixins. Never hardcode `@media` pixel values.
- **Colors:** Always reference CSS custom properties from tokens.css. Never hardcode hex/rgb/oklch in SCSS files.

### 5. Stylelint Installation & Hook

**Dependencies:**
```
stylelint
stylelint-config-standard-scss
```

**`.stylelintrc.json`:**
```json
{
  "extends": ["stylelint-config-standard-scss"],
  "rules": {
    "max-nesting-depth": 3,
    "selector-max-id": 0,
    "declaration-no-important": true,
    "selector-max-compound-selectors": 4,
    "scss/at-import-no-partial-leading-underscore": true,
    "scss/dollar-variable-pattern": "^[a-z][a-z0-9]*(-[a-z0-9]+)*$",
    "scss/at-mixin-pattern": "^[a-z][a-z0-9]*(-[a-z0-9]+)*$",
    "color-named": "never",
    "color-no-hex": true
  }
}
```

Key rules:
- `max-nesting-depth: 3` — enforces the SCSS convention
- `selector-max-id: 0` — no ID selectors
- `declaration-no-important: true` — no `!important`
- `color-no-hex: true` — forces use of CSS custom properties (tokens)

**Project-level hook** in `.claude/settings.json`:
```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "command": "npx stylelint --fix \"$FILE_PATH\" 2>/dev/null || true",
        "description": "Lint and auto-fix SCSS files after edits"
      }
    ]
  }
}
```

The `2>/dev/null || true` ensures non-SCSS files don't error out.

---

## Verification

1. `npm run build` — must pass after all changes
2. `npx stylelint "app/**/*.scss"` — should run clean on existing files (or show fixable warnings)
3. Verify rules load: create a test `.scss` file with an ID selector → Claude should flag it via the SCSS rule
4. Verify hook fires: edit any `.module.scss` → stylelint should auto-fix

---

## Out of Scope

- ESLint / Prettier installation (not requested)
- Modifying existing SCSS files to comply with new rules (separate task)
- Copying `common/` rules (already load globally)
