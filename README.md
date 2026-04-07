# Claude Code UI Prototype

An interactive prototyping environment for Claude Code with macOS-native aesthetics, built for previewing UI components and prototypes inside a simulated desktop experience.

## Screenshots

**Layout A — macOS Desktop (`/`)**
![macOS Desktop layout](docs/screenshots/layout-desktop.png)

**Layout B — Control Panel (`/ui-ux`)**
![Control Panel layout](docs/screenshots/layout-control-panel.png)

## Tech Stack

- **React Router** 7.14 (framework mode, file-based routing)
- **Vite** 8.0 (with Rolldown)
- **React** 19 + **TypeScript** (strict)
- **React Compiler** — auto-memoization via `babel-plugin-react-compiler` + `@rolldown/plugin-babel`
- **SCSS Modules** + CSS custom properties for theming
- **react-icons** (Lucide + FontAwesome)
- **Oxlint** — fast linter for TypeScript/React (replaces ESLint + Prettier)
- **Stylelint** — SCSS linting with `stylelint-config-standard-scss`
- **Lefthook** — git hooks for pre-commit validation

## Getting Started

> **First time?** See [INSTRUCTIONS.md](INSTRUCTIONS.md) for project configuration,
> design system setup (`DESIGN.md`), token conventions (`--proto-*`), and the component workflow.

```bash
npm install
npm run dev
```

