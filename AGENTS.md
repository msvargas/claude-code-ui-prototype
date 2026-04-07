# LaCaja AI — Interactive Prototype

> **Platform target: Desktop-first.** This is primarily a desktop application. All UX decisions, navigation patterns, layout densities, and interaction models should prioritize desktop usage. Mobile responsiveness is secondary.

Interactive prototyping environment with macOS-native aesthetics. The SGI Farma Anita prototype renders inside a simulated macOS desktop window with its own sidebar, topbar, and navigation.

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
| **macOS Desktop** | `/` | Menu bar + resizable window. The SGI Farma Anita prototype renders inside the window with its own sidebar + topbar |
| **Control Panel** | `/ui-ux` | Fullscreen sidebar + content area. Individual SGI components listed in sidebar for isolated development |

**Navigation:** Apple icon in menu bar → `/ui-ux`. "Windowed App Simulator" in control panel sidebar → `/`.

## SGI Routes (inside macOS Desktop)

| Route | Screen | Status |
|-------|--------|--------|
| `/` | Login — role selector (Administrador/Auxiliar) | Full |
| `/dashboard` | Dashboard — KPIs, charts (Recharts), tables, FAB | Full |
| `/inventory` | Inventory — sortable table, search, filters, product modal | Full |
| `/billing` | Billing — invoice panel, stock validation, success flow | Full |
| `/clients` | Clientes | Placeholder |
| `/quotes` | Cotizaciones | Placeholder |
| `/expenses` | Gastos y Caja | Placeholder |
| `/services` | Servicios Clinicos | Placeholder |
| `/movements` | Movimientos | Placeholder |
| `/reports` | Reportes | Placeholder |
| `/migration` | Migracion Excel | Placeholder |

## How to Add a New SGI Route

1. Create `app/routes/_desktop._app.my-module.tsx`
2. Export `handle` with title: `export const handle = { title: 'My Module' };`
3. Use `EmptyState` for placeholder or build the full screen
4. Add the nav item to `SgiSidebar.tsx` with a Lucide icon and path
5. The route automatically renders inside the SGI App Shell (sidebar + topbar) inside the MacWindow

## SGI Design Tokens

All SGI components use tokens scoped under `[data-sgi]` in `app/styles/sgi-tokens.css`. Never use raw hex — always `var(--sgi-*)`. The tokens support light/dark mode via `data-sgi-theme` attribute. Toggle with the Sun/Moon icon in the topbar.

## Dark Mode

The SGI supports light and dark themes. Toggle via the icon in the topbar (persists to localStorage key `sgi-theme`). Dark tokens override surface, card, border, and text colors. Status colors (success, warning, danger) remain the same in both modes.

@docs/routing.md

## Conventions

- SCSS Modules (`.module.scss`) co-located with components and routes
- SGI components use `var(--sgi-*)` tokens from `sgi-tokens.css` — never hardcode hex colors
- Shell components (MacWindow, MacMenuBar) use `var(--color-*)` tokens from `tokens.css`
- Icons from `react-icons/lu` (Lucide set) — no emoji icons in UI
- Semantic HTML with aria labels
- Respect `prefers-reduced-motion`
- File routes use folder organization for complex routes, flat files for simple leaf routes

---

## Design Reference — LaCaja AI

This prototype targets the **LaCaja AI** design system. All UI work must follow these specs:

@DESIGN.md

Key constraints to internalize before building any component:
- **Palette:** Brand purple `#4845A8` (constant in both modes), lavender-white background `#F4F4FA`, deep sidebar `#1C1A3E`
- **Typography:** IBM Plex Sans (UI) + IBM Plex Mono (prices, codes, IDs) — no other fonts
- **Minimum body font:** 16px — non-negotiable for 50+ year old users on budget Android
- **Icons:** Lucide (`react-icons/lu`) only — no emojis, ever
- **Depth:** Borders + surface color, never dramatic drop shadows on cards
- **Status colors:** Success `#15803D`, Warning `#B45309`, Danger `#B91C1C`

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
