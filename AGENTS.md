# UI Prototype — Interactive Layout

Interactive prototyping environment with macOS-native aesthetics. Use this template to prototype UI components and full app layouts inside a simulated desktop experience.

## Quick Start

```bash
npm install
npm run dev    # Dev server at http://localhost:5173
npm run build  # Production build
```

## Stack

- React Router 7.14 (framework mode, file-based routing via `@react-router/fs-routes`)
- Vite 8.0 (Rolldown)
- React 19 + TypeScript strict
- SCSS Modules + CSS custom properties (tokens in `app/styles/tokens.css`)
- `react-icons/lu` (Lucide) for icons, `react-icons/fa` for Apple icon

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

## Design Skills (Local)

Three design skills are installed at `.claude/skills/`:

### Impeccable (`.claude/skills/` → symlinked from `.agents/skills/`)

20 steering commands for design quality. Key commands:

| Command | Purpose |
|---------|---------|
| `/audit` | Full design audit against quality standards |
| `/critique` | Detailed design critique with fixes |
| `/polish` | Refine visual details and interactions |
| `/normalize` | Enforce consistency across components |
| `/colorize` | Color palette analysis and recommendations |
| `/typeset` | Typography review and improvements |
| `/animate` | Motion design review |
| `/adapt` | Responsive design check |
| `/harden` | Accessibility hardening |
| `/frontend-design` | Full frontend design skill (extended by Impeccable) |

7 reference files: typography, color-and-contrast, spatial-design, motion-design, interaction-design, responsive-design, ux-writing.

### ui-ux-pro-max (`.claude/skills/ui-ux-pro-max/`)

Generate a design system before prototyping:

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<keywords>" --design-system -p "Project Name"
```

Search specific domains (style, color, typography, ux, chart, landing):

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<keywords>" --domain <domain>
```

67 styles, 96 color palettes, 57 font pairings, 99 UX guidelines.

### design-heuristics (`.claude/skills/design-heuristics/`)

Quick-reference for design decision-making. Contains:

- **Nielsen's 10 Usability Heuristics** with severity scoring (0-4)
- **Laws of UX** — top 15 cognitive/behavioral principles
- **Cognitive Biases in UI** — 8 biases to leverage ethically
- **Decision Heuristics** — 10 rules for when you're stuck (Jakob's Law, MAYA, Occam's Razor, etc.)
- **AI-Era Principles** — Microsoft HAX + UX of AI guidelines
- **Quick Diagnostic** — 10-point audit checklist for any component
- **Krug's Trunk Test** — 6-question navigation clarity check

### Workflow: When to Use Each Skill

```
New component request
  │
  ├─ 1. /design-heuristics → Scan relevant heuristics for the component type
  ├─ 2. ui-ux-pro-max --design-system → Generate palette, typography, style direction
  ├─ 3. Build the component (SCSS Modules + tokens)
  ├─ 4. /audit or /critique → Evaluate against quality standards
  ├─ 5. /design-heuristics Quick Diagnostic → 10-point checklist before done
  └─ 6. /polish → Final visual refinements
```

## Also Consider

- **[galaxy4276/ui-ux-reviewer](https://github.com/galaxy4276/ui-ux-reviewer)** — Claude Code plugin that scores UI against Nielsen's 10 + Laws of UX + Apple HIG + WCAG with severity-ranked issues. Install via `/plugin marketplace add galaxy4276/ui-ux-reviewer` if you want automated evaluation.
