# UI Prototype — Interactive Layout

Interactive prototyping environment with macOS-native aesthetics. Use this template to prototype UI components and full app layouts inside a simulated desktop experience.

## Quick Start

```bash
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
└── ui-ux.$category.$name/         # /ui-ux/:category/:name → component view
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
3. For a real implementation, create `app/routes/ui-ux.components.my-component.tsx`

## Key Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `MacMenuBar` | `app/components/mac-menu-bar/` | macOS menu bar with Apple icon (FaApple), app name, clock |
| `MacWindow` | `app/components/mac-window/` | Resizable window chrome with traffic lights |
| `SwatchBar` | `app/components/swatch-bar/` | Color palette switcher (changes `--color-prototype-bg`) |
| `Sidebar` | `app/components/sidebar/` | Control panel navigation (Prototypes, Components, Design System) |
| `ThemeProvider` | `app/context/theme-context.tsx` | Palette state + CSS custom property updates |

## Design Tokens

All in `app/styles/tokens.css`. Change values there — components reference tokens, never hardcode.

Key tokens: `--menubar-height`, `--sidebar-width`, `--sidebar-icon-size`, `--color-prototype-bg`, `--color-prototype-text`.

## Conventions

- SCSS Modules (`.module.scss`) co-located with components
- Use CSS custom properties from `tokens.css`, never hardcode colors/spacing
- Icons from `react-icons/lu` (Lucide set)
- Semantic HTML with aria labels
- Respect `prefers-reduced-motion`

## Design Skills

When prototyping new components or UI, use the `/ui-ux-pro-max` skill for design direction (styles, palettes, typography, interaction patterns). Also use `/frontend-design` for production-grade frontend output. These skills prevent generic template-looking UI and ensure intentional design decisions.
