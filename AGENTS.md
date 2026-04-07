# UI Prototype — Interactive Layout

macOS-native proto env. Template for UI components + full app layouts inside simulated desktop.

## First Time Setup

**Before writing any code**, run design system setup:

```bash
npm install
npm run setup:design   # choose token prefix + design system (one-time)
npm run dev
```

`setup:design` asks:
1. CSS token prefix (e.g. `--myapp-`, `--ds-`)
2. Design system from [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (58 options) — or skip, fill `DESIGN.md` manually

After setup: fill token values in `app/styles/tokens.css`, read [INSTRUCTIONS.md](INSTRUCTIONS.md).

## Quick Start

```bash
npm install          # Installs deps + lefthook git hooks
npm run dev          # Dev server at http://localhost:6173
npm run build        # Production build
npm run validate     # Full check: typecheck + lint
```

## Required Plugins

Plugins not auto-installed — each member run once:

```bash
# Core (required)
/install figma@claude-plugins-official
/install playwright@claude-plugins-official
/install context7@claude-plugins-official

# Recommended
/install superpowers@claude-plugins-official
/install code-review@claude-plugins-official
/install everything-claude-code@everything-claude-code
```

## Stack

- React Router 7.14 (framework mode, file-based routing via `@react-router/fs-routes`)
- Vite 8.0 (Rolldown)
- React 19 + TypeScript strict
- **React Compiler** (`babel-plugin-react-compiler` via `@rolldown/plugin-babel`)
- SCSS Modules + CSS custom properties (tokens in `app/styles/tokens.css`)
- `react-icons/lu` (Lucide) for icons, `react-icons/fa` for Apple icon

## React Compiler

React Compiler **enabled project-wide**. Auto-memoizes components + hooks at build time — no manual `useMemo`, `useCallback`, `React.memo` needed.

**Coding rules enforced by the compiler:**

- Never mutate props, state, or derived values during render
- Never call hooks conditionally or inside loops
- Side effects only in `useEffect` or event handlers

Component violates [Rules of React](https://react.dev/reference/rules) → compiler skips safely, emits warning. Opt out: add `"use no memo"` as first line.

**Do not add manual memoization** (`useMemo`, `useCallback`, `React.memo`) to new components — compiler makes redundant, adds noise.

## Two Layouts

| Layout | Route | Purpose |
|--------|-------|---------|
| **macOS Desktop** | `/` | Menu bar + resizable window + swatch bar. Prototypes render inside the window via `<Outlet/>` |
| **Control Panel** | `/ui-ux` | Fullscreen sidebar + content area. Components/prototypes listed in sidebar |

**Navigation:** Apple icon in menu bar → `/ui-ux`. "Windowed App Simulator" in sidebar → `/`.

@docs/routing.md

## Conventions

- SCSS Modules (`.module.scss`) co-located with components and routes
- Use CSS custom properties from `tokens.css` — never hardcode colors, spacing, or sizes
- Icons from `react-icons/lu` (Lucide set) — no emoji icons in UI
- Semantic HTML with aria labels
- Respect `prefers-reduced-motion`
- File routes use folder organization for complex routes, flat files for simple leaf routes

---

## Rules (`.claude/rules/`)

19 path-scoped rules, 4 subfolders, auto-load by file type: `design/` (7), `typescript/` (5), `web/` (6), `scss/` (1). Ref: `docs/rules.md`.

@docs/rules.md

Rules → **how to make it look good + write correctly**. Skills (`/audit`, `/critique`) → **how to evaluate** what was built.

---

## Development Workflow: Plan → TDD → Execute

Follow for every new feature or component:

### 1. Optimize the Prompt

Before starting, use `/prompt-optimizer`. Maps intent to right skills, commands, workflow stages.

### 2. Plan First

Any non-trivial feature:

```
/plan <feature description>
```

Creates structured plan with phases, risks, dependencies. Review + approve before coding.

### 3. TDD: Test-Driven Development

**Mandatory all new components + features.** Use `/tdd`:

```
RED   → Write a failing test first
GREEN → Write minimal code to pass the test
IMPROVE → Refactor while tests stay green
```

### 4. Build with Design Agents

4 specialized agents, automate design workflow:

```
1. @design-advisor   → Pre-build: design direction, palette, typography
2. Build component   → SCSS Modules + tokens + semantic HTML (rules auto-load)
3. @design-reviewer  → Post-build: score against NNg, Laws of UX, WCAG
4. @design-polisher  → Polish: fix alignment, spacing, typography, motion
5. @accessibility-hardener → Harden: WCAG audit, edge cases, responsive
```

### 5. Verify

After implementation:
- `npm run validate` — must pass (typecheck + lint)
- `npm run build` — must pass
- Visual check via Claude Preview (test both dark/light mode and mobile)
- Run `/project-audit` to verify config integrity

### 6. Git Workflow

Follow [CONTRIBUTING.md](CONTRIBUTING.md) for branching + commits:
- Use **gitflow branches**: `feature/`, `enhancement/`, `fix/`, `bugfix/`, `hotfix/`, `release/`, `migration/`, `revert-` (see [CONTRIBUTING.md](CONTRIBUTING.md) for full reference)
- Use **worktrees** for parallel feature work: `/worktree` in Claude Code or `git worktree add`
- **Lefthook** pre-commit hooks run automatically (typecheck + oxlint + stylelint)
- **Never use `--no-verify`** — it's blocked by Claude Code hooks

### Full Flow Diagram

```
User Request
  │
  ├─ /prompt-optimizer → Refine request, map to skills
  ├─ /plan → Architecture + phases (if non-trivial)
  │
  ├─ For each component/feature:
  │   ├─ @design-advisor → Design brief (direction, tokens, states)
  │   ├─ /tdd → Write failing test (RED)
  │   ├─ Build → Minimal code to pass (GREEN), refactor (IMPROVE)
  │   ├─ @design-reviewer → Score & evaluate (read-only)
  │   ├─ @design-polisher → Fix refinements (writes code)
  │   └─ @accessibility-hardener → WCAG + edge cases (writes code)
  │
  └─ /project-audit → Verify config → commit
```

---

## Agents (`.claude/agents/`)

4 specialized design agents orchestrate skills into automated workflows:

| Agent | Phase | Skills Loaded | Access | Trigger |
|-------|-------|---------------|--------|---------|
| `@design-advisor` | Pre-build | design-heuristics, frontend-design, interface-design | Read-only | Before building any UI component |
| `@design-reviewer` | Post-build | critique, audit, ui-ux-reviewer, design-heuristics | Read-only | After building, quality eval |
| `@design-polisher` | Polish | polish, normalize, typeset, arrange, colorize, animate, emil-design-eng | **Write** | UI works, needs polish |
| `@accessibility-hardener` | Harden | wcag-audit-patterns, harden, fixing-accessibility, fixing-motion-performance, adapt | **Write** | Before shipping, WCAG + edge cases |

Invoke: `@agent-name` in prompt. E.g.: `@design-reviewer review the task card component`.

---

## Skills (`.agents/skills/` → `.claude/skills/`)

Full ref: `docs/skills/README.md`

@docs/skills/README.md

### Symlink Convention (IMPORTANT)

**Never create skill dirs directly in `.claude/skills/`.** Always:

```bash
# 1. Install content to .agents/skills/
cp -r /path/to/skill .agents/skills/<skill-name>

# 2. Create symlink in .claude/skills/
cd .claude/skills
ln -s ../../.agents/skills/<skill-name> <skill-name>
```

`.claude/skills/` = **symlinks only**. Real content in `.agents/skills/`.

---

## Troubleshooting

**`node: command not found` con NVM + zsh** — Claude Code usa shell no-interactivo, solo sourcea `~/.zshenv`, no `~/.zshrc`. NVM en `.zshrc` → `node`/`npm` no disponibles.

Solución: [docs/troubleshooting-node-nvm-zsh.md](docs/troubleshooting-node-nvm-zsh.md)

---

## Layout & Component Conventions

**Mandatory:** Use `_desktop` layout. No fullscreen routes.

```
✅ CORRECT:   app/routes/_desktop.my-feature.tsx   → renders INSIDE MacWindow
❌ WRONG:     app/routes/my-feature.tsx             → fullscreen route, no layout
```

Every new component, 4-step process:
1. Create in `app/components/<name>/` (co-locate `.tsx` + `.module.scss`)
2. Register in sidebar: `app/components/sidebar/Sidebar.tsx`
3. Create preview route: `app/routes/ui-ux.components.<name>/route.tsx` (canonical: `ui-ux.components.task-card/`)
4. If interactive on desktop: `app/routes/_desktop.<name>.tsx`

Control Panel (`/ui-ux`) must list ALL components.

See [INSTRUCTIONS.md](INSTRUCTIONS.md) for workflow, design tokens (`--proto-*`), DESIGN.md ref.