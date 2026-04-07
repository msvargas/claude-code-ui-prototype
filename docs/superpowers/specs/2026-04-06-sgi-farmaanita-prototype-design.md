# LaCaja AI — SGI Farma Anita Prototype Design Spec

> Navigable prototype of the Fase 1 SGI for Farma Anita pharmacy.
> Built inside the existing React prototype project (`lacaja-ai-app-prototype`).

---

## 1. Scope

### Core Screens (full fidelity)

| Screen | Route | Description |
|--------|-------|-------------|
| Login | `/` | Split layout: purple brand panel + form with role selector |
| Dashboard | `/dashboard` | KPIs (revenue hero), area chart, donut, tables |
| Inventory | `/inventory` | Toolbar + sortable 9-column data table + product modal |
| Billing | `/billing` | Invoice history + 320px creation panel |

### Placeholder Screens (navigable empty state)

| Screen | Route |
|--------|-------|
| Clientes | `/clients` |
| Cotizaciones | `/quotes` |
| Gastos y Caja | `/expenses` |
| Servicios Clinicos | `/services` |
| Movimientos | `/movements` |
| Reportes | `/reports` |
| Migracion Excel | `/migration` |

Each placeholder uses the `EmptyState` component: module icon + "Modulo en desarrollo" + contextual description + CTA to the most relevant active module.

---

## 2. Architecture

### Routing

File-based routing via `@react-router/fs-routes`. The SGI lives inside the macOS Desktop layout (`_desktop`).

```
app/routes/
├── _desktop/route.tsx                  # MacWindow chrome (existing)
├── _desktop._index.tsx                 # / → Login screen
├── _desktop._app/route.tsx             # Pathless layout → SGI App Shell
├── _desktop._app.dashboard.tsx         # /dashboard
├── _desktop._app.inventory.tsx         # /inventory
├── _desktop._app.billing.tsx           # /billing
├── _desktop._app.clients.tsx           # /clients (placeholder)
├── _desktop._app.quotes.tsx            # /quotes (placeholder)
├── _desktop._app.expenses.tsx          # /expenses (placeholder)
├── _desktop._app.services.tsx          # /services (placeholder)
├── _desktop._app.movements.tsx         # /movements (placeholder)
├── _desktop._app.reports.tsx           # /reports (placeholder)
└── _desktop._app.migration.tsx         # /migration (placeholder)
```

- `_desktop._app/route.tsx` is a **pathless layout** — adds SGI sidebar + topbar without a URL segment
- Login at `/` renders directly inside MacWindow (no SGI sidebar)
- After login, navigate to `/dashboard` which renders inside SGI App Shell inside MacWindow
- **Note:** `_desktop._index.tsx` currently renders the prototype home page. The login screen replaces this content. The original home content is preserved — navigating to the control panel via Apple icon still works.

### Control Panel Integration

Individual SGI components are also accessible in the control panel (`/ui-ux`) for isolated development:

```
app/routes/
├── ui-ux.components.sgi-kpi-card/      # KPI card component
├── ui-ux.components.sgi-data-table/    # Data table component
├── ui-ux.components.sgi-sidebar/       # SGI sidebar component
└── ...etc
```

The existing control panel sidebar (`app/components/sidebar/Sidebar.tsx`) gets new entries under a "LaCaja AI" section.

### Auth Context

Lightweight React Context for prototype role switching:

```typescript
interface SgiAuthState {
  readonly isLoggedIn: boolean;
  readonly role: 'admin' | 'member';
  readonly userName: string;
  readonly userInitials: string;
}
```

- No real authentication — state managed via `useState` in context provider
- Login sets role + redirects to `/dashboard`
- Logout clears state + redirects to `/`
- Role controls sidebar visibility (admin sees Movimientos, Reportes, Migracion)

### Mock Data

Static typed constants in `app/data/`:

| File | Content | Count |
|------|---------|-------|
| `products.ts` | Pharmacy products with name, presentacion, costo, venta, stock, minimo, vencimiento, lab, barcode, margin | 15-20 |
| `invoices.ts` | Sample invoices with items, client, payment method, date, consecutive number | 8-10 |
| `clients.ts` | Sample clients with name, cedula, tipo, telefono, direccion | 5-8 |

All data uses realistic Colombian pharmacy values: COP prices, Bucaramanga addresses, Colombian cedula numbers, real lab names (Genfar, MK, La Sante, Tecnoquimicas).

