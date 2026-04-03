# Interactive UI Prototype Layout

An interactive prototyping environment with macOS-native aesthetics, built for previewing UI components and prototypes inside a simulated desktop experience.

## Tech Stack

- **React Router** 7.14 (framework mode)
- **Vite** 8.0 (with Rolldown)
- **React** 19
- **TypeScript** (strict)
- **CSS Modules** + CSS custom properties for theming

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project Structure

```
app/
├── root.tsx                          # Root layout (ThemeProvider, global shell)
├── routes.ts                         # Route definitions (Layout A + Layout B)
├── app.css                           # Global reset + token/typography imports
│
├── context/
│   └── theme-context.tsx             # Theme provider + palette state
│
├── styles/
│   ├── tokens.css                    # CSS custom properties (colors, spacing, etc.)
│   └── typography.css                # Global typography rules
│
├── components/
│   ├── mac-menu-bar/                 # macOS-style menu bar (Apple icon → control panel)
│   │   ├── MacMenuBar.tsx
│   │   └── mac-menu-bar.module.css
│   ├── mac-window/                   # Window chrome with traffic lights
│   │   ├── MacWindow.tsx
│   │   └── mac-window.module.css
│   ├── swatch-bar/                   # Color palette swatches (theme switching)
│   │   ├── SwatchBar.tsx
│   │   └── swatch-bar.module.css
│   └── sidebar/                      # Control panel sidebar navigation
│       ├── Sidebar.tsx
│       └── sidebar.module.css
│
├── layouts/
│   ├── mac-desktop/                  # Layout A: macOS desktop (menu bar + window + swatches)
│   │   ├── MacDesktopLayout.tsx
│   │   └── mac-desktop.module.css
│   └── ui-ux/               # Layout B: fullscreen control panel (sidebar + content)
│       ├── ControlPanelLayout.tsx
│       └── ui-ux.module.css
│
└── routes/
    ├── home.tsx                      # Default prototype (renders inside MacWindow)
    ├── home.module.css
    └── ui-ux/
        ├── index.tsx                 # Control panel welcome screen
        ├── ui-ux-index.module.css
        ├── component-view.tsx        # Dynamic component preview (/:category/:name)
        └── component-view.module.css
```

## Layouts

### Layout A — macOS Desktop (`/`)

Simulated macOS desktop with:
- **Menu Bar** at the top (Apple icon links to Control Panel)
- **Window Chrome** centered with traffic light buttons and title bar
- **Prototype Area** inside the window (renders the route's `<Outlet/>`)
- **Swatch Bar** at the bottom for theme switching

### Layout B — Control Panel (`/ui-ux`)

Fullscreen view (no menu bar) with:
- **Sidebar** with categorized navigation (Prototypes, Components, Design System)
- **Content Area** that renders the selected component via `<Outlet/>`
- Click **"Windowed App Simulator"** in the sidebar to return to Layout A

## Navigation Flow

```
┌─────────────────────┐         ┌──────────────────────┐
│   macOS Desktop (/)  │  Apple  │  Control Panel        │
│                      │  icon   │  (/ui-ux)     │
│  ┌────────────────┐  │ ──────► │  ┌────────┬────────┐  │
│  │  Menu Bar      │  │         │  │Sidebar │Content │  │
│  ├────────────────┤  │ ◄────── │  │        │  Area  │  │
│  │  MacWindow     │  │ "Windowed│  │        │        │  │
│  │  ┌──────────┐  │  │  App    │  │        │        │  │
│  │  │ Outlet   │  │  │  Sim"   │  └────────┴────────┘  │
│  │  └──────────┘  │  │         └──────────────────────┘
│  ├────────────────┤  │
│  │  Swatch Bar    │  │
│  └────────────────┘  │
└─────────────────────┘
```

## Theming

Swatches in the bottom bar switch the prototype area's background and text colors via CSS custom properties (`--color-prototype-bg`, `--color-prototype-text`). Available palettes: Red, Green, Blue, Cyan, Purple, Dark, Orange, Pink, Violet.

All design tokens live in `app/styles/tokens.css`.

## Adding a New Prototype

1. Create a new route file in `app/routes/` (e.g., `app/routes/my-prototype.tsx`)
2. Add the route to `app/routes.ts` inside the mac-desktop layout:

```ts
layout("layouts/mac-desktop/MacDesktopLayout.tsx", [
  index("routes/home.tsx"),
  route("my-prototype", "routes/my-prototype.tsx"),
]),
```

3. The prototype renders inside the `MacWindow` component via `<Outlet/>`

## Adding a New Component to the Sidebar

1. Open `app/components/sidebar/Sidebar.tsx`
2. Add a new entry to the appropriate section in the `sections` array:

```ts
{ name: "My Component", icon: "🔧", path: "/ui-ux/components/my-component" },
```

3. The dynamic route (`/:category/:name`) handles it automatically with a placeholder. Replace the placeholder in `component-view.tsx` or create a dedicated route for custom rendering.

## Design Skills

**Full reference:** [docs/skills/README.md](./docs/skills/README.md)

Skills are installed at `.agents/skills/` and symlinked from `.claude/skills/`. All skill content lives in `.agents/skills/` — `.claude/skills/` contains only symlinks.

| Collection | Commands | Docs |
|-----------|---------|------|
| **Impeccable** ([impeccable.style](https://impeccable.style/)) | `/audit` `/critique` `/polish` `/harden` `/colorize` `/typeset` `/animate` + 14 more | [impeccable.md](./docs/skills/impeccable.md) |
| **UI/UX Pro Max** ([nextlevelbuilder.io](https://ui-ux-pro-max-skill.nextlevelbuilder.io/)) | Design system generation scripts | [ui-ux-pro-max.md](./docs/skills/ui-ux-pro-max.md) |
| **ui-skills** ([ui-skills.com](https://www.ui-skills.com/)) | `/baseline-ui` `/fixing-accessibility` `/fixing-motion-performance` `/fixing-metadata` `/interaction-design` `/interface-design` `/wcag-audit-patterns` `/web-design-guidelines` | [ui-skills.md](./docs/skills/ui-skills.md) |
| **Emil Design Eng** ([emilkowal.ski/skill](https://emilkowal.ski/skill)) | `/emil-design-eng` | [emil-design-eng.md](./docs/skills/emil-design-eng.md) |
| **Design Heuristics** (local) | `/design-heuristics` | [design-heuristics.md](./docs/skills/design-heuristics.md) |
| **UI/UX Reviewer** | `/ui-ux-reviewer` | [ui-ux-reviewer.md](./docs/skills/ui-ux-reviewer.md) |
| **Workflow** | `/prompt-optimizer` `/tdd` | [workflow-skills.md](./docs/skills/workflow-skills.md) |

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run typecheck` | Run TypeScript type checking |