Open [http://localhost:6173](http://localhost:6173).

### Development Setup

After cloning, `npm install` automatically installs [lefthook](https://github.com/evilmartians/lefthook) git hooks:

- **pre-commit**: typecheck + oxlint + stylelint (parallel, auto-fixes staged files)
- **pre-push**: full typecheck + lint

If hooks didn't install, run: `npx lefthook install --force`

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full git workflow.

### Claude Code Setup

Required plugins (run once per team member):

```bash
/install figma@claude-plugins-official
/install playwright@claude-plugins-official
/install context7@claude-plugins-official
/install superpowers@claude-plugins-official
/install everything-claude-code@everything-claude-code
```

## Project Structure

```
app/
├── root.tsx                              # Root layout (ThemeProvider, global shell)
├── routes.ts                             # File-based routing via @react-router/fs-routes
├── app.css                               # Global reset + token/typography imports
│
├── context/
│   └── theme-context.tsx                 # Theme provider + palette state
│
├── styles/
│   ├── tokens.css                        # CSS custom properties (all design tokens)
│   └── typography.css                    # Global typography rules
│
├── components/
│   ├── mac-menu-bar/                     # macOS menu bar (Apple icon → /ui-ux)
│   │   ├── MacMenuBar.tsx
│   │   └── mac-menu-bar.module.scss
│   ├── mac-window/                       # Resizable window chrome with traffic lights
│   │   ├── MacWindow.tsx
│   │   └── mac-window.module.scss
│   ├── swatch-bar/                       # Color palette swatches (theme switching)
│   │   ├── SwatchBar.tsx
│   │   └── swatch-bar.module.scss
│   ├── desktop-background/               # Gradient desktop wallpaper
│   │   ├── DesktopBackground.tsx
│   │   └── desktop-background.module.scss
│   └── sidebar/                          # Control panel sidebar navigation
│       ├── Sidebar.tsx
│       └── sidebar.module.scss
│
└── routes/                               # File-based routing (folder convention)
    ├── _desktop/                         # Pathless layout → macOS Desktop (/)
    │   ├── route.tsx
    │   └── desktop.module.scss
    ├── _desktop._index.tsx               # / → home placeholder
    ├── _desktop._index.module.scss
    ├── ui-ux/                            # /ui-ux → Control Panel layout
    │   ├── route.tsx
    │   └── layout.module.scss
    ├── ui-ux._index.tsx                  # /ui-ux → panel index page
    ├── ui-ux._index.module.scss
    ├── ui-ux.components.task-card/       # /ui-ux/components/task-card (real example)
    │   ├── route.tsx
    │   └── task-card.module.scss
    └── ui-ux.$category.$name/           # /ui-ux/:category/:name → dynamic view
        ├── route.tsx
        └── component-view.module.scss
```

### Configuration

```
.claude/
├── launch.json                           # Claude Code Desktop dev server config
├── settings.json                         # Project settings
├── rules/                                # Path-scoped design rules (7 files)
│   ├── typography.md
│   ├── color.md
│   ├── spacing.md
│   ├── interaction-states.md
│   ├── motion.md
│   ├── ux-writing.md
│   └── accessibility.md
├── agents/                               # Custom agents (4 design agents)
│   ├── design-advisor.md
│   ├── design-reviewer.md
│   ├── design-polisher.md
│   └── accessibility-hardener.md
└── skills/ → symlinks to .agents/skills/ # All skills (36 total)

.agents/skills/                               # Skill source files (36 total)
    ├── Impeccable (21 skills)            # Design quality commands
    ├── ui-ux-pro-max/                    # Design system generator
    ├── design-heuristics/                # Nielsen + Laws of UX + cognitive biases
    ├── ui-ux-reviewer/                   # NNg + HIG + WCAG scoring
    ├── project-audit/                    # Config completeness audit
    ├── prompt-optimizer/                 # Prompt refinement
    ├── tdd-workflow/                     # TDD enforcement
    └── (8 more from ui-skills + Emil)    # Accessibility, motion, interaction, etc.
```

## Layouts

### Layout A — macOS Desktop (`/`)

Simulated macOS desktop with:
- **Menu Bar** at the top (Apple icon links to Control Panel)
- **Window Chrome** centered, resizable in all 4 directions (drag edges)
- **Prototype Area** inside the window (renders the route's `<Outlet/>`)
- **Swatch Bar** at the bottom for theme switching

### Layout B — Control Panel (`/ui-ux`)

Fullscreen view (no menu bar) with:
- **Sidebar** with categorized navigation (Prototypes, Components, Design System)
- **Content Area** that renders the selected component via `<Outlet/>`
- Click **"Windowed App Simulator"** in the sidebar to return to Layout A

## Navigation Flow

```
┌──────────────────────┐         ┌──────────────────────┐
│   macOS Desktop (/)   │  Apple  │  Control Panel        │
│                       │  icon   │  (/ui-ux)             │
│  ┌─────────────────┐  │ ──────► │  ┌────────┬────────┐  │
│  │  Menu Bar       │  │         │  │Sidebar │Content │  │
│  ├─────────────────┤  │ ◄────── │  │        │  Area  │  │
│  │  MacWindow      │  │ "Window │  │        │        │  │
│  │  ┌───────────┐  │  │  App    │  │        │        │  │
│  │  │  Outlet   │  │  │  Sim"   │  └────────┴────────┘  │
│  │  └───────────┘  │  │         └──────────────────────┘
│  ├─────────────────┤  │
│  │  Swatch Bar     │  │
│  └─────────────────┘  │
└──────────────────────┘
```

## Adding a New Prototype

### Inside the macOS window (Layout A)

1. Create `app/routes/_desktop.my-prototype.tsx`
2. Export a default component — renders inside the MacWindow
3. Navigate to `/my-prototype`

### In the control panel sidebar (Layout B)

1. Add entry to `app/components/sidebar/Sidebar.tsx`:
   ```tsx
   { name: "My Component", icon: <LuBox />, path: "/ui-ux/components/my-component" }
   ```
2. The dynamic route handles it with a placeholder automatically
3. For a real implementation, create: `app/routes/ui-ux.components.my-component/route.tsx`
4. See `ui-ux.components.task-card/` for a working example

## File Route Naming

| Pattern | Meaning | Example |
|---------|---------|---------|
| `_prefix` | Pathless layout (no URL segment) | `_desktop/` → wraps `/` without adding a segment |
| `name.child` | Nested route | `ui-ux._index` → child of `ui-ux` |
| `$param` | Dynamic segment | `ui-ux.$category.$name` → `/ui-ux/:category/:name` |
| `folder/route.tsx` | Folder convention | Co-locate SCSS + helpers alongside route |

## React Compiler

The [React Compiler](https://react.dev/learn/react-compiler) is enabled project-wide via `@rolldown/plugin-babel` (Vite 8 / Rolldown native).

**What it does:** Automatically memoizes components and values at build time. You do not need to write `useMemo`, `useCallback`, or `React.memo` manually — the compiler handles it.

**Rules to follow:**
- Do not mutate props, state, or values derived from them during render
- Do not call hooks conditionally or inside loops
- Keep side effects in `useEffect` or event handlers — never in render

The compiler enforces the [Rules of React](https://react.dev/reference/rules). If a component violates them, the compiler skips it (safe fallback) and logs a warning. Add `"use no memo"` as the first line of a function body to explicitly opt it out.

**Verification:** After `npm run build`, the output includes a `compiler-runtime-*.js` chunk and `memo_cache_sentinel` artifacts in component bundles. In dev, React DevTools shows **Memo** badges on compiled components.

## Design System

The project uses the [Stitch DESIGN.md](https://stitch.withgoogle.com/docs/design-md/overview) standard — a machine-readable design spec that AI agents read to generate consistent UI.

See **[docs/stitch-design-md.md](docs/stitch-design-md.md)** for:
- The 9 canonical sections of the format
- 58 ready-made examples from [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (Apple, Linear, Vercel, Raycast, and more)
- How to pick, adapt, and sync a `DESIGN.md` to this project's SCSS + OKLCH stack
- Token naming convention (`--proto-*` prefix)

## Design Tokens

All in `app/styles/tokens.css`. Components reference tokens — **never hardcode values**.  
Token prefix convention: `--proto-*` (e.g. `--proto-color-bg`, `--proto-text-sm`).

## Dark / Light Mode

The UI responds to `prefers-color-scheme` automatically — no toggle button needed. All tokens in `tokens.css` have light-mode overrides via `@media (prefers-color-scheme: light)`. In Claude Preview, use the browser bar toggle to switch. The SwatchBar palette switching is independent and works in both modes.

## Responsive

The layouts adapt to mobile viewports via CSS media queries (`768px` breakpoint):
- **Desktop layout**: window goes full-viewport, menu items and swatch bar hide
- **Control panel**: sidebar becomes an off-canvas overlay with hamburger toggle

## Design Agents

4 agents automate the design workflow for non-designer engineers:

| Agent | When | What it does |
|-------|------|-------------|
| `@design-advisor` | Before building | Design brief: direction, palette, typography, states |
| `@design-reviewer` | After building | Scores against Nielsen's 10, Laws of UX, WCAG |
| `@design-polisher` | After review | Fixes spacing, alignment, typography, motion |
| `@accessibility-hardener` | Before shipping | WCAG 2.2 audit + edge case hardening |

Usage: `@design-reviewer review the sidebar component`

## Design Rules

7 path-scoped rules in `.claude/rules/` auto-load when editing frontend files:

| Rule | Covers |
|------|--------|
| `typography.md` | Type scale, font pairing, fluid type, line height |
| `color.md` | OKLCH, palette structure, 60-30-10, dark mode |
| `spacing.md` | 4pt grid, gap over margins, optical adjustments |
| `interaction-states.md` | 8 states, focus rings, forms, touch targets |
| `motion.md` | Duration system, easing tokens, reduced motion |
| `ux-writing.md` | Button labels, error formula, empty states |
| `accessibility.md` | WCAG AA, keyboard nav, ARIA, contrast |

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run typecheck` | TypeScript type checking (with route type generation) |
| `npm run lint` | Run oxlint + stylelint |
| `npm run lint:fix` | Auto-fix lint issues |
| `npm run format` | Format code with oxlint |
| `npm run validate` | Full validation (typecheck + lint) |

## Troubleshooting

**`node: command not found` con NVM + zsh** — ver [docs/troubleshooting-node-nvm-zsh.md](docs/troubleshooting-node-nvm-zsh.md)