### Design Token Scoping

LaCaja AI tokens live in `app/styles/sgi-tokens.css`, scoped under `[data-sgi]` to avoid conflicts with the prototype shell's OKLCH tokens:

```css
[data-sgi] {
  --sgi-color-primary: #4845A8;
  --sgi-color-primary-dark: #1C1A3E;
  --sgi-color-primary-light: #B0AEE0;
  --sgi-color-surface: #F4F4FA;
  --sgi-color-card: #FFFFFF;
  --sgi-color-border: #DDDDF0;
  --sgi-color-text: #1C1A3E;
  --sgi-color-muted: #6B6B90;
  --sgi-color-success: #15803D;
  --sgi-color-warning: #B45309;
  --sgi-color-danger: #B91C1C;
  /* ... full token set from DESIGN.md / .kb/design/tokens.md */
}
```

IBM Plex Sans and IBM Plex Mono loaded via Google Fonts for the SGI scope only. The prototype shell keeps its system font.

---

## 3. Component Inventory

### Shell Components

| Component | Location | Description |
|-----------|----------|-------------|
| `SgiAppShell` | `app/components/sgi/app-shell/` | Layout wrapper: sidebar + topbar + `<Outlet/>`. Adds `data-sgi` attribute. |
| `SgiSidebar` | `app/components/sgi/sidebar/` | 220px, `#1C1A3E` background. Logo ("C" + "Farma Anita" + "LaCaja AI"), user badge, nav sections (Principal, Gestion, Administracion), active states, stock badge counter on Inventario. Logout at bottom. |
| `SgiTopbar` | `app/components/sgi/topbar/` | 56px, white background, page title (17px bold), right side: sync badge (green pill) + date string. |

### Data Display

| Component | Description |
|-----------|-------------|
| `KpiCard` | 3px accent line (semantic color), label (11px uppercase muted), value (24px mono bold), subtitle. Accepts `accent` prop: `'primary' \| 'success' \| 'danger' \| 'warning'`. Hero variant: 2fr width, 32px value, sub-metrics row. |
| `DataTable` | Sortable headers (10px uppercase, sort arrows), row hover (`#F4F4FA`), low-stock row tint (4% red), monospace prices, footer with count + totals. |
| `Badge` | Pill (9999px radius), 12px weight-600. Variants: `success`, `warning`, `danger`, `info`. Translucent status-color backgrounds. |

### Form & Actions

| Component | Description |
|-----------|-------------|
| `Button` | Primary (`#4845A8`, white text, brand shadow), secondary (border, muted text), danger (`#B91C1C`), icon-only (30x30). All 44px min height. |
| `Input` | 44px height, `#F4F4FA` bg, 1.5px border, 8px radius. Focus: border → `#4845A8`, bg → white. |
| `SearchInput` | Input with leading search icon (16px, muted). |
| `Select` | Dropdown styled as Input with trailing chevron. |
| `QuantityControl` | -/+ buttons flanking an editable input field (44px wide). Stock indicator in subtitle. Validates against max stock. |

### Feedback

| Component | Description |
|-----------|-------------|
| `Modal` | 520px, 16px radius, 32px padding, blur overlay. Slide-up 300ms ease. Header: title + close circle. Footer: right-aligned buttons with top border. |
| `Toast` | Fixed top-right, 8px radius, slide from right. Success (green), error (red), info (purple). Auto-dismiss 3s. Shows icon + title + subtitle. |
| `EmptyState` | Centered: module icon (muted, 48px in rounded square) + heading + description + optional CTA button. |

### Billing-Specific

| Component | Description |
|-----------|-------------|
| `InvoicePanel` | 380px (320px in prototype scale) sidebar panel: client search, product search, item list with `QuantityControl`, payment pill selector, totals box, confirm button. |
| `InvoicePreview` | Print-ready receipt layout in modal: pharmacy header, invoice number, client, date, item list, dashed borders, total in purple mono. "Imprimir" + "Cerrar" buttons. |
| `PaymentSelector` | 3-option pill group: Efectivo / Transferencia / Datafono. Active: purple border + tint. |

### Composite

