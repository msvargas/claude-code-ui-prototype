# Navigation & Topbar Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add ← → history navigation buttons, sidebar-driven title prefix, last-sync tooltip, and move theme toggle into the user dropdown.

**Architecture:** All changes are isolated to `SgiTopbar` and a new `useSgiTheme` hook. `SgiAppShell` gets a minor addition to pass `backLabel` from route handles. No new routes or data layers.

**Tech Stack:** React 19, React Router 7, SCSS Modules, TypeScript strict, Vitest

**Spec:** `docs/superpowers/specs/2026-04-07-navigation-topbar-design.md`

---

## File Map

| File | Action | Responsibility |
|------|--------|----------------|
| `app/hooks/useSgiTheme.ts` | **Create** | Shared theme hook — read/write/apply SGI theme |
| `app/components/sgi/theme-toggle/ThemeToggle.tsx` | **Modify** | Use `useSgiTheme` instead of inline logic |
| `app/components/sgi/topbar/SgiTopbar.tsx` | **Modify** | All topbar changes: history buttons, title prefix, dropdown, tooltip |
| `app/components/sgi/topbar/sgi-topbar.module.scss` | **Modify** | New styles: histBtn, backPill, themePill, titleAppName |
| `app/components/sgi/app-shell/SgiAppShell.tsx` | **Modify** | Add `backLabel` extraction from route handle, pass to SgiTopbar |
| `app/lib/sgi/format.ts` | **Modify** | Add `formatRelativeTime` utility |
| `app/lib/sgi/format.test.ts` | **Create** | Unit tests for `formatRelativeTime` |

---

## Task 1: Extract `useSgiTheme` hook

The theme logic in `ThemeToggle.tsx` is self-contained but needs to be shared with the dropdown pill. Extract it into a reusable hook.

**Files:**
- Create: `app/hooks/useSgiTheme.ts`
- Modify: `app/components/sgi/theme-toggle/ThemeToggle.tsx`

- [ ] **Step 1: Write the failing test (hook export)**

Create `app/hooks/useSgiTheme.ts` with just the type export to make the import resolvable:

```ts
export type SgiTheme = 'light' | 'dark';
```

Run: `npm run validate`
Expected: passes (no import errors yet)

- [ ] **Step 2: Implement the full hook**

Replace the stub with the complete hook:

```ts
// app/hooks/useSgiTheme.ts
import { useState, useCallback, useEffect } from 'react';

export type SgiTheme = 'light' | 'dark';

const STORAGE_KEY = 'sgi-theme';

export function getStoredTheme(): SgiTheme {
  if (typeof window === 'undefined') return 'light';
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === 'dark' ? 'dark' : 'light';
}

export function applyTheme(theme: SgiTheme): void {
  const root = document.querySelector('[data-sgi]') as HTMLElement | null;
  if (root) {
    root.setAttribute('data-sgi-theme', theme);
  }
  localStorage.setItem(STORAGE_KEY, theme);
}

export function useSgiTheme() {
  const [theme, setTheme] = useState<SgiTheme>('light');

  useEffect(() => {
    const stored = getStoredTheme();
    setTheme(stored);
    applyTheme(stored);
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: SgiTheme = prev === 'light' ? 'dark' : 'light';
      applyTheme(next);
      return next;
    });
  }, []);

  const setExplicit = useCallback((t: SgiTheme) => {
    setTheme(t);
    applyTheme(t);
  }, []);

  return { theme, toggle, setExplicit };
}
```

- [ ] **Step 3: Update ThemeToggle to use the hook**

Replace the full contents of `app/components/sgi/theme-toggle/ThemeToggle.tsx`:

```tsx
import { LuSun, LuMoon } from 'react-icons/lu';
import { useSgiTheme } from '~/hooks/useSgiTheme';
import styles from './theme-toggle.module.scss';

export function ThemeToggle() {
  const { theme, toggle } = useSgiTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={styles.toggleButton}
      onClick={toggle}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      aria-pressed={isDark}
    >
      {isDark ? (
        <LuSun size={14} strokeWidth={2} aria-hidden="true" />
      ) : (
        <LuMoon size={14} strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}
```

- [ ] **Step 4: Validate**

```bash
npm run validate
```

Expected: `Found 1 warning and 0 errors` (the pre-existing todayISO warning only)

- [ ] **Step 5: Commit**

```bash
git add app/hooks/useSgiTheme.ts app/components/sgi/theme-toggle/ThemeToggle.tsx
git commit -m "refactor: extract useSgiTheme hook for shared theme state"
```

---

## Task 2: Add `formatRelativeTime` utility with tests

**Files:**
- Modify: `app/lib/sgi/format.ts`
- Create: `app/lib/sgi/format.test.ts`

- [ ] **Step 1: Write the failing tests first**

Check if `app/lib/sgi/format.ts` already exists. If not, create it empty. Then create:

```ts
// app/lib/sgi/format.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { formatRelativeTime } from './format';

describe('formatRelativeTime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns "hace unos segundos" for < 60 seconds', () => {
    const date = new Date();
    vi.advanceTimersByTime(30_000);
    expect(formatRelativeTime(date)).toBe('hace unos segundos');
  });

  it('returns "hace 3 min" for 3 minutes ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(3 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 3 min');
  });

  it('returns "hace 1 hora" (singular) for 1 hour ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 1 hora');
  });

  it('returns "hace 2 horas" (plural) for 2 hours ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(2 * 60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 2 horas');
  });

  it('returns "hace 1 día" (singular) for 1 day ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(24 * 60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 1 día');
  });

  it('returns "hace 3 días" (plural) for 3 days ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(3 * 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 3 días');
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
npm test -- app/lib/sgi/format.test.ts
```

Expected: FAIL — `formatRelativeTime is not exported from './format'`

- [ ] **Step 3: Add `formatRelativeTime` to `app/lib/sgi/format.ts`**

Open the file and append (after any existing exports):

```ts
export function formatRelativeTime(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'hace unos segundos';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `hace ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `hace ${hours} hora${hours !== 1 ? 's' : ''}`;
  const days = Math.floor(hours / 24);
  return `hace ${days} día${days !== 1 ? 's' : ''}`;
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm test -- app/lib/sgi/format.test.ts
```

Expected: All 6 tests PASS

- [ ] **Step 5: Commit**

```bash
git add app/lib/sgi/format.ts app/lib/sgi/format.test.ts
git commit -m "feat: add formatRelativeTime utility with tests"
```

---

## Task 3: History navigation buttons in the topbar

**Files:**
- Modify: `app/components/sgi/topbar/SgiTopbar.tsx`
- Modify: `app/components/sgi/topbar/sgi-topbar.module.scss`

- [ ] **Step 1: Add history tracking state to SgiTopbar**

At the top of `SgiTopbar.tsx`, add these imports alongside existing ones:

```tsx
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { LuLogOut, LuPanelLeftClose, LuPanelLeftOpen, LuChevronLeft, LuChevronRight } from 'react-icons/lu';
```

Inside the `SgiTopbar` function body, add after the existing `useState` calls:

```tsx
const location = useLocation();
const navigate = useNavigate();
const [historyIndex, setHistoryIndex] = useState(() => window.history.state?.idx ?? 0);

useEffect(() => {
  setHistoryIndex(window.history.state?.idx ?? 0);
}, [location]);

