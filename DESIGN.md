# DESIGN.md — LaCaja AI

> SGI (Sistema de Gestión Integral) for Colombian small businesses. Offline-first SaaS for pharmacies, stores, restaurants, hardware shops, and veterinary clinics. Built by BARVAZ (Bucaramanga, Colombia).

---

## 1. Visual Theme & Atmosphere

LaCaja AI's interface is engineered for clarity under pressure — a pharmacy owner scanning low-stock alerts between customers, a shop clerk invoicing on a 5-inch Android screen with intermittent connectivity. The design philosophy borrows from Linear's precision-first approach: ultra-clean surfaces, razor-sharp typographic hierarchy, and a purple-toned palette that feels professional without being cold.

The overall atmosphere is **structured, calm, and data-dense**. Every pixel serves a functional purpose. Decorative elements are absent — no illustrations, no gradients on cards, no dramatic shadows. The interface communicates through whitespace, color-coded status indicators, and monospaced numbers that align vertically in tables for instant scannability.

Light mode is the default and primary experience. The background is a barely-tinted lavender-white (`#F4F4FA`) that distinguishes the app from a browser's pure white, giving it a subtle branded identity without competing with content. Cards and tables sit on pure white (`#FFFFFF`) with lilac-tinted borders (`#DDDDF0`) that are visible enough to define boundaries but never heavy. The sidebar is the one dramatic surface: a deep near-black purple (`#1C1A3E`) that anchors the left edge and provides clear wayfinding contrast.

Dark mode inverts the layering: the deepest purple-black (`#0E0D20`) becomes the canvas, cards rise on dark purple (`#1C1A3E`), and borders use a muted indigo (`#2E2C58`). Text shifts to a warm off-white with a lavender tint (`#E8E7F8`). The brand purple (`#4845A8`) remains constant across both modes — it never changes.

**Mood keywords:** Precise, trustworthy, structured, calm, data-dense, professional, accessible.

**Design references:** Linear (structural precision, purple accent, minimal surfaces), Kraken (data-dense dark dashboards), Revolut (fintech clarity in financial displays).

---

## 2. Color Palette

### 2.1 Brand Colors

| Name | Hex | Role |
|------|-----|------|
| Primary | `#4845A8` | Buttons, active nav items, links, accent borders. The signature color. |
| Primary Dark | `#1C1A3E` | Sidebar background, nav headers, primary text (light mode). |
| Primary Light | `#B0AEE0` | AI badges, copilot accents, subtle highlights, tags. |
| Primary Surface | `#F4F4FA` | App background (light mode). Barely-tinted lavender-white. |

### 2.2 Neutral Colors

| Name | Hex | Role |
|------|-----|------|
| White | `#FFFFFF` | Cards, tables, elevated surfaces (light mode). |
| Border | `#DDDDF0` | All borders and dividers (light mode). Lilac-tinted gray. |
| Muted Text | `#6B6B90` | Labels, metadata, dates, secondary information. |
| Dark Text | `#E8E7F8` | Primary text in dark mode. Warm lavender off-white. |
| Deep Black | `#0E0D20` | App background (dark mode). Near-black with purple undertone. |
| Dark Card | `#1C1A3E` | Card surfaces in dark mode. |
| Dark Border | `#2E2C58` | Borders and dividers in dark mode. |

### 2.3 Status Colors

| Name | Hex | Usage |
|------|-----|-------|
| Success | `#15803D` | Paid invoices, normal stock, positive margins, confirmations. |
| Warning | `#B45309` | Low stock alerts, pending items, expiring products. |
| Danger | `#B91C1C` | Out of stock, critical alerts, errors, overdue items, delete actions. |

### 2.4 Status Backgrounds (for badges and banners)

| Status | Background | Text |
|--------|-----------|------|
| Success | `#DCFCE7` | `#15803D` |
| Warning | `#FEF3C7` | `#B45309` |
| Danger | `#FEE2E2` | `#B91C1C` |
| Info / AI | `#4845A8` at 12% opacity | `#4845A8` |

### 2.5 Color Rules

- No raw hex values in components — always reference semantic tokens.
- The brand purple `#4845A8` is identical in light and dark mode.
- Status colors are identical in both modes — only their background tints change.
- No blue, no teal, no orange as accent colors. Purple is the sole brand chromatic.
- Grays always carry a purple/lavender undertone — never cool blue-gray or warm yellow-gray.

---

## 3. Typography

### 3.1 Font Stack

| Role | Family | Fallback |
|------|--------|----------|
| UI (all text) | **IBM Plex Sans** | `system-ui, sans-serif` |
| Monospace (prices, codes, IDs) | **IBM Plex Mono** | `monospace` |

IBM Plex Sans is used everywhere: headings, body, labels, buttons, navigation. No secondary display font. No serif. The typeface was chosen for its excellent readability at small sizes on low-resolution Android screens and its wide Latin character support including Spanish diacritics.

IBM Plex Mono is used exclusively for numerical data that benefits from tabular alignment: prices in COP format (`$1.250.000`), product codes (barcodes, SKUs), invoice IDs, and percentage values.

### 3.2 Type Scale

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| `4xl` | 36px | 700 | Dashboard hero numbers (daily revenue, total sales). |
| `3xl` | 30px | 700 | Reserved. |
| `2xl` | 24px | 700 | Invoice totals, KPI card values, modal totals. |
| `xl` | 20px | 700 | Section titles ("Inventario de Medicamentos"). |
| `lg` | 18px | 700 | Card titles, topbar page title. |
| `base` | 16px | 400/500 | Body text, form labels, table cells. **Mandatory minimum for body and labels.** |
| `sm` | 14px | 400/500 | Metadata, dates, secondary info, small table cells. |
| `xs` | 12px | 500/600 | Badges, nav section labels, table headers (uppercase). |

### 3.3 Type Rules

- **Minimum body font: 16px.** Non-negotiable — users include 50+ year old pharmacy owners on budget Android devices.
- **Totals and key figures: minimum 24px.** These are the numbers people glance at 100 times per day.
- Line height: 1.5 for body, 1.2 for headings, 1.0 for KPI numbers.
- Letter spacing: `0.4px–0.8px` for uppercase labels (table headers, nav sections, badge text). Normal for everything else.
- COP currency format: `$1.250.000` — period as thousands separator, no decimals. Always rendered in IBM Plex Mono.
- No italic text in the interface. Use weight changes (400→600→700) for emphasis.

---

## 4. Component Styles

### 4.1 Buttons

**Primary button:**
- Background: `#4845A8`
- Text: `#FFFFFF`, 15px, weight 600
- Border radius: 8px
- Height: 44px (minimum touch target)
- Padding: 10px 18px
- Hover: slightly brighter (filter brightness 1.06–1.08)
- Active: translateY(0), no transform
- Shadow: `0 2px 8px rgba(72, 69, 168, 0.25)` — subtle brand glow, not dramatic
- Dark mode: identical

**Secondary / Outline button:**
- Background: transparent (light) / transparent (dark)
- Border: 1.5px solid `#DDDDF0` (light) / 1.5px solid `#2E2C58` (dark)
- Text: `#6B6B90`
- Hover: border color shifts to `#4845A8`, text shifts to `#4845A8`

**Danger button:**
- Background: `#B91C1C`
- Text: `#FFFFFF`
- Used only for destructive actions (delete product, void invoice). Never for warnings.

**Icon button (table actions):**
- 30×30px square, border-radius 6px
- 1px border, transparent background
- Icon only, no text label
- Edit icon: muted text color. Trash icon: danger color at 60% opacity.

### 4.2 Inputs

- Background: `#F4F4FA` (light) / `#0E0D20` (dark)
- Border: 1.5px solid `#DDDDF0` (light) / 1.5px solid `#2E2C58` (dark)
- Border radius: 8px
- Font: IBM Plex Sans, 14px, weight 400
- Padding: 12px 14px
- Focus: border color changes to `#4845A8`, background shifts to white (light) or stays (dark)
- Placeholder: muted text color at 50% opacity
- Height: 44px minimum

**Search input:** Has a leading search icon (16px, muted color) inside the input container with 12px left padding before the icon.

### 4.3 Cards

- Background: `#FFFFFF` (light) / `#1C1A3E` (dark)
- Border: 1px solid `#DDDDF0` (light) / 1px solid `#2E2C58` (dark)
- Border radius: 12px
- Shadow: none. Depth is communicated through border and background contrast, not shadows.
- Padding: 20px (card body). Card header: 16px 20px with bottom border.

**KPI cards** have a 3px accent line at the top edge. The accent color is semantic: brand purple for general metrics, green for positive values, red for critical alerts, amber for warnings. In dark mode, the accent line uses a gradient that fades to transparent on the right.

### 4.4 Tables

- Header row: `#F4F4FA` background (light) / `#0E0D20` at 50% opacity (dark)
- Header text: 11px, weight 600, uppercase, letter-spacing 0.5px, muted color
- Cell padding: 12px 14px
- Row separator: 1px solid border color at low opacity
- Row hover: `#F4F4FA` (light) / `#2E2C58` at 40% opacity (dark)
- Low-stock rows: `#B91C1C` at 5% opacity background (light) / 8% opacity (dark)
- Prices: right-aligned or left-aligned with IBM Plex Mono, weight 700
- Footer: 12px muted text, top border, shows count and totals

**Sortable columns:** Click header to sort. Active sort shows an arrow (↑/↓). Inactive shows ↕ at 25% opacity.

### 4.5 Badges

- Border radius: 9999px (full pill)
- Font: 12px, weight 600
- Padding: 3px 10px
- Background: status color at 12–18% opacity
- Text: full status color
- Used for: stock levels, payment status, invoice states, role labels

### 4.6 Sidebar Navigation

- Width: 220px fixed
- Background: `#1C1A3E` (identical in both modes)
- Nav items: 14px, weight 400/600, 9px 18px padding
- Active item: left border 3px `#4845A8`, background `#4845A8` at 20% opacity, text white, weight 600
- Hover: background white at 5% opacity
- Section labels: 10px uppercase, weight 600, letter-spacing 0.8px, muted color
- Badge counters (e.g., low stock): red pill with white text, positioned at far right of nav item

### 4.7 Topbar

- Height: 56px
- Background: `#FFFFFF` (light) / `#1C1A3E` (dark)
- Bottom border: 1px solid border color
- Page title: 17px, weight 700, primary text color
- Right side: sync status badge (green pill) + date string in muted text

### 4.8 Modals

- Overlay: black at 50% opacity with `backdrop-filter: blur(4px)`
- Card: 520px max-width, border-radius 16px, padding 32px
- Header: title (18px, weight 700) + close button (32px circle, gray background)
- Footer: right-aligned buttons with top border separator
- Animation: slide up 0.3s ease

### 4.9 Toast Notifications

- Position: fixed top-right, 20px offset
- Border radius: 8px
- Font: 14px, weight 500
- Slide in from right
- Colors: green (success), red (error), brand purple (info)
- Auto-dismiss after 3 seconds

---

## 5. Iconography

- **Icon library:** Lucide (React: `lucide-react`). Tree-shakeable, Tailwind-compatible.
- **Size:** 20px for navigation, 16px for inline/toolbar, 14px for table actions.
- **Stroke width:** 1.8 for nav icons, 2.0 for inline icons.
- **Color:** inherits from text color via `currentColor`.
- **No emojis.** Ever. Not in navigation, not in badges, not in empty states, not in buttons. Only SVG icons.

---

## 6. Layout & Spacing

### 6.1 App Shell

```
┌──────────┬────────────────────────────────────┐
│          │  Topbar (56px)                      │
│  Sidebar │──────────────────────────────────── │
│  (220px) │                                     │
│          │  Content (padding: 24px)             │
│          │                                     │
│          │  ┌─KPI─┐ ┌─KPI─┐ ┌─KPI─┐ ┌─KPI─┐  │
│          │  └─────┘ └─────┘ └─────┘ └─────┘   │
│          │                                     │
│          │  ┌──────────────────────────────┐   │
│          │  │  Table Card                  │   │
│          │  │                              │   │
│          │  └──────────────────────────────┘   │
└──────────┴────────────────────────────────────┘
```

