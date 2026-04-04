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

## File Route Conventions

Routes use `@react-router/fs-routes` flat routes with folder organization:

```
app/routes/
├── _desktop/                       # Pathless layout → macOS Desktop
│   ├── route.tsx                   # MacMenuBar + MacWindow + SwatchBar
│   └── desktop.module.scss
├── _desktop._index.tsx             # / → home (renders inside window)
├── ui-ux/                          # /ui-ux → Control Panel layout
│   ├── route.tsx                   # Sidebar + content Outlet
│   └── layout.module.scss
├── ui-ux._index.tsx                # /ui-ux index page
├── ui-ux.components.task-card/     # /ui-ux/components/task-card (real example)
│   ├── route.tsx
│   └── task-card.module.scss
└── ui-ux.$category.$name/         # /ui-ux/:category/:name → generic component view
    ├── route.tsx
    └── component-view.module.scss
```

**Naming rules:** Dot = nesting (`ui-ux._index` is child of `ui-ux`). Underscore prefix = pathless (`_desktop` has no URL segment). `$` = dynamic param.

## How to Add a New Prototype

### Option A: Inside the macOS window (Layout A)

1. Create `app/routes/_desktop.my-prototype.tsx`
2. Export a default component — it renders inside the MacWindow
3. Navigate to `/my-prototype`

### Option B: In the control panel sidebar (Layout B)

1. Add entry to `app/components/sidebar/Sidebar.tsx`:
   ```tsx
   { name: "My Component", icon: <LuBox />, path: "/ui-ux/components/my-component" }
   ```
2. The dynamic route `ui-ux.$category.$name` handles it with a placeholder
3. For a real implementation, create a folder route: `app/routes/ui-ux.components.my-component/route.tsx`
4. See `ui-ux.components.task-card/` for a working example

## Key Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `MacMenuBar` | `app/components/mac-menu-bar/` | macOS menu bar with Apple icon (FaApple), app name, clock |
| `MacWindow` | `app/components/mac-window/` | Resizable window chrome with traffic lights (drag edges to resize) |
| `SwatchBar` | `app/components/swatch-bar/` | Color palette switcher (changes `--color-prototype-bg`) |
| `Sidebar` | `app/components/sidebar/` | Control panel navigation (Prototypes, Components, Design System) |
| `ThemeProvider` | `app/context/theme-context.tsx` | Palette state + CSS custom property updates |

## Design Tokens

All in `app/styles/tokens.css`. Change values there — components reference tokens, **never hardcode**.

Key tokens: `--menubar-height`, `--sidebar-width`, `--sidebar-icon-size`, `--color-prototype-bg`, `--color-prototype-text`, `--menubar-font-size`, `--menubar-font-weight`.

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

The `/tdd` skill enforces:
- Tests before implementation
- 80%+ coverage target
- Incremental red-green-refactor cycles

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

## Skills Reference (Local — `.agents/skills/`)

All skills are installed at `.agents/skills/` with symlinks in `.claude/skills/`.

> **Full docs:** `docs/skills/README.md`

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

### Design Skills

#### Impeccable (21 commands)

| Command | Purpose |
|---------|---------|
| `/audit` | Full design audit |
| `/critique` | Detailed design critique with fixes |
| `/polish` | Refine visual details |
| `/normalize` | Enforce consistency |
| `/colorize` | Color palette analysis |
| `/typeset` | Typography review |
| `/animate` | Motion design review |
| `/adapt` | Responsive design check |
| `/harden` | Accessibility hardening |
| `/frontend-design` | Full frontend design (extended by Impeccable) |
| `/bolder` | Make design more distinctive |
| `/quieter` | Reduce visual noise |
| `/delight` | Add micro-interactions |
| `/distill` | Simplify and clarify |
| `/clarify` | Improve information architecture |
| `/optimize` | Performance optimization |
| `/onboard` | Onboarding flow design |
| `/overdrive` | Maximum design intensity |
| `/extract` | Extract design tokens/patterns |
| `/teach-impeccable` | Learn Impeccable conventions |

7 reference files: typography, color-and-contrast, spatial-design, motion-design, interaction-design, responsive-design, ux-writing.

#### ui-skills Collection (8 commands)

| Command | Purpose |
|---------|---------|
| `/baseline-ui` | Validate animation durations, enforce design token usage |
| `/fixing-accessibility` | Audit and fix HTML accessibility issues |
| `/fixing-metadata` | Audit and fix HTML metadata (title, OG, etc.) |
| `/fixing-motion-performance` | Audit and fix animation performance issues |
| `/interaction-design` | Design microinteractions and state transitions |
| `/interface-design` | Interface design patterns and layout systems |
| `/wcag-audit-patterns` | WCAG 2.2 accessibility audit with fix patterns |
| `/web-design-guidelines` | Review UI against web interface best practices |

#### Emil Design Engineering

| Command | Purpose |
|---------|---------|
| `/emil-design-eng` | Emil Kowalski's design engineering philosophy — craft-first approach to UI |

#### ui-ux-pro-max

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<keywords>" --design-system -p "Project Name"
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<keywords>" --domain <domain>
```

67 styles, 96 palettes, 57 font pairings, 99 UX guidelines.

#### design-heuristics

Nielsen's 10 (with severity scoring) + Laws of UX (15) + Cognitive Biases (8) + Decision Heuristics (10) + AI-Era Principles + Quick Diagnostic (10-point) + Krug's Trunk Test.

#### ui-ux-reviewer

Scores UI against 4 standards: NNg 10 Heuristics, Laws of UX, Apple HIG (adapted for web), WCAG 2.2. Severity levels: 🔴 Critical, 🟡 Warning, 🟢 Suggestion. References: `references/nngroup.md`, `references/laws-of-ux.md`, `references/apple-hig.md`, `references/wcag.md`.

### Workflow Skills

#### prompt-optimizer

Analyze and optimize prompts before execution. Maps intent to ECC components (commands, skills, agents). Detects missing context and recommends workflow stages.

```
/prompt-optimizer <your request>
```

#### tdd-workflow

Enforces test-driven development: RED → GREEN → IMPROVE cycle. Targets 80%+ coverage. Guides test structure and incremental implementation.

```
/tdd <feature to implement>
```

#### project-audit

Audits all skills, rules, agents, symlinks, documentation accuracy, and build health. Reports inventory counts, broken references, and discrepancies.

```
/project-audit
```
