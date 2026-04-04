# File Route Conventions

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

| Pattern | Meaning | Example |
|---------|---------|---------|
| `_prefix` | Pathless layout (no URL segment) | `_desktop/` wraps `/` |
| `name.child` | Nested route | `ui-ux._index` → child of `ui-ux` |
| `$param` | Dynamic segment | `ui-ux.$category.$name` |
| `folder/route.tsx` | Folder convention | Co-locate SCSS + helpers |

## Key Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `MacMenuBar` | `app/components/mac-menu-bar/` | macOS menu bar with Apple icon (FaApple), app name, clock |
| `MacWindow` | `app/components/mac-window/` | Resizable window chrome with traffic lights (drag edges to resize) |
| `SwatchBar` | `app/components/swatch-bar/` | Color palette switcher (changes `--color-prototype-bg`) |
| `Sidebar` | `app/components/sidebar/` | Control panel navigation (Prototypes, Components, Design System) |
| `ThemeProvider` | `app/context/theme-context.tsx` | Palette state + CSS custom property updates |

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