### 6.2 Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Inner badge padding, tight gaps |
| `sm` | 8px | Between related elements, button icon gap |
| `md` | 12px | Between form fields, card internal spacing |
| `lg` | 16px | Between cards, toolbar item gaps |
| `xl` | 20px | Card body padding, section internal spacing |
| `2xl` | 24px | Content area padding, section spacing |
| `3xl` | 32px | Modal padding, major section breaks |

### 6.3 Grid

- KPI cards: `grid-template-columns: repeat(4, 1fr)` with 14px gap
- Dashboard split: `1fr 1fr` for two-column table layouts
- Billing layout: `1fr 380px` (table + invoice form sidebar)
- Mobile: all grids collapse to single column

### 6.4 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `sm` | 6px | Small inputs, badges (internal radius) |
| `md` | 8px | Buttons, inputs, toolbar items |
| `lg` | 12px | Cards, table containers, KPI cards |
| `full` | 9999px | Badges, pills, avatar circles |

---

## 7. Elevation & Depth

LaCaja AI communicates depth through **border contrast and surface color**, not shadows. This is a deliberate constraint:

- **No dramatic drop shadows on cards, tables, or containers.**
- The only shadow allowed is on the primary button: `0 2px 8px rgba(72, 69, 168, 0.25)` — a subtle brand-colored glow.
- Modals use an overlay backdrop blur (`blur(4px)`) instead of a heavy shadow on the modal card.
- In dark mode, KPI cards may have a barely-visible ambient glow: `0 0 40px [accent-color] at 6% opacity`.

Depth hierarchy (light mode):
1. App background (`#F4F4FA`) — lowest
2. Cards/tables (`#FFFFFF`) — elevated via color contrast + border
3. Modal overlay — dim + blur
4. Modal card (`#FFFFFF`) — highest

Depth hierarchy (dark mode):
1. App background (`#0E0D20`) — lowest
2. Cards/tables (`#1C1A3E`) — elevated via lighter surface + border
3. Topbar/sidebar (`#1C1A3E` + border) — same level as cards
4. Modal — same blur pattern

---

## 8. Motion & Animation

Animations are minimal, functional, and fast. No decorative motion.

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Page section transition | Fade in + translate Y 8px | 300ms | ease |
| Modal enter | Slide up 24px + fade | 300ms | ease |
| Toast enter | Slide from right 100px | 300ms | ease |
| Button hover | Brightness filter 1.06 | 200ms | — |
| Button active | translateY(0) reset | instant | — |
| Nav item hover | Background opacity change | 150ms | — |
| Badge pulse (sync) | Scale 1→1.15→1 | 600ms | ease, 3 times |

No page transitions, no parallax, no scroll-triggered animations. The app must feel instant — users are mid-transaction when they navigate.

---

## 9. Responsive Breakpoints

| Breakpoint | Layout Changes |
|------------|---------------|
| **≥1024px** | Full layout: 220px sidebar + content area |
| **769–1024px (tablet)** | Sidebar shrinks to 200px, KPIs become 2-column, billing sidebar narrows to 320px |
| **≤768px (mobile)** | Sidebar becomes a drawer (260px, slides from left with overlay). Hamburger menu appears. KPIs 2-column. All grids collapse to single column. Topbar shows only title + hamburger. Date and sync status hidden. Min touch target 44px enforced on all interactive elements. |

---

## 10. Accessibility & Constraints

- **WCAG AA minimum:** 4.5:1 contrast ratio for all text.
- **Minimum touch target:** 44×44px on all interactive elements (buttons, inputs, nav items, table action buttons).
- **Minimum body font:** 16px. Labels, form fields, and body text never go below this.
- **Focus visible:** 2px ring in `#4845A8` on all focusable elements. Keyboard navigation must work on all screens.
- **No color-only communication:** Status is always communicated with color + text label (e.g., badge says "Bajo" not just red dot).
- **Screen reader support:** All icon buttons have `aria-label`. Tables have proper `<th>` scope. Modals trap focus.

---

## 11. Do's and Don'ts

### ✅ Do

