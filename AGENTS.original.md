# UI Prototype — Interactive Layout

Interactive prototyping environment with macOS-native aesthetics. Use this template to prototype UI components and full app layouts inside a simulated desktop experience.

## First Time Setup

**Before writing any code**, run the design system setup:

```bash
npm install
npm run setup:design   # choose token prefix + design system (one-time)
npm run dev
```

`setup:design` asks for:
1. Your CSS token prefix (e.g. `--myapp-`, `--ds-`)
2. A design system from [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (58 options) — or skip to fill `DESIGN.md` manually

After setup: fill in token values in `app/styles/tokens.css`, then read [INSTRUCTIONS.md](INSTRUCTIONS.md).

## Quick Start

```bash
npm install          # Installs deps + lefthook git hooks
npm run dev          # Dev server at http://localhost:6173
npm run build        # Production build
npm run validate     # Full check: typecheck + lint
```

## Required Plugins

Plugins can't be auto-installed — each team member must run these once:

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

The React Compiler is **enabled project-wide**. It auto-memoizes components and hooks at build time — no manual `useMemo`, `useCallback`, or `React.memo` needed.

**Coding rules enforced by the compiler:**

- Never mutate props, state, or values derived from them during render
- Never call hooks conditionally or inside loops
- Keep all side effects inside `useEffect` or event handlers

If a component violates the [Rules of React](https://react.dev/reference/rules), the compiler skips it safely and emits a warning. To explicitly opt a function out, add `"use no memo"` as its first line.

**Do not add manual memoization** (`useMemo`, `useCallback`, `React.memo`) to new components — the compiler makes them redundant and they add noise.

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

19 path-scoped rules in 4 subfolders auto-load based on file type: `design/` (7), `typescript/` (5), `web/` (6), `scss/` (1). Full reference: `docs/rules.md`.

@docs/rules.md

Rules tell Claude **how to make it look good and write it correctly**. Skills (`/audit`, `/critique`) tell Claude **how to evaluate** what was built.

---

## Development Workflow: Plan → TDD → Execute

Follow this workflow for every new feature or component:

### 1. Optimize the Prompt

Before starting, use `/prompt-optimizer` to refine your request. It maps intent to the right skills, commands, and workflow stages.

### 2. Plan First

For any non-trivial feature:

```
/plan <feature description>
```

This creates a structured implementation plan with phases, risks, and dependencies. Review and approve before coding.

### 3. TDD: Test-Driven Development

**Mandatory for all new components and features.** Use `/tdd` to enforce the workflow:

```
RED   → Write a failing test first
GREEN → Write minimal code to pass the test
IMPROVE → Refactor while tests stay green
```

### 4. Build with Design Agents

The project has 4 specialized agents that automate the design workflow:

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

Follow [CONTRIBUTING.md](CONTRIBUTING.md) for branching and commit conventions:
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
| `@design-reviewer` | Post-build | critique, audit, ui-ux-reviewer, design-heuristics | Read-only | After building, for quality evaluation |
| `@design-polisher` | Polish | polish, normalize, typeset, arrange, colorize, animate, emil-design-eng | **Write** | When UI works but needs refinement |
| `@accessibility-hardener` | Harden | wcag-audit-patterns, harden, fixing-accessibility, fixing-motion-performance, adapt | **Write** | Before shipping, for WCAG + edge cases |

Invoke with `@agent-name` in your prompt. Example: `@design-reviewer review the task card component`.

---

## Skills (`.agents/skills/` → `.claude/skills/`)

Full reference: `docs/skills/README.md`

@docs/skills/README.md

### Symlink Convention (IMPORTANT)

**Never create skill directories directly in `.claude/skills/`.** Always:

```bash
# 1. Install content to .agents/skills/
cp -r /path/to/skill .agents/skills/<skill-name>

# 2. Create symlink in .claude/skills/
cd .claude/skills
ln -s ../../.agents/skills/<skill-name> <skill-name>
```

The `.claude/skills/` directory must contain **only symlinks**. Real content lives in `.agents/skills/`.

---

## Troubleshooting

**`node: command not found` con NVM + zsh** — Claude Code ejecuta comandos en un shell no-interactivo que solo sourcea `~/.zshenv`, no `~/.zshrc`. Si NVM solo está inicializado en `.zshrc`, `node` y `npm` no estarán disponibles.

Solución y detalles completos: [docs/troubleshooting-node-nvm-zsh.md](docs/troubleshooting-node-nvm-zsh.md)

---

## Layout & Component Conventions

**Mandatory:** Always use the `_desktop` layout. Never create fullscreen routes.

```
✅ CORRECT:   app/routes/_desktop.my-feature.tsx   → renders INSIDE MacWindow
❌ WRONG:     app/routes/my-feature.tsx             → fullscreen route, no layout
```

Every new component must follow the 4-step process:
1. Create in `app/components/<name>/` (co-locate `.tsx` + `.module.scss`)
2. Register in sidebar: `app/components/sidebar/Sidebar.tsx`
3. Create preview route: `app/routes/ui-ux.components.<name>/route.tsx`
   (see `ui-ux.components.task-card/` as the canonical example)
4. If interactive on desktop: `app/routes/_desktop.<name>.tsx`

The Control Panel (`/ui-ux`) must list ALL available components.

See [INSTRUCTIONS.md](INSTRUCTIONS.md) for the full workflow, design tokens (`--proto-*`), and DESIGN.md reference.