const canGoBack = historyIndex > 0;
const canGoForward = historyIndex < window.history.length - 1;
```

- [ ] **Step 2: Add ← → buttons to the JSX**

In the topbar JSX, find the `<div className={styles.left}>` section. Add the history group **after** the sidebar toggle button and **before** the title:

```tsx
<div className={styles.left}>
  {onToggleSidebar && (
    <button
      type="button"
      className={styles.sidebarToggle}
      onClick={onToggleSidebar}
      aria-label={sidebarCollapsed ? 'Expandir barra lateral' : 'Colapsar barra lateral'}
      aria-pressed={!sidebarCollapsed}
    >
      {sidebarCollapsed ? (
        <LuPanelLeftOpen size={16} strokeWidth={2} aria-hidden="true" />
      ) : (
        <LuPanelLeftClose size={16} strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  )}

  {/* History navigation */}
  <div className={styles.histGroup}>
    <button
      type="button"
      className={styles.histBtn}
      onClick={() => navigate(-1)}
      disabled={!canGoBack}
      aria-label="Ir atrás"
    >
      <LuChevronLeft size={14} strokeWidth={2.5} aria-hidden="true" />
    </button>
    <button
      type="button"
      className={styles.histBtn}
      onClick={() => navigate(1)}
      disabled={!canGoForward}
      aria-label="Ir adelante"
    >
      <LuChevronRight size={14} strokeWidth={2.5} aria-hidden="true" />
    </button>
  </div>

  <div className={styles.topbarSep} aria-hidden="true" />

  <h1 className={styles.title}>{title}</h1>
  {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
</div>
```

- [ ] **Step 3: Add styles to sgi-topbar.module.scss**

After the `.sidebarToggle` block, add:

```scss
// ---- History navigation buttons ----

.histGroup {
  display: flex;
  gap: 2px;
  flex-shrink: 0;
}

.histBtn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  background: none;
  border: 1px solid var(--sgi-color-border);
  border-radius: var(--sgi-radius-sm);
  color: var(--sgi-color-text);
  cursor: pointer;
  transition: background var(--sgi-duration-fast) ease, border-color var(--sgi-duration-fast) ease;

  &:hover:not(:disabled) {
    background: var(--sgi-color-surface);
    border-color: var(--sgi-color-primary);
  }

  &:disabled {
    opacity: 0.25;
    cursor: default;
    pointer-events: none;
  }

  &:focus-visible {
    outline: 2px solid var(--sgi-color-primary);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.topbarSep {
  width: 1px;
  height: 16px;
  background: var(--sgi-color-border);
  flex-shrink: 0;
}
```

- [ ] **Step 4: Validate and manual test**

```bash
npm run validate
```

Expected: 0 errors.

Open `http://localhost:6173`, navigate between modules (Dashboard → Inventory → Billing). Verify:
- ← becomes enabled after navigating away from Dashboard
- ← navigates back correctly
- → becomes enabled after pressing ←
- Both disabled on first load

- [ ] **Step 5: Commit**

```bash
git add app/components/sgi/topbar/SgiTopbar.tsx app/components/sgi/topbar/sgi-topbar.module.scss
git commit -m "feat: add back/forward history navigation buttons to topbar"
```

---

## Task 4: Sidebar-driven title prefix

When the sidebar is collapsed, prepend `LaCajaAI |` to the page title so the user knows which app they're in.

**Files:**
- Modify: `app/components/sgi/topbar/SgiTopbar.tsx`
- Modify: `app/components/sgi/topbar/sgi-topbar.module.scss`

- [ ] **Step 1: Replace the `<h1>` with conditional prefix rendering**

Find the `<h1 className={styles.title}>{title}</h1>` line and replace it with:

```tsx
<div className={styles.titleBlock}>
  {sidebarCollapsed && (
    <>
      <span className={styles.titleAppName}>LaCajaAI</span>
      <span className={styles.titleSep} aria-hidden="true">|</span>
    </>
  )}
  <h1 className={styles.title}>{title}</h1>
</div>
```

- [ ] **Step 2: Add styles**

Add after the existing `.title` block in `sgi-topbar.module.scss`:

```scss
.titleBlock {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
}

.titleAppName {
  font-size: 17px;
  font-weight: var(--sgi-font-weight-bold);
  color: var(--sgi-color-primary);
  white-space: nowrap;
  flex-shrink: 0;
}

.titleSep {
  font-size: 17px;
  font-weight: 300;
  color: var(--sgi-color-muted);
  flex-shrink: 0;
  user-select: none;
}
```

Update the existing `.title` rule to remove `overflow: hidden` and `text-overflow: ellipsis` (now handled by `.titleBlock`):

```scss
.title {
  font-size: 17px;
  font-weight: var(--sgi-font-weight-bold);
  color: var(--sgi-color-text);
  line-height: 1.2;
  margin: 0;
  padding: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

(`.title` stays the same — it's already correct.)

- [ ] **Step 3: Validate and manual test**

```bash
npm run validate
```

Expected: 0 errors.

Open `http://localhost:6173`. Collapse the sidebar with the toggle button. Verify:
- Sidebar collapsed: topbar shows `LaCajaAI | Dashboard`
- Sidebar expanded: topbar shows just `Dashboard`
- Works on all modules (Inventory, Billing, etc.)

- [ ] **Step 4: Commit**

```bash
git add app/components/sgi/topbar/SgiTopbar.tsx app/components/sgi/topbar/sgi-topbar.module.scss
git commit -m "feat: show LaCajaAI prefix in topbar title when sidebar is collapsed"
```

---

## Task 5: Move theme toggle to dropdown + remove date

**Files:**
- Modify: `app/components/sgi/topbar/SgiTopbar.tsx`
- Modify: `app/components/sgi/topbar/sgi-topbar.module.scss`

- [ ] **Step 1: Add `useSgiTheme` to SgiTopbar imports**

Add to the import block at the top:

```tsx
import { useSgiTheme } from '~/hooks/useSgiTheme';
import type { SgiTheme } from '~/hooks/useSgiTheme';
```

Remove this import (no longer needed at top level):

```tsx
import { ThemeToggle } from '~/components/sgi/theme-toggle/ThemeToggle';
```

- [ ] **Step 2: Add theme state inside the component**

Add after the existing `useState` calls inside `SgiTopbar`:

```tsx
const { theme, setExplicit: setTheme } = useSgiTheme();
const isDark = theme === 'dark';
```

Also remove the existing `formattedDate` state, `formatDateEs` function, and its `useEffect`. Delete these lines entirely:

```tsx
// DELETE this function (before the component):
function formatDateEs(date: Date): string { ... }

// DELETE this state:
const [formattedDate, setFormattedDate] = useState('');

// DELETE this effect:
useEffect(() => {
  setFormattedDate(formatDateEs(new Date()));
}, []);
```

- [ ] **Step 3: Remove ThemeToggle and date from the topbar right section**

Find the `<div className={styles.right}>` section. Remove:
- `<ThemeToggle />` component
- The `{formattedDate && (<time ...>)}` block

The right section should now only contain the sync badge and user menu:

```tsx
<div className={styles.right}>
  <span
    className={styles.syncBadge}
    role="status"
    aria-label="Estado de sincronizacion: sincronizado"
  >
    <svg
      className={styles.syncDot}
      viewBox="0 0 8 8"
      width="8"
      height="8"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="4" cy="4" r="3" fill="currentColor" />
    </svg>
    Sincronizado
  </span>

  {/* User avatar + dropdown */}
  <div className={styles.userMenuWrap} ref={menuRef}>
    ...
  </div>
</div>
```

- [ ] **Step 4: Add theme pill to the user dropdown**

Inside `{userMenuOpen && (<div className={styles.userDropdown}>...)}`, add the theme row between the divider and the logout button:

```tsx
{userMenuOpen && (
  <div className={styles.userDropdown} role="menu">
    <div className={styles.userDropdownHeader}>
      <span className={styles.userDropdownName}>{userName}</span>
      <span className={styles.userDropdownRole}>{ROLE_LABELS[role]}</span>
    </div>
    <div className={styles.userDropdownDivider} aria-hidden="true" />

    {/* Theme row */}
    <div className={styles.userDropdownThemeRow}>
      <span className={styles.userDropdownThemeLabel}>Tema</span>
      <div className={styles.themePill} role="group" aria-label="Seleccionar tema">
        <button
          type="button"
          className={`${styles.themePillOpt} ${!isDark ? styles.themePillOptActive : ''}`}
          onClick={() => setTheme('light' as SgiTheme)}
          aria-pressed={!isDark}
        >
          Claro
        </button>
        <button
          type="button"
          className={`${styles.themePillOpt} ${isDark ? styles.themePillOptActive : ''}`}
          onClick={() => setTheme('dark' as SgiTheme)}
          aria-pressed={isDark}
        >
          Oscuro
        </button>
      </div>
    </div>

    <div className={styles.userDropdownDivider} aria-hidden="true" />
    <button
      type="button"
      className={styles.userDropdownLogout}
      onClick={handleLogout}
      role="menuitem"
    >
      <LuLogOut size={13} strokeWidth={2} aria-hidden="true" />
      <span>Cerrar sesion</span>
    </button>
  </div>
)}
```

- [ ] **Step 5: Add theme pill styles to SCSS**

Add after `.userDropdownLogout`:

```scss
// ---- Theme pill in dropdown ----

.userDropdownThemeRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 4px;
}

.userDropdownThemeLabel {
  font-size: 13px;
  color: var(--sgi-color-text);
}

.themePill {
  display: flex;
  background: var(--sgi-color-surface);
  border: 1px solid var(--sgi-color-border);
  border-radius: var(--sgi-radius-full);
  padding: 2px;
  gap: 2px;
}

.themePillOpt {
  padding: 3px 10px;
  border-radius: var(--sgi-radius-full);
  border: none;
  background: none;
  font-size: 11px;
  font-weight: var(--sgi-font-weight-semibold);
  font-family: var(--sgi-font-primary);
  color: var(--sgi-color-muted);
  cursor: pointer;
  transition: background var(--sgi-duration-fast) ease, color var(--sgi-duration-fast) ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.themePillOptActive {
  background: var(--sgi-color-primary);
  color: var(--sgi-primitive-white);
}
```

Also remove the now-unused `.dateText` style block from the SCSS.

- [ ] **Step 6: Validate and manual test**

```bash
npm run validate
```

Expected: 0 errors.

Open `http://localhost:6173`, click the user avatar. Verify:
- Dropdown shows: name/role → Tema pill → Cerrar sesión
- No date row visible
- Clicking `Claro` / `Oscuro` switches the theme
- The theme toggle button is gone from the topbar main bar

- [ ] **Step 7: Commit**

```bash
git add app/components/sgi/topbar/SgiTopbar.tsx app/components/sgi/topbar/sgi-topbar.module.scss
git commit -m "feat: move theme toggle to user dropdown, remove date from topbar"
```

---

## Task 6: Sync badge last-sync tooltip

Show when the last sync happened as a native tooltip on the sync badge.

**Files:**
- Modify: `app/components/sgi/topbar/SgiTopbar.tsx`

- [ ] **Step 1: Import `formatRelativeTime` and add `lastSyncedAt` state**

Add to imports at top of `SgiTopbar.tsx`:

```tsx
import { formatRelativeTime } from '~/lib/sgi/format';
```

Add inside the component body (after existing state):

```tsx
const [lastSyncedAt] = useState(() => new Date());
```

- [ ] **Step 2: Add `title` attribute to the sync badge**

Find the `<span className={styles.syncBadge}` element and add the `title` prop:

```tsx
<span
  className={styles.syncBadge}
  role="status"
  aria-label="Estado de sincronizacion: sincronizado"
  title={`Última sincronización: ${formatRelativeTime(lastSyncedAt)}`}
>
```

- [ ] **Step 3: Validate and manual test**

```bash
npm run validate
```

Expected: 0 errors.

Open `http://localhost:6173`, hover over the `● Sincronizado` badge. Verify:
- Native browser tooltip appears: `Última sincronización: hace unos segundos`

- [ ] **Step 4: Commit**

```bash
git add app/components/sgi/topbar/SgiTopbar.tsx
git commit -m "feat: add last sync time tooltip to sync badge"
```

---

## Task 7: Contextual back label pill via route handle

Enables future detail routes to show `← Inventario` next to the history buttons.

**Files:**
- Modify: `app/components/sgi/app-shell/SgiAppShell.tsx`
- Modify: `app/components/sgi/topbar/SgiTopbar.tsx`
- Modify: `app/components/sgi/topbar/sgi-topbar.module.scss`

- [ ] **Step 1: Add `backLabel` to RouteHandle in SgiAppShell**

In `app/components/sgi/app-shell/SgiAppShell.tsx`, update the `RouteHandle` interface:

```tsx
interface RouteHandle {
  title?: string;
  subtitle?: string;
  backLabel?: string;
}
```

Extract it from the handle and pass to SgiTopbar:

```tsx
const title = handle.title ?? 'Dashboard';
const subtitle = handle.subtitle;
const backLabel = handle.backLabel;  // add this line
```

Update the `<SgiTopbar>` call:

```tsx
<SgiTopbar
  title={title}
  subtitle={subtitle}
  backLabel={backLabel}
  sidebarCollapsed={isCollapsed}
  onToggleSidebar={toggleSidebar}
/>
```

- [ ] **Step 2: Add `backLabel` prop to SgiTopbarProps**

In `SgiTopbar.tsx`, update the props interface:

```tsx
interface SgiTopbarProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly backLabel?: string;
  readonly sidebarCollapsed?: boolean;
  readonly onToggleSidebar?: () => void;
}
```

Update the destructure:

```tsx
export function SgiTopbar({ title, subtitle, backLabel, sidebarCollapsed, onToggleSidebar }: SgiTopbarProps) {
```

- [ ] **Step 3: Render back pill when backLabel is present**

In the JSX, between the history group and the topbar separator, add:

```tsx
{/* Back pill — only on detail routes that set handle.backLabel */}
{backLabel && (
  <>
    <button
      type="button"
      className={styles.backPill}
      onClick={() => navigate(-1)}
      aria-label={`Volver a ${backLabel}`}
    >
      <LuChevronLeft size={11} strokeWidth={2.5} aria-hidden="true" />
      {backLabel}
    </button>
    <div className={styles.topbarSep} aria-hidden="true" />
  </>
)}
```

The full left section now reads:

```tsx
<div className={styles.left}>
  {onToggleSidebar && (
    <button type="button" className={styles.sidebarToggle} ...>...</button>
  )}
  <div className={styles.histGroup}>
    <button className={styles.histBtn} onClick={() => navigate(-1)} disabled={!canGoBack} aria-label="Ir atrás">
      <LuChevronLeft size={14} strokeWidth={2.5} aria-hidden="true" />
    </button>
    <button className={styles.histBtn} onClick={() => navigate(1)} disabled={!canGoForward} aria-label="Ir adelante">
      <LuChevronRight size={14} strokeWidth={2.5} aria-hidden="true" />
    </button>
  </div>
  {backLabel && (
    <>
      <button type="button" className={styles.backPill} onClick={() => navigate(-1)} aria-label={`Volver a ${backLabel}`}>
        <LuChevronLeft size={11} strokeWidth={2.5} aria-hidden="true" />
        {backLabel}
      </button>
      <div className={styles.topbarSep} aria-hidden="true" />
    </>
  )}
  <div className={styles.topbarSep} aria-hidden="true" />
  <div className={styles.titleBlock}>
    {sidebarCollapsed && (
      <>
        <span className={styles.titleAppName}>LaCajaAI</span>
        <span className={styles.titleSep} aria-hidden="true">|</span>
      </>
    )}
    <h1 className={styles.title}>{title}</h1>
  </div>
  {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
</div>
```

- [ ] **Step 4: Add `.backPill` style**

Add in `sgi-topbar.module.scss` after `.topbarSep`:

```scss
// ---- Contextual back label pill ----

.backPill {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 3px 10px 3px 6px;
  border-radius: var(--sgi-radius-full);
  border: 1px solid var(--sgi-color-border);
  background: none;
  font-size: 11px;
  font-family: var(--sgi-font-primary);
  color: var(--sgi-color-muted);
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: border-color var(--sgi-duration-fast) ease, color var(--sgi-duration-fast) ease;

  &:hover {
    border-color: var(--sgi-color-primary);
    color: var(--sgi-color-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--sgi-color-primary);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
```

- [ ] **Step 5: Validate**

```bash
npm run validate
```

Expected: 0 errors.

Manual verification: no visible change in the app (no routes have `backLabel` yet). The feature activates when a future detail route adds `backLabel: 'Inventario'` to its handle.

- [ ] **Step 6: Final build check**

```bash
npm run build
```

Expected: Build completes with `✓ built`.

- [ ] **Step 7: Commit**

```bash
git add app/components/sgi/app-shell/SgiAppShell.tsx app/components/sgi/topbar/SgiTopbar.tsx app/components/sgi/topbar/sgi-topbar.module.scss
git commit -m "feat: add contextual back label pill support via route handle.backLabel"
```