- Use IBM Plex Sans for all text, IBM Plex Mono for numbers/codes.
- Use `var(--token)` for every color, never raw hex in components.
- Keep KPI values at 24px+ with monospaced font.
- Format COP as `$1.250.000` (period separator, no decimals).
- Use pill badges with translucent status-color backgrounds.
- Use the 3px top accent line on KPI cards to color-code metrics.
- Keep table headers uppercase, 11px, with 0.5px letter-spacing.
- Use Lucide SVG icons exclusively.
- Show one primary CTA per screen.
- Use left-aligned text everywhere (never center-align body text).

### ❌ Don't

- Don't use emojis as icons — not in nav, badges, buttons, or empty states.
- Don't use Inter, Roboto, DM Sans, or any font other than IBM Plex.
- Don't add dramatic drop shadows on cards or containers.
- Don't use gradients on card backgrounds or table surfaces.
- Don't use illustrations, decorative patterns, or background textures in the app UI.
- Don't go below 16px for body/label text or below 12px for any text.
- Don't use a serif font anywhere.
- Don't use blue, teal, orange, or any non-purple chromatic as brand accent.
- Don't use `border-radius` larger than 12px on rectangular elements (9999px is for pills only).
- Don't center-align body text — all content is left-aligned.
- Don't use weight 800 or 900 — maximum is 700 (bold).

---

## 12. Agent Prompting Examples

Use these as reference prompts when generating LaCaja AI screens:

**Dashboard:**
"Design a dashboard with 4 KPI cards in a row: Total Products, Low Stock, Daily Revenue, Net Profit. Each card has a 3px top accent line (purple for general, red for alerts, green for positive). Values in IBM Plex Mono at 26px weight 700. Below the KPIs, a two-column layout: left card with 'Ventas recientes' table (5 rows), right card with 'Stock bajo' alert table. Sidebar on the left with purple-900 background, 220px wide. Topbar with page title and sync badge."

**Inventory table:**
"Build an inventory management screen with a search bar (leading search icon), a lab filter dropdown, a print outline button, and a purple primary 'Nuevo producto' button in a horizontal toolbar. Below, a white card containing a sortable data table with columns: Producto (bold), Presentación (muted), Precio (mono, bold), Stock (pill badge — green if above min, red if at/below min), Mín., Vence (red if <90 days), Margen (green percentage), Laboratorio, Actions (edit + trash icon buttons). Table footer shows product count and total inventory value in mono."

**Login screen:**
"Split layout login: left 44% panel in purple-500 solid background with white logo, tagline 'Tu negocio bajo control.', and three feature bullets at the bottom. Right 56% panel in white with the login form: role selector (two pill buttons — Administrador / Auxiliar), email input, password input, and a purple primary submit button. Tagline 'Nada se pierde. Todo se controla.' centered below the form."

**Invoice form:**
"Right sidebar panel (380px) with card containing: client search input with autocomplete dropdown, product search bar, item list with quantity controls (−/+/input) and prices in mono, payment method select (Efectivo, Transferencia, Datáfono), subtotal/IVA/total summary box with the total in 16px bold purple mono, and a full-width purple 'Confirmar factura' button."

## Preview Light & Dark Modes

[Preview Light Mode HTML](preview.html)
[Preview Dark Mode HTML](preview-dark.html)

## Interactive Prototype

The React prototype implements the Core 4 screens with full navigation:

| Screen | Route | Status |
|--------|-------|--------|
| Login | `/` | Implemented — split layout, role selector, auth flow |
| Dashboard | `/dashboard` | Implemented — KPIs, Recharts area/donut, data tables |
| Inventory | `/inventory` | Implemented — sortable table, search, filters, product modal |
| Billing | `/billing` | Implemented — invoice panel, stock validation, success flow |
| 7 placeholder modules | `/clients`, `/quotes`, etc. | Empty state with contextual CTA |

Run with `npm run dev` — renders inside the macOS Desktop simulator at `http://localhost:6173`.

**Design spec:** `docs/superpowers/specs/2026-04-06-sgi-farmaanita-prototype-design.md`

---

*LaCaja AI by BARVAZ — DESIGN.md v1.1 — April 2026*
*Linear-inspired structure. Purple-first palette. Built for Colombian PYMEs.*