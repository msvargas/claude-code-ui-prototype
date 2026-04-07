# Navigation & Topbar Redesign — Design Spec

**Date:** 2026-04-07
**Status:** Approved
**Scope:** `SgiTopbar`, `SgiAppShell`, route handles

---

## 1. Context

LaCaja AI is a **desktop-first** SGI (Sistema de Gestión Integral) designed to scale to any Colombian small business (pharmacies, hardware stores, bars, chemical distributors, etc.). The current topbar lacks back/forward navigation and has too many items at the top level (date, theme toggle). This spec defines the redesign.

---

## 2. Navigation System — Back / Forward Buttons

### 2.1 Mechanism

Use React Router's `useNavigate` hook with numeric deltas:
- `useNavigate(-1)` → go back
- `useNavigate(1)` → go forward
- `window.history.state.idx` tracks current position in the history stack

### 2.2 Button states

| Condition | ← button | → button |
|-----------|----------|----------|
| No history (app just opened, or navigated directly) | Disabled | Disabled |
| Has previous history entry | Enabled | Disabled |
| User pressed ← and has forward entry available | Enabled | Enabled |
| At the most recent entry | Enabled | Disabled |

Disabled state: `opacity: 0.3`, `cursor: default`, `pointer-events: none`.
Enabled state: `border: 1px solid #c5c4e0`, hover shows `background: var(--sgi-color-surface)`.

### 2.3 Placement

Both buttons live in the topbar's left section:
```
[sidebar-toggle] [← →] [separator] [back-pill?] [separator?] [page title]
```

### 2.4 Contextual back label (detail views only)

When a route is marked as a **detail view** via its `handle`, a pill label appears between the buttons and the title:

```
← Inventario
```

- Clicking the pill calls `navigate(-1)` — same as the ← button
- Only renders when `handle.backLabel` is set on the current route
- Does not appear on root-level module routes

```ts
export const handle = {
  title: 'Losartan 50mg',
  backLabel: 'Inventario',   // triggers the contextual pill
};
```

### 2.5 History state tracking

React Router does not expose a `canGoBack` boolean. Track it via:

```tsx
const location = useLocation();
const navigate = useNavigate();
const [historyIndex, setHistoryIndex] = useState(window.history.state?.idx ?? 0);

useEffect(() => {
  setHistoryIndex(window.history.state?.idx ?? 0);
}, [location]);

const canGoBack = historyIndex > 0;
const canGoForward = historyIndex < (window.history.length - 1);
```

`window.history.state.idx` is populated by React Router v6+ on every navigation. Resets on hard refresh — acceptable behavior.

---

## 3. Topbar Redesign

### 3.1 New layout

```
LEFT:   [sidebar-toggle] [← →] [sep] [back-pill?] [sep?] [title]
RIGHT:  [sync-badge] [user-avatar]
```

**Removed from the topbar main bar:**
- Date string
- ThemeToggle component

### 3.2 Title format — sidebar-state-driven

The title prefix depends on whether the sidebar is **collapsed**, not on which route is active:

| Sidebar state | Title shown |
|---------------|-------------|
| Expanded | Just the page title: `Inventario`, `Facturación`, etc. |
| Collapsed | App name + page title: `LaCajaAI \| Inventario`, `LaCajaAI \| Dashboard` |

**Rationale:** When the sidebar is expanded, the app logo/name is visible in the sidebar header — no need to repeat it in the topbar. When collapsed, the sidebar disappears and the topbar is the only place to show brand orientation.

Implementation: `SgiTopbar` already receives `sidebarCollapsed` as a prop — use it directly to conditionally render the `LaCajaAI |` prefix. No route handle changes needed.

The `|` separator uses `--sgi-color-muted`, `font-weight: 300`.

### 3.3 Sync badge — last sync tooltip

The sync badge stays in the topbar (`● Sincronizado`). The date is removed from the badge label.

Instead, **hovering the sync badge shows a native tooltip** with the last sync time:

```
Última sincronización: hace 3 min
```

- Rendered via `title` attribute on the badge element (native browser tooltip — zero JS, zero DOM)
- The time is calculated from a `lastSyncedAt: Date` value stored in component state (set to `new Date()` on mount, updated when a sync event occurs)
- Format: relative time — `hace 3 min`, `hace 1 hora`, `hace 2 días`

### 3.4 User dropdown — updated structure

The existing dropdown (name, role, logout) gains one row and removes the date:

| Row | Content |
|-----|---------|
| Tema | Inline pill toggle: `Claro` / `Oscuro` |

Dropdown structure (top to bottom):
1. User name + role (existing)
2. Divider
3. **Tema** row — `[Claro] [Oscuro]` pill toggle
4. Divider
5. Cerrar sesión (existing)

The `ThemeToggle` component logic moves into this dropdown row. The pill reflects the active theme and switches on click.

---

## 4. Component Changes

| Component | Change |
|-----------|--------|
| `SgiTopbar.tsx` | Add `← →` buttons + history tracking. Update title logic (sidebar-state-driven prefix). Remove date + standalone ThemeToggle. Add theme pill to dropdown. Add sync tooltip. |
| `SgiTopbar` props | No new props needed — `sidebarCollapsed` already exists. Add `backLabel?: string` extracted from route handle inside the component. |
| `SgiAppShell.tsx` | No changes needed. |
| `RouteHandle` interface | Add `backLabel?: string` for future detail routes. |
| `ThemeToggle.tsx` | Refactor to export the toggle logic/state separately so it can be used inside the dropdown pill without the icon-button wrapper. |
| Route handles | No changes needed for existing routes. Future detail routes add `backLabel`. |

---

## 5. Scope

**In scope:**
- ← → buttons in topbar with correct enabled/disabled state
- Contextual back label pill on detail routes via `handle.backLabel`
- Title format driven by `sidebarCollapsed` state (not route)
- Theme toggle moved into user dropdown as a pill
- Last sync time as tooltip on sync badge
- Date removed from all visible surfaces

**Out of scope:**
- Breadcrumb navigation (deferred — no deep nested routes yet)
- Keyboard shortcuts for back/forward (future)
- Persisting history across page reloads
- Real sync events (tooltip uses mount time as placeholder until sync infra exists)

---

## 6. Files to Modify

```
app/components/sgi/topbar/SgiTopbar.tsx          — main changes
app/components/sgi/topbar/sgi-topbar.module.scss — style changes
app/components/sgi/theme-toggle/ThemeToggle.tsx  — extract logic for reuse in dropdown
```
