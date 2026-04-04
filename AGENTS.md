# UI Prototype — Interactive Layout

Interactive prototyping environment with macOS-native aesthetics. Use this template to prototype UI components and full app layouts inside a simulated desktop experience.

## Quick Start

```bash
npm install
npm run dev    # Dev server at http://localhost:5173
npm run build  # Production build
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

## Design Rules (`.claude/rules/`)

7 path-scoped rules auto-load when editing frontend files (`app/**/*.{tsx,ts,scss,css}`). They provide always-on design guidance without consuming tokens on non-frontend work.

| Rule | Covers |
|------|--------|
| `typography.md` | Type scale, font pairing, fluid type, line height, OpenType |
| `color.md` | OKLCH, palette structure, 60-30-10, tinted neutrals, dark mode |
| `spacing.md` | 4pt grid, gap over margins, hierarchy, optical adjustments |
| `interaction-states.md` | 8 states, focus rings, forms, touch targets, empty states |
| `motion.md` | Duration system, easing tokens, compositor-only, reduced motion |
| `ux-writing.md` | Button labels, error formula, empty states, terminology (`.tsx` only) |
| `accessibility.md` | WCAG AA, keyboard nav, ARIA, color independence, zoom |

Rules tell Claude **how to make it look good**. Skills (`/audit`, `/critique`) tell Claude **how to evaluate** what was built.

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
- `npm run build` — must pass
- `npm run typecheck` — must pass
- Visual check via Playwright screenshot
- Run `/project-audit` to verify config integrity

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