| Component | Description |
|-----------|-------------|
| `Toolbar` | Flex row: search + filters + action buttons. Consistent 38px height for all elements. |
| `Card` | White surface, 1px border, 12px radius, no shadow. Optional header with title + action. |
| `Fab` | Fixed bottom-right, 44px circle, `#4845A8`, Plus icon. Tooltip "Nueva Factura" on hover. Navigates to `/billing`. |

---

## 4. Screen Specifications

### 4.1 Login (`/`)

**Layout:** Split — left 44% purple (#4845A8) panel + right 56% white form panel.

**Left panel:**
- Logo: "C" in 64px rounded square (rgba white 15% bg)
- "LaCaja AI" title (20px bold white)
- "Sistema de Gestion Integral" subtitle (14px white 70%)
- "Tu negocio bajo control." tagline (16px white 85%)
- 3 feature bullets at bottom: Lucide `Check` SVG icon (16px, white) + text (14px, white 80%)
  - "Inventario en tiempo real"
  - "Facturacion No POS"
  - "Reportes de rentabilidad"

**Right panel:**
- "Iniciar sesion" heading (20px bold)
- "Selecciona tu perfil y accede al sistema" (14px muted)
- Role selector: 2-column grid, each card with Lucide icon + role name + description
  - Administrador: `Users` icon, "Acceso total" — active: purple border + tint
  - Auxiliar: `User` icon, "Operativo de farmacia"
- Email input (placeholder: admin@farmaanita.com)
- Password input with Lucide `Eye`/`EyeOff` toggle
- "Ingresar" primary button (full width)
- "Nada se pierde. Todo se controla." (14px muted, centered)

**Behavior:** Selecting role + clicking Ingresar → sets AuthContext → navigates to `/dashboard`.

### 4.2 Dashboard (`/dashboard`)

**Layout:** SGI App Shell (sidebar + topbar) + content area.

**Row 1 — KPIs (grid: 2fr 1fr 1fr 1fr):**
- **Ganancia Neta (hero, 2fr):** Green accent line, 32px value in green mono, sub-metrics: "Ventas: $1.450.000 · Gastos: $870.000"
- Medicamentos: Purple accent, "248", "En catalogo"
- Stock Bajo: Red accent, "12" in red, "Requieren atencion"
- Facturas Hoy: Purple accent, "8", "+23% vs ayer" in green

**Row 2 — Charts (grid: 3fr 1fr):**
- **Ventas de la Semana** (Recharts `AreaChart`): Purple line + gradient fill, dot markers, 7-day x-axis (Lun-Hoy), minimal grid lines. "7 dias" badge pill.
- **Metodos de Pago** (Recharts `PieChart`): Donut with semantic colors (green=Efectivo 55%, purple=Transferencia 28%, amber=Datafono 17%). Center: "$1.450.000 Total hoy". Legend below.

**Row 3 — Tables (grid: 3fr 2fr):**
- **Ventas Recientes:** 4 rows, columns: Factura (mono bold), Cliente, Total (mono bold right-aligned), Pago (status badge). "Ver todas →" link with ChevronRight icon.
- **Stock Bajo:** "12 alertas" danger badge. Columns: Producto (bold), Stock (badge), Min. Low-stock rows with 4% red tint.

**FAB:** Bottom-right, "Nueva Factura" tooltip, navigates to `/billing`.

### 4.3 Inventory (`/inventory`)

**Topbar:** "Inventario de Medicamentos" + "248 productos" count.

**Toolbar:**
- SearchInput: "Buscar por nombre o codigo..." (max-width 300px)
- Lab filter dropdown: Lucide `Filter` icon + "Laboratorio" + chevron
- Print icon button: Lucide `Printer`
- "Nuevo producto" primary button: Plus icon + text (margin-left: auto)

**Data table (9 columns):**

| Column | Alignment | Style |
|--------|-----------|-------|
| Producto | left | bold, #1C1A3E |
| Presentacion | left | muted |
| Precio | right | monospace bold |
| Stock | center | Badge (green ≥ min, warning near min, danger ≤ min) |
| Min | center | muted |
| Vence | left | red bold if < 90 days |
| Margen | right | green mono (or warning if < 20%) |
| Lab | left | muted, 11px |
| Actions | center | Edit + Trash icon buttons (26px visual, 44px hit area) |

Low-stock rows: 4% red background tint.
Footer: "Mostrando X de Y productos" + "Valor total inventario: $XX.XXX.XXX" (mono).

**Product modal (triggered by "Nuevo producto"):**
- 520px, 2-column form grid
- Fields: Nombre (full), Presentacion (full), Precio costo / Precio venta (side-by-side), auto-calculated Margen row, Stock actual / Stock minimo (side-by-side, default min: 10), Fecha vencimiento / Laboratorio (side-by-side), Codigo de barras (full, optional, with barcode icon)
- Footer: Cancelar + "Guardar producto" primary with Check icon

### 4.4 Billing (`/billing`)

**Topbar:** "Facturacion No POS" + "8 facturas hoy" count.

**Split layout:** Left (flex: 1) + Right (320px).

**Left — Invoice history:**
- Card with header "Facturas del Dia" + invoice search input
- Table: No. (mono bold), Cliente, Items (count), Total (mono bold right), Pago (badge)

**Right — Invoice creation panel (InvoicePanel):**
1. "Nueva Factura" heading (15px bold)
2. Client search: SearchInput with pre-filled client name
3. Product search: Plus icon + "Nombre o codigo de barras..."
4. Item list: Cards with product name, subtitle (lab · price · stock count in green), QuantityControl (editable center input), line total (mono)
5. Payment selector: 3 pills (Efectivo / Transferencia / Datafono)
6. Totals box: Subtotal (muted) + Total (14px bold purple mono)
7. "Confirmar factura" primary button with Check icon

**Interaction states:**
- **Stock = 0 in search:** Product grayed out (opacity 0.45), "Sin stock" danger badge, not selectable
- **Qty > stock:** Red border on input, + disabled, inline error "Solo quedan X unidades en stock" with AlertCircle icon
- **Success:** Green toast "Factura F-XXX creada" (3s auto-dismiss) → Invoice preview modal opens (receipt layout with Imprimir + Cerrar)

**Sale flow: 3 steps max.** Select client → Add products → Confirm. All visible simultaneously.

---

## 5. Shared Interaction Patterns

### Focus Ring
2px solid `#4845A8`, 2px offset on all focusable elements. `:focus-visible` only.

### Motion
Per DESIGN.md section 8:
- Page section: fade in + translateY 8px, 300ms ease
- Modal: slide up 24px + fade, 300ms ease
- Toast: slide from right 100px, 300ms ease
- Button hover: brightness 1.06, 200ms
- Nav item hover: bg opacity change, 150ms
- Sync badge: scale pulse 1→1.15→1, 600ms, 3 times on load

### Responsive (within MacWindow)
The prototype renders inside a resizable MacWindow. The SGI adapts:
- Window ≥ 900px: Full layout (220px sidebar + content)
- Window 600-900px: Sidebar shrinks to icon-only (60px), KPIs 2-column
- Window < 600px: Sidebar becomes drawer, KPIs single column, billing panel stacks below

### Empty State Pattern
```
┌──────────────────────────┐
│    [Module Icon 48px]    │
│                          │
│   Modulo en desarrollo   │
│                          │
│   Contextual description │
│   about what this module │
│   will offer.            │
│                          │
│   [CTA → Active Module]  │
└──────────────────────────┘
```

---

## 6. Design Constraints (Non-Negotiable)

From DESIGN.md — these must be enforced during implementation:

- **No raw hex** in components — always `var(--sgi-*)` tokens
- **No emojis** — all icons are Lucide SVG via `react-icons/lu`
- **No shadows** on cards/containers — depth via border + surface contrast only (exception: primary button brand glow)
- **No gradients** on surfaces
- **Minimum body text:** 16px. Minimum any text: 12px.
- **Totals/KPIs:** minimum 24px monospace
- **COP format:** `$1.250.000` (period separator, no decimals, IBM Plex Mono)
- **Touch targets:** 44x44px minimum (visual element can be smaller, hit area must reach 44px)
- **WCAG AA:** 4.5:1 contrast for text, 3:1 for UI components
- **Font:** IBM Plex Sans (UI) + IBM Plex Mono (prices, codes, IDs) only
- **Icons:** Lucide (`react-icons/lu`), 20px nav / 16px inline / 14px table actions
- **Roles in code:** `admin` / `member` — never `jefe` / `auxiliar`

---

## 7. Dependencies

| Package | Purpose | Status |
|---------|---------|--------|
| `recharts` | Area chart + Pie/Donut chart on dashboard | New dependency |
| `react-icons` | Lucide icons (`react-icons/lu`) | Already installed |
| `react-router` | File-based routing | Already installed |

IBM Plex Sans/Mono loaded via `<link>` in `app/root.tsx` (Google Fonts).

---

## 8. File Structure

```
app/
├── styles/
│   └── sgi-tokens.css              # LaCaja AI design tokens (scoped)
├── components/sgi/
│   ├── app-shell/                   # SgiAppShell + .module.scss
│   ├── sidebar/                     # SgiSidebar + .module.scss
│   ├── topbar/                      # SgiTopbar + .module.scss
│   ├── kpi-card/                    # KpiCard + .module.scss
│   ├── data-table/                  # DataTable + .module.scss
│   ├── badge/                       # Badge + .module.scss
│   ├── button/                      # Button + .module.scss
│   ├── input/                       # Input, SearchInput + .module.scss
│   ├── select/                      # Select + .module.scss
│   ├── quantity-control/            # QuantityControl + .module.scss
│   ├── modal/                       # Modal + .module.scss
│   ├── toast/                       # Toast + .module.scss
│   ├── card/                        # Card + .module.scss
│   ├── toolbar/                     # Toolbar + .module.scss
│   ├── empty-state/                 # EmptyState + .module.scss
│   ├── fab/                         # Fab + .module.scss
│   ├── invoice-panel/               # InvoicePanel + .module.scss
│   ├── invoice-preview/             # InvoicePreview + .module.scss
│   └── payment-selector/            # PaymentSelector + .module.scss
├── context/
│   └── sgi-auth-context.tsx         # Auth state for role switching
├── data/
│   ├── products.ts                  # 15-20 pharmacy products
│   ├── invoices.ts                  # 8-10 sample invoices
│   └── clients.ts                   # 5-8 sample clients
├── routes/
│   ├── _desktop._index.tsx          # Login
│   ├── _desktop._app/route.tsx      # SGI App Shell layout
│   ├── _desktop._app.dashboard.tsx  # Dashboard
│   ├── _desktop._app.inventory.tsx  # Inventory
│   ├── _desktop._app.billing.tsx    # Billing
│   ├── _desktop._app.clients.tsx    # Placeholder
│   ├── _desktop._app.quotes.tsx     # Placeholder
│   ├── _desktop._app.expenses.tsx   # Placeholder
│   ├── _desktop._app.services.tsx   # Placeholder
│   ├── _desktop._app.movements.tsx  # Placeholder
│   ├── _desktop._app.reports.tsx    # Placeholder
│   └── _desktop._app.migration.tsx  # Placeholder
```

---

## 9. Visual Reference

Mockups created during brainstorming are available at:
`.superpowers/brainstorm/5893-1775523046/content/`

| File | Content |
|------|---------|
| `03-screens-v2.html` | Login v2 (branding fix) |
| `03-dashboard-v3.html` | Dashboard v3 (revenue hero, all critique fixes) |
| `04-inventory-billing.html` | Inventory + Billing screens |
| `05-onboard-arrange.html` | Empty state + Product modal |
| `06-harden-delight-optimize.html` | Stock validation, editable qty, invoice success, polish fixes |

---

## 10. Critique Summary

Design Health Score: **24/40** (Acceptable — strong visual foundation, interaction states need implementation).

### Applied Skills

| Skill | What was fixed |
|-------|---------------|
| `/critique` | Identified 5 priority issues across all screens |
| `/arrange` | Revenue hero prominence (2fr KPI), product modal form layout |
| `/onboard` | Empty state component for 7 placeholder modules |
| `/harden` | Stock validation (out-of-stock disabled, qty overflow error) |
| `/delight` | Invoice success (green toast + print preview modal) |
| `/optimize` | Editable quantity input for high-volume orders |
| `/normalize` | Sidebar stock badge, input heights, COP format consistency |
| `/polish` | Touch targets, sort contrast, chart labels, logout visibility, FAB tooltip |

### Remaining for Implementation

- Full keyboard navigation (Tab order, Escape to close modals)
- Screen reader announcements (`aria-live` for toasts, `aria-label` on icon buttons)
- Reduced motion support (already in shell tokens, apply to SGI animations)
- Dark mode (tokens defined in DESIGN.md, implement as `[data-sgi][data-theme="dark"]`)

---

*LaCaja AI by BARVAZ — Prototype Design Spec v1.0 — April 2026*
