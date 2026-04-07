# LaCaja AI — SGI Farma Anita Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fully navigable prototype of the LaCaja AI SGI for Farma Anita pharmacy with 4 core screens (Login, Dashboard, Inventory, Billing) and 7 placeholder screens, inside the existing React prototype project.

**Architecture:** File-based routing under the `_desktop` layout. A pathless `_app` layout wraps authenticated screens with the SGI sidebar + topbar. Auth state managed via React Context. Mock data as typed constants. Design tokens scoped under `[data-sgi]` to coexist with the prototype shell's OKLCH tokens.

**Tech Stack:** React 19, React Router 7.14 (fs-routes), SCSS Modules, Recharts, react-icons/lu (Lucide), IBM Plex Sans/Mono (Google Fonts)

**Spec:** `docs/superpowers/specs/2026-04-06-sgi-farmaanita-prototype-design.md`

**Visual mockups:** `.superpowers/brainstorm/5893-1775523046/content/`

---

## Phase 1: Foundation (Tokens, Data, Context, Shell)

### Task 1: Install recharts + load IBM Plex fonts

**Files:**
- Modify: `package.json`
- Modify: `app/root.tsx`

- [ ] **Step 1: Install recharts**

```bash
npm install recharts
```

- [ ] **Step 2: Add IBM Plex font links to root.tsx**

In `app/root.tsx`, add Google Fonts `<link>` tags inside the `<head>` of the `Layout` function, before `<Meta />`:

```tsx
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
<link
  href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

- [ ] **Step 3: Verify dev server starts**

```bash
npm run dev
```

Expected: dev server starts without errors.

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json app/root.tsx
git commit -m "feat: install recharts + load IBM Plex fonts"
```

---

### Task 2: Create SGI design tokens

**Files:**
- Create: `app/styles/sgi-tokens.css`

- [ ] **Step 1: Create the token file**

Create `app/styles/sgi-tokens.css` with all LaCaja AI tokens scoped under `[data-sgi]`. Reference the full token set from the spec (Section 2 — Design Token Scoping) and `DESIGN.md` / `.kb/design/tokens.md`:

```css
/* ==========================================================================
   LaCaja AI — SGI Design Tokens
   Scoped under [data-sgi] to coexist with prototype shell OKLCH tokens.
   Source of truth: DESIGN.md + .kb/design/tokens.md
   ========================================================================== */

[data-sgi] {
  /* ---- Font families ---- */
  --sgi-font-primary: 'IBM Plex Sans', system-ui, sans-serif;
  --sgi-font-mono: 'IBM Plex Mono', monospace;

  /* ---- Font weights ---- */
  --sgi-font-weight-regular: 400;
  --sgi-font-weight-medium: 500;
  --sgi-font-weight-semibold: 600;
  --sgi-font-weight-bold: 700;

  /* ---- Font sizes ---- */
  --sgi-text-xs: 12px;
  --sgi-text-sm: 14px;
  --sgi-text-base: 16px;
  --sgi-text-lg: 18px;
  --sgi-text-xl: 20px;
  --sgi-text-2xl: 24px;
  --sgi-text-3xl: 30px;
  --sgi-text-4xl: 36px;

  /* ---- Primitive colors ---- */
  --sgi-primitive-purple-950: #0E0D20;
  --sgi-primitive-purple-900: #1C1A3E;
  --sgi-primitive-purple-800: #2E2C58;
  --sgi-primitive-purple-500: #4845A8;
  --sgi-primitive-purple-300: #B0AEE0;
  --sgi-primitive-purple-50: #F4F4FA;
  --sgi-primitive-white: #FFFFFF;
  --sgi-primitive-gray-200: #DDDDF0;
  --sgi-primitive-gray-500: #6B6B90;
  --sgi-primitive-gray-800: #E8E7F8;
  --sgi-primitive-green-700: #15803D;
  --sgi-primitive-amber-700: #B45309;
  --sgi-primitive-red-700: #B91C1C;

  /* ---- Semantic colors — Light mode (default) ---- */
  --sgi-color-surface: var(--sgi-primitive-purple-50);
  --sgi-color-card: var(--sgi-primitive-white);
  --sgi-color-border: var(--sgi-primitive-gray-200);
  --sgi-color-text: var(--sgi-primitive-purple-900);
  --sgi-color-muted: var(--sgi-primitive-gray-500);
  --sgi-color-primary-900: var(--sgi-primitive-purple-900);
  --sgi-color-primary: var(--sgi-primitive-purple-500);
  --sgi-color-primary-300: var(--sgi-primitive-purple-300);
  --sgi-color-success: var(--sgi-primitive-green-700);
  --sgi-color-warning: var(--sgi-primitive-amber-700);
  --sgi-color-danger: var(--sgi-primitive-red-700);

  /* ---- Status backgrounds ---- */
  --sgi-color-success-bg: #DCFCE7;
  --sgi-color-warning-bg: #FEF3C7;
  --sgi-color-danger-bg: #FEE2E2;
  --sgi-color-info-bg: rgba(72, 69, 168, 0.12);

  /* ---- Component tokens: Button ---- */
  --sgi-button-primary-bg: var(--sgi-color-primary);
  --sgi-button-primary-bg-hover: var(--sgi-primitive-purple-900);
  --sgi-button-primary-text: var(--sgi-primitive-white);
  --sgi-button-primary-shadow: 0 2px 8px rgba(72, 69, 168, 0.25);
  --sgi-button-primary-radius: 8px;

  /* ---- Component tokens: Input ---- */
  --sgi-input-bg: var(--sgi-color-surface);
  --sgi-input-border: var(--sgi-color-border);
  --sgi-input-border-focus: var(--sgi-color-primary);
  --sgi-input-text: var(--sgi-color-text);
  --sgi-input-placeholder: var(--sgi-color-muted);
  --sgi-input-radius: 8px;

  /* ---- Component tokens: Nav ---- */
  --sgi-nav-bg: var(--sgi-primitive-purple-900);
  --sgi-nav-text: var(--sgi-primitive-gray-800);
  --sgi-nav-item-active-bg: rgba(72, 69, 168, 0.2);
  --sgi-nav-item-active-border: var(--sgi-color-primary);
  --sgi-nav-item-hover-bg: rgba(255, 255, 255, 0.05);

  /* ---- Spacing ---- */
  --sgi-space-xs: 4px;
  --sgi-space-sm: 8px;
  --sgi-space-md: 12px;
  --sgi-space-lg: 16px;
  --sgi-space-xl: 20px;
  --sgi-space-2xl: 24px;
  --sgi-space-3xl: 32px;

  /* ---- Radii ---- */
  --sgi-radius-sm: 6px;
  --sgi-radius-md: 8px;
  --sgi-radius-lg: 12px;
  --sgi-radius-full: 9999px;

  /* ---- Motion ---- */
  --sgi-duration-fast: 150ms;
  --sgi-duration-normal: 300ms;
  --sgi-duration-exit: 200ms;

  /* ---- Sidebar dimensions ---- */
  --sgi-sidebar-width: 220px;
  --sgi-topbar-height: 56px;

  /* ---- Apply font to all children ---- */
  font-family: var(--sgi-font-primary);
  color: var(--sgi-color-text);
}

@media (prefers-reduced-motion: reduce) {
  [data-sgi] {
    --sgi-duration-fast: 0ms;
    --sgi-duration-normal: 0ms;
    --sgi-duration-exit: 0ms;
  }
}
```

- [ ] **Step 2: Import in app.css**

Add to the top of `app/app.css` (or create an import):

```css
@import './styles/sgi-tokens.css';
```

- [ ] **Step 3: Verify no console errors**

```bash
npm run dev
```

Open browser, verify no CSS parse errors in console.

- [ ] **Step 4: Commit**

```bash
git add app/styles/sgi-tokens.css app/app.css
git commit -m "feat: add LaCaja AI design tokens scoped under [data-sgi]"
```

---

### Task 3: Create mock data files

**Files:**
- Create: `app/data/products.ts`
- Create: `app/data/invoices.ts`
- Create: `app/data/clients.ts`

- [ ] **Step 1: Create product types and data**

Create `app/data/products.ts`:

```typescript
export interface Product {
  readonly id: string;
  readonly name: string;
  readonly presentacion: string;
  readonly precioCosto: number;
  readonly precioVenta: number;
  readonly stock: number;
  readonly stockMinimo: number;
  readonly vencimiento: string;
  readonly laboratorio: string;
  readonly codigoBarras: string;
  readonly margen: number;
}

export const PRODUCTS: readonly Product[] = [
  {
    id: 'p1',
    name: 'Acetaminofen',
    presentacion: '500mg x 24 tab',
    precioCosto: 4_900,
    precioVenta: 8_500,
    stock: 120,
    stockMinimo: 20,
    vencimiento: '2027-03-15',
    laboratorio: 'Genfar',
    codigoBarras: '7702057700123',
    margen: 42,
  },
  {
    id: 'p2',
    name: 'Losartan',
    presentacion: '50mg x 30 tab',
    precioCosto: 14_800,
    precioVenta: 18_000,
    stock: 2,
    stockMinimo: 10,
    vencimiento: '2026-12-01',
    laboratorio: 'MK',
    codigoBarras: '7702057700234',
    margen: 18,
  },
  {
    id: 'p3',
    name: 'Omeprazol',
    presentacion: '20mg x 14 cap',
    precioCosto: 7_800,
    precioVenta: 12_000,
    stock: 5,
    stockMinimo: 10,
    vencimiento: '2026-06-20',
    laboratorio: 'La Sante',
    codigoBarras: '7702057700345',
    margen: 35,
  },
  {
    id: 'p4',
    name: 'Ibuprofeno',
    presentacion: '400mg x 50 tab',
    precioCosto: 9_600,
    precioVenta: 15_500,
    stock: 85,
    stockMinimo: 15,
    vencimiento: '2027-09-10',
    laboratorio: 'Genfar',
    codigoBarras: '7702057700456',
    margen: 38,
  },
  {
    id: 'p5',
    name: 'Metformina',
    presentacion: '850mg x 30 tab',
    precioCosto: 11_200,
    precioVenta: 16_500,
    stock: 3,
    stockMinimo: 10,
    vencimiento: '2027-01-15',
    laboratorio: 'Tecnoquimicas',
    codigoBarras: '7702057700567',
    margen: 32,
  },
  {
    id: 'p6',
    name: 'Amoxicilina',
    presentacion: '500mg x 21 cap',
    precioCosto: 15_000,
    precioVenta: 22_000,
    stock: 0,
    stockMinimo: 15,
    vencimiento: '2026-11-30',
    laboratorio: 'La Sante',
    codigoBarras: '7702057700678',
    margen: 32,
  },
  {
    id: 'p7',
    name: 'Loratadina',
    presentacion: '10mg x 10 tab',
    precioCosto: 3_200,
    precioVenta: 5_500,
    stock: 65,
    stockMinimo: 20,
    vencimiento: '2027-08-01',
    laboratorio: 'MK',
    codigoBarras: '7702057700789',
    margen: 42,
  },
  {
    id: 'p8',
    name: 'Enalapril',
    presentacion: '20mg x 30 tab',
    precioCosto: 8_500,
    precioVenta: 13_000,
    stock: 40,
    stockMinimo: 10,
    vencimiento: '2027-05-20',
    laboratorio: 'Genfar',
    codigoBarras: '7702057700890',
    margen: 35,
  },
  {
    id: 'p9',
    name: 'Diclofenaco',
    presentacion: '50mg x 20 tab',
    precioCosto: 4_200,
    precioVenta: 7_800,
    stock: 90,
    stockMinimo: 15,
    vencimiento: '2027-07-15',
    laboratorio: 'Tecnoquimicas',
    codigoBarras: '7702057700901',
    margen: 46,
  },
  {
    id: 'p10',
    name: 'Cetirizina',
    presentacion: '10mg x 10 tab',
    precioCosto: 2_800,
    precioVenta: 4_800,
    stock: 55,
    stockMinimo: 15,
    vencimiento: '2027-10-01',
    laboratorio: 'La Sante',
    codigoBarras: '7702057701012',
    margen: 42,
  },
  {
    id: 'p11',
    name: 'Ranitidina',
    presentacion: '150mg x 20 tab',
    precioCosto: 5_600,
    precioVenta: 9_200,
    stock: 8,
    stockMinimo: 10,
    vencimiento: '2026-08-15',
    laboratorio: 'MK',
    codigoBarras: '7702057701123',
    margen: 39,
  },
  {
    id: 'p12',
    name: 'Naproxeno',
    presentacion: '250mg x 20 tab',
    precioCosto: 6_200,
    precioVenta: 10_500,
    stock: 45,
    stockMinimo: 10,
    vencimiento: '2027-04-01',
    laboratorio: 'Tecnoquimicas',
    codigoBarras: '7702057701234',
    margen: 41,
  },
  {
    id: 'p13',
    name: 'Azitromicina',
    presentacion: '500mg x 3 tab',
    precioCosto: 12_000,
    precioVenta: 19_500,
    stock: 25,
    stockMinimo: 8,
    vencimiento: '2027-02-28',
    laboratorio: 'La Sante',
    codigoBarras: '7702057701345',
    margen: 38,
  },
  {
    id: 'p14',
    name: 'Hidroclorotiazida',
    presentacion: '25mg x 30 tab',
    precioCosto: 4_500,
    precioVenta: 7_200,
    stock: 60,
    stockMinimo: 10,
    vencimiento: '2027-06-15',
    laboratorio: 'Genfar',
    codigoBarras: '7702057701456',
    margen: 37,
  },
  {
    id: 'p15',
    name: 'Fluconazol',
    presentacion: '150mg x 2 cap',
    precioCosto: 8_800,
    precioVenta: 14_000,
    stock: 30,
    stockMinimo: 5,
    vencimiento: '2027-11-01',
    laboratorio: 'MK',
    codigoBarras: '7702057701567',
    margen: 37,
  },
];

export function formatCOP(value: number): string {
  return `$${value.toLocaleString('es-CO').replace(/,/g, '.')}`;
}

export function getLowStockProducts(): readonly Product[] {
  return PRODUCTS.filter((p) => p.stock <= p.stockMinimo);
}

export function getTotalInventoryValue(): number {
  return PRODUCTS.reduce((sum, p) => sum + p.precioVenta * p.stock, 0);
}
```

- [ ] **Step 2: Create client types and data**

Create `app/data/clients.ts`:

```typescript
export interface Client {
  readonly id: string;
  readonly nombre: string;
  readonly apellido: string;
  readonly cedula: string;
  readonly tipo: 'persona' | 'empresa';
  readonly telefono: string;
  readonly direccion: string;
}

export const CLIENTS: readonly Client[] = [
  {
    id: 'c1',
    nombre: 'Maria',
    apellido: 'Lopez',
    cedula: '63.452.187',
    tipo: 'persona',
    telefono: '317 654 2198',
    direccion: 'Cll 36 #27-45, Floridablanca',
  },
  {
    id: 'c2',
    nombre: 'Carlos',
    apellido: 'Ruiz',
    cedula: '91.234.567',
    tipo: 'persona',
    telefono: '315 832 4567',
    direccion: 'Cra 15 #48-12, Bucaramanga',
  },
  {
    id: 'c3',
    nombre: 'EPS Sanitas',
    apellido: '',
    cedula: '900.156.789-2',
    tipo: 'empresa',
    telefono: '607 697 0000',
    direccion: 'Cll 52 #35-81, Bucaramanga',
  },
  {
    id: 'c4',
    nombre: 'Pedro',
    apellido: 'Gomez',
    cedula: '88.123.456',
    tipo: 'persona',
    telefono: '312 876 5432',
    direccion: 'Cra 22 #31-18, Floridablanca',
  },
  {
    id: 'c5',
    nombre: 'Ana',
    apellido: 'Martinez',
    cedula: '37.890.123',
    tipo: 'persona',
    telefono: '318 234 5678',
    direccion: 'Cll 45 #19-34, Piedecuesta',
  },
  {
    id: 'c6',
    nombre: 'Cliente',
    apellido: 'General',
    cedula: '000.000.000',
    tipo: 'persona',
    telefono: '',
    direccion: '',
  },
];

export function getClientFullName(client: Client): string {
  return client.apellido
    ? `${client.nombre} ${client.apellido}`
    : client.nombre;
}

export function searchClients(query: string): readonly Client[] {
  const q = query.toLowerCase();
  return CLIENTS.filter(
    (c) =>
      c.nombre.toLowerCase().includes(q) ||
      c.apellido.toLowerCase().includes(q) ||
      c.cedula.includes(q),
  );
}
```

- [ ] **Step 3: Create invoice types and data**

Create `app/data/invoices.ts`:

```typescript
import type { Client } from './clients';
import type { Product } from './products';

export type PaymentMethod = 'efectivo' | 'transferencia' | 'datafono';

export interface InvoiceItem {
  readonly productId: string;
  readonly productName: string;
  readonly presentacion: string;
  readonly quantity: number;
  readonly unitPrice: number;
  readonly lineTotal: number;
}

export interface Invoice {
  readonly id: string;
  readonly number: string;
  readonly clientId: string;
  readonly clientName: string;
  readonly items: readonly InvoiceItem[];
  readonly paymentMethod: PaymentMethod;
  readonly subtotal: number;
  readonly total: number;
  readonly date: string;
  readonly time: string;
}

export const INVOICES: readonly Invoice[] = [
  {
    id: 'inv1',
    number: 'F-008',
    clientId: 'c1',
    clientName: 'Maria Lopez',
    items: [
      { productId: 'p1', productName: 'Acetaminofen', presentacion: '500mg x 24 tab', quantity: 2, unitPrice: 8_500, lineTotal: 17_000 },
      { productId: 'p8', productName: 'Enalapril', presentacion: '20mg x 30 tab', quantity: 1, unitPrice: 13_000, lineTotal: 13_000 },
      { productId: 'p7', productName: 'Loratadina', presentacion: '10mg x 10 tab', quantity: 1, unitPrice: 5_500, lineTotal: 5_500 },
    ],
    paymentMethod: 'efectivo',
    subtotal: 185_000,
    total: 185_000,
    date: '2026-04-06',
    time: '14:32',
  },
  {
    id: 'inv2',
    number: 'F-007',
    clientId: 'c2',
    clientName: 'Carlos Ruiz',
    items: [
      { productId: 'p4', productName: 'Ibuprofeno', presentacion: '400mg x 50 tab', quantity: 1, unitPrice: 15_500, lineTotal: 15_500 },
    ],
    paymentMethod: 'transferencia',
    subtotal: 92_500,
    total: 92_500,
    date: '2026-04-06',
    time: '13:15',
  },
  {
    id: 'inv3',
    number: 'F-006',
    clientId: 'c3',
    clientName: 'EPS Sanitas',
    items: [
      { productId: 'p5', productName: 'Metformina', presentacion: '850mg x 30 tab', quantity: 3, unitPrice: 16_500, lineTotal: 49_500 },
      { productId: 'p2', productName: 'Losartan', presentacion: '50mg x 30 tab', quantity: 5, unitPrice: 18_000, lineTotal: 90_000 },
      { productId: 'p8', productName: 'Enalapril', presentacion: '20mg x 30 tab', quantity: 2, unitPrice: 13_000, lineTotal: 26_000 },
      { productId: 'p14', productName: 'Hidroclorotiazida', presentacion: '25mg x 30 tab', quantity: 3, unitPrice: 7_200, lineTotal: 21_600 },
      { productId: 'p10', productName: 'Cetirizina', presentacion: '10mg x 10 tab', quantity: 4, unitPrice: 4_800, lineTotal: 19_200 },
    ],
    paymentMethod: 'datafono',
    subtotal: 340_000,
    total: 340_000,
    date: '2026-04-06',
    time: '11:45',
  },
  {
    id: 'inv4',
    number: 'F-005',
    clientId: 'c4',
    clientName: 'Pedro Gomez',
    items: [
      { productId: 'p9', productName: 'Diclofenaco', presentacion: '50mg x 20 tab', quantity: 2, unitPrice: 7_800, lineTotal: 15_600 },
      { productId: 'p1', productName: 'Acetaminofen', presentacion: '500mg x 24 tab', quantity: 3, unitPrice: 8_500, lineTotal: 25_500 },
    ],
    paymentMethod: 'efectivo',
    subtotal: 67_000,
    total: 67_000,
    date: '2026-04-06',
    time: '10:22',
  },
  {
    id: 'inv5',
    number: 'F-004',
    clientId: 'c5',
    clientName: 'Ana Martinez',
    items: [
      { productId: 'p13', productName: 'Azitromicina', presentacion: '500mg x 3 tab', quantity: 1, unitPrice: 19_500, lineTotal: 19_500 },
    ],
    paymentMethod: 'efectivo',
    subtotal: 125_000,
    total: 125_000,
    date: '2026-04-06',
    time: '09:50',
  },
  {
    id: 'inv6',
    number: 'F-003',
    clientId: 'c2',
    clientName: 'Carlos Ruiz',
    items: [
      { productId: 'p3', productName: 'Omeprazol', presentacion: '20mg x 14 cap', quantity: 2, unitPrice: 12_000, lineTotal: 24_000 },
    ],
    paymentMethod: 'transferencia',
    subtotal: 210_000,
    total: 210_000,
    date: '2026-04-06',
    time: '09:10',
  },
  {
    id: 'inv7',
    number: 'F-002',
    clientId: 'c1',
    clientName: 'Maria Lopez',
    items: [
      { productId: 'p7', productName: 'Loratadina', presentacion: '10mg x 10 tab', quantity: 2, unitPrice: 5_500, lineTotal: 11_000 },
      { productId: 'p12', productName: 'Naproxeno', presentacion: '250mg x 20 tab', quantity: 1, unitPrice: 10_500, lineTotal: 10_500 },
    ],
    paymentMethod: 'efectivo',
    subtotal: 178_500,
    total: 178_500,
    date: '2026-04-06',
    time: '08:30',
  },
  {
    id: 'inv8',
    number: 'F-001',
    clientId: 'c6',
    clientName: 'Cliente General',
    items: [
      { productId: 'p1', productName: 'Acetaminofen', presentacion: '500mg x 24 tab', quantity: 1, unitPrice: 8_500, lineTotal: 8_500 },
    ],
    paymentMethod: 'efectivo',
    subtotal: 252_000,
    total: 252_000,
    date: '2026-04-06',
    time: '08:05',
  },
];

export const WEEKLY_SALES = [
  { day: 'Lun', total: 980_000 },
  { day: 'Mar', total: 1_120_000 },
  { day: 'Mie', total: 1_350_000 },
  { day: 'Jue', total: 1_050_000 },
  { day: 'Vie', total: 1_580_000 },
  { day: 'Sab', total: 1_720_000 },
  { day: 'Dom', total: 1_250_000 },
  { day: 'Hoy', total: 1_450_000 },
] as const;

export const PAYMENT_BREAKDOWN = [
  { name: 'Efectivo', value: 55, color: '#15803D' },
  { name: 'Transferencia', value: 28, color: '#4845A8' },
  { name: 'Datafono', value: 17, color: '#B45309' },
] as const;

export function getPaymentMethodLabel(method: PaymentMethod): string {
  const labels: Record<PaymentMethod, string> = {
    efectivo: 'Efectivo',
    transferencia: 'Transferencia',
    datafono: 'Datafono',
  };
  return labels[method];
}
```

- [ ] **Step 4: Verify TypeScript compiles**

```bash
npm run typecheck
```

Expected: no type errors.

- [ ] **Step 5: Commit**

```bash
git add app/data/
git commit -m "feat: add mock data for products, clients, and invoices"
```

---

### Task 4: Create auth context

**Files:**
- Create: `app/context/sgi-auth-context.tsx`

- [ ] **Step 1: Create the context file**

Create `app/context/sgi-auth-context.tsx`:

```tsx
import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';

type Role = 'admin' | 'member';

interface SgiAuthState {
  readonly isLoggedIn: boolean;
  readonly role: Role;
  readonly userName: string;
  readonly userInitials: string;
}

interface SgiAuthActions {
  readonly login: (role: Role) => void;
  readonly logout: () => void;
}

type SgiAuthContextValue = SgiAuthState & SgiAuthActions;

const INITIAL_STATE: SgiAuthState = {
  isLoggedIn: false,
  role: 'admin',
  userName: '',
  userInitials: '',
};

const PROFILES: Record<Role, { userName: string; userInitials: string }> = {
  admin: { userName: 'Dona Anita', userInitials: 'DA' },
  member: { userName: 'Carlos Auxiliar', userInitials: 'CA' },
};

const SgiAuthContext = createContext<SgiAuthContextValue | null>(null);

export function SgiAuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SgiAuthState>(INITIAL_STATE);
  const navigate = useNavigate();

  const login = useCallback(
    (role: Role) => {
      const profile = PROFILES[role];
      setState({
        isLoggedIn: true,
        role,
        userName: profile.userName,
        userInitials: profile.userInitials,
      });
      navigate('/dashboard');
    },
    [navigate],
  );

  const logout = useCallback(() => {
    setState(INITIAL_STATE);
    navigate('/');
  }, [navigate]);

  return (
    <SgiAuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </SgiAuthContext.Provider>
  );
}

export function useSgiAuth(): SgiAuthContextValue {
  const context = useContext(SgiAuthContext);
  if (!context) {
    throw new Error('useSgiAuth must be used within SgiAuthProvider');
  }
  return context;
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npm run typecheck
```

- [ ] **Step 3: Commit**

```bash
git add app/context/sgi-auth-context.tsx
git commit -m "feat: add SGI auth context for prototype role switching"
```

---

### Task 5: Build atomic components — Badge, Button, Input, Card, EmptyState

**Files:**
- Create: `app/components/sgi/badge/Badge.tsx`
- Create: `app/components/sgi/badge/badge.module.scss`
- Create: `app/components/sgi/button/Button.tsx`
- Create: `app/components/sgi/button/button.module.scss`
- Create: `app/components/sgi/input/Input.tsx`
- Create: `app/components/sgi/input/input.module.scss`
- Create: `app/components/sgi/card/Card.tsx`
- Create: `app/components/sgi/card/card.module.scss`
- Create: `app/components/sgi/empty-state/EmptyState.tsx`
- Create: `app/components/sgi/empty-state/empty-state.module.scss`

This task creates the base-layer components that all screens depend on. Each component follows DESIGN.md exactly: tokens via `var(--sgi-*)`, SCSS Modules with camelCase classes, Lucide icons via `react-icons/lu`, 44px min touch targets, no shadows on cards, no emojis.

Build each component with its props interface and SCSS module. Consult the spec Section 3 for exact specs per component. Consult the mockup HTML files for visual reference. **All color values must use `var(--sgi-*)` tokens — no raw hex.**

- [ ] **Step 1: Create Badge component**
- [ ] **Step 2: Create Button component**
- [ ] **Step 3: Create Input + SearchInput component**
- [ ] **Step 4: Create Card component**
- [ ] **Step 5: Create EmptyState component**
- [ ] **Step 6: Verify build**

```bash
npm run typecheck && npm run lint
```

- [ ] **Step 7: Commit**

```bash
git add app/components/sgi/badge/ app/components/sgi/button/ app/components/sgi/input/ app/components/sgi/card/ app/components/sgi/empty-state/
git commit -m "feat: add SGI atomic components — Badge, Button, Input, Card, EmptyState"
```

---

### Task 6: Build shell components — SgiSidebar, SgiTopbar, SgiAppShell

**Files:**
- Create: `app/components/sgi/sidebar/SgiSidebar.tsx`
- Create: `app/components/sgi/sidebar/sgi-sidebar.module.scss`
- Create: `app/components/sgi/topbar/SgiTopbar.tsx`
- Create: `app/components/sgi/topbar/sgi-topbar.module.scss`
- Create: `app/components/sgi/app-shell/SgiAppShell.tsx`
- Create: `app/components/sgi/app-shell/sgi-app-shell.module.scss`

The sidebar is 220px, `#1C1A3E` background (via `var(--sgi-nav-bg)`). Uses `NavLink` from react-router for active states. Shows logo "C", business name "Farma Anita", brand "LaCaja AI", user badge with initials, nav sections (Principal, Gestion, Administracion), and logout. Stock badge counter "12" on Inventario nav item.

The topbar is 56px, white background, takes a `title` prop. Right side: sync badge (green pill "Sincronizado") + date string.

The app shell wraps sidebar + topbar + `<Outlet/>` and adds the `data-sgi` attribute to scope tokens. It also wraps content with `SgiAuthProvider`.

Consult spec Section 3 (Shell Components) and Section 4.2 (Dashboard) for the sidebar nav structure. Consult mockup `03-dashboard-v3.html` for exact visual. All nav icons are Lucide SVGs via `react-icons/lu`.

**Sidebar nav items:**
- Principal: Dashboard (`LuLayoutGrid`), Inventario (`LuPackage`) with red badge "12", Facturacion (`LuFileText`)
- Gestion: Clientes (`LuUser`), Cotizaciones (`LuClipboardCheck`), Gastos y Caja (`LuDollarSign`)
- Administracion (admin only): Movimientos (`LuActivity`), Reportes (`LuPieChart`)

- [ ] **Step 1: Create SgiSidebar**
- [ ] **Step 2: Create SgiTopbar**
- [ ] **Step 3: Create SgiAppShell**
- [ ] **Step 4: Verify build**

```bash
npm run typecheck && npm run lint
```

- [ ] **Step 5: Commit**

```bash
git add app/components/sgi/sidebar/ app/components/sgi/topbar/ app/components/sgi/app-shell/
git commit -m "feat: add SGI shell components — Sidebar, Topbar, AppShell"
```

---

### Task 7: Create routes — Login + AppShell layout + all placeholders

**Files:**
- Modify: `app/routes/_desktop._index.tsx`
- Modify: `app/routes/_desktop._index.module.scss`
- Create: `app/routes/_desktop._app/route.tsx`
- Create: `app/routes/_desktop._app/app-layout.module.scss`
- Create: `app/routes/_desktop._app.clients.tsx`
- Create: `app/routes/_desktop._app.quotes.tsx`
- Create: `app/routes/_desktop._app.expenses.tsx`
- Create: `app/routes/_desktop._app.services.tsx`
- Create: `app/routes/_desktop._app.movements.tsx`
- Create: `app/routes/_desktop._app.reports.tsx`
- Create: `app/routes/_desktop._app.migration.tsx`

The login screen replaces the current `_desktop._index.tsx` content. It renders the split layout (44% purple panel + 56% form) per spec Section 4.1. Uses `useSgiAuth().login(role)` on form submit.

The `_desktop._app/route.tsx` renders `SgiAppShell` which wraps `<Outlet/>` with sidebar + topbar.

Each placeholder route renders `EmptyState` with the appropriate icon, title, description, and CTA.

Consult mockup `03-screens-v2.html` for login visual and `05-onboard-arrange.html` for empty state.

- [ ] **Step 1: Create the `_app` pathless layout route**

`app/routes/_desktop._app/route.tsx`:

```tsx
import { SgiAppShell } from '~/components/sgi/app-shell/SgiAppShell';

export default function SgiAppLayout() {
  return <SgiAppShell />;
}
```

- [ ] **Step 2: Replace login screen in `_desktop._index.tsx`**

Build the full login screen per spec Section 4.1 with the split layout, role selector with Lucide `LuUsers` / `LuUser` icons, email/password inputs, and the "Ingresar" button that calls `login(selectedRole)`.

- [ ] **Step 3: Create 7 placeholder routes**

Each placeholder follows this pattern (example for clients):

```tsx
import { LuUsers } from 'react-icons/lu';
import { EmptyState } from '~/components/sgi/empty-state/EmptyState';

export default function ClientsPlaceholder() {
  return (
    <EmptyState
      icon={<LuUsers />}
      title="Modulo en desarrollo"
      description="El modulo de Clientes estara disponible pronto. Mientras tanto, puedes registrar clientes directamente desde Facturacion."
      ctaLabel="Ir a Facturacion"
      ctaPath="/billing"
    />
  );
}
```

Create one for each: clients, quotes, expenses, services, movements, reports, migration. Each uses the matching Lucide icon and contextual description.

- [ ] **Step 4: Test navigation**

```bash
npm run dev
```

Open browser:
- `/` → should show login screen
- Click "Ingresar" → should navigate to `/dashboard` (will be empty — next task)
- Sidebar links should navigate to placeholders
- Each placeholder shows the empty state component
- Logout should return to `/`

- [ ] **Step 5: Commit**

```bash
git add app/routes/_desktop._index.tsx app/routes/_desktop._index.module.scss app/routes/_desktop._app/ app/routes/_desktop._app.*.tsx
git commit -m "feat: add login screen, SGI app shell layout, and placeholder routes"
```

---

## Phase 2: Core Screens

### Task 8: Build KpiCard + Dashboard screen

**Files:**
- Create: `app/components/sgi/kpi-card/KpiCard.tsx`
- Create: `app/components/sgi/kpi-card/kpi-card.module.scss`
- Create: `app/components/sgi/fab/Fab.tsx`
- Create: `app/components/sgi/fab/fab.module.scss`
- Create: `app/routes/_desktop._app.dashboard.tsx`
- Create: `app/routes/_desktop._app.dashboard.module.scss`

The dashboard has 3 rows per spec Section 4.2:
1. KPIs (grid: 2fr 1fr 1fr 1fr) — hero Ganancia Neta + 3 regular
2. Charts (grid: 3fr 1fr) — Recharts AreaChart + PieChart donut
3. Tables (grid: 3fr 2fr) — Ventas Recientes + Stock Bajo

Plus the FAB in the bottom-right corner.

Consult mockup `03-dashboard-v3.html` for exact layout. Use data from `app/data/invoices.ts` (WEEKLY_SALES, PAYMENT_BREAKDOWN) and `app/data/products.ts` (getLowStockProducts).

The `KpiCard` component accepts: `accent`, `label`, `value`, `subtitle`, `hero` (boolean for 2fr variant).

For the charts, use Recharts `AreaChart` with purple gradient fill and `PieChart` with donut config. Reference the SVG mockup for exact styling. Use `var(--sgi-*)` tokens for chart colors.

- [ ] **Step 1: Create KpiCard component**
- [ ] **Step 2: Create Fab component**
- [ ] **Step 3: Create dashboard route with KPI row**
- [ ] **Step 4: Add chart row (AreaChart + PieChart)**
- [ ] **Step 5: Add tables row (Ventas Recientes + Stock Bajo)**
- [ ] **Step 6: Test in browser**

Navigate to `/dashboard` — should show all 3 rows with correct data, charts rendering, FAB visible.

- [ ] **Step 7: Commit**

```bash
git add app/components/sgi/kpi-card/ app/components/sgi/fab/ app/routes/_desktop._app.dashboard.*
git commit -m "feat: add dashboard with KPIs, Recharts area/donut charts, and data tables"
```

---

### Task 9: Build DataTable + Toolbar + Modal + Inventory screen

**Files:**
- Create: `app/components/sgi/data-table/DataTable.tsx`
- Create: `app/components/sgi/data-table/data-table.module.scss`
- Create: `app/components/sgi/toolbar/Toolbar.tsx`
- Create: `app/components/sgi/toolbar/toolbar.module.scss`
- Create: `app/components/sgi/modal/Modal.tsx`
- Create: `app/components/sgi/modal/modal.module.scss`
- Create: `app/components/sgi/select/Select.tsx`
- Create: `app/components/sgi/select/select.module.scss`
- Create: `app/routes/_desktop._app.inventory.tsx`
- Create: `app/routes/_desktop._app.inventory.module.scss`

The inventory screen has: toolbar (search + lab filter + print + "Nuevo producto"), a 9-column sortable data table, and a product creation modal.

Consult spec Section 4.3 and mockup `04-inventory-billing.html` for layout. Mockup `05-onboard-arrange.html` for the product modal form.

The `DataTable` component is generic — takes columns config, data, sort state, and optional row className function (for low-stock row tint).

The `Modal` component handles overlay, card, header (title + close), footer (actions), slide-up animation, focus trap, Escape to close.

Product search filters the PRODUCTS array by name or barcode. Lab filter uses a Select dropdown. Sort toggles on column header click.

- [ ] **Step 1: Create Modal component**
- [ ] **Step 2: Create Select component**
- [ ] **Step 3: Create DataTable component**
- [ ] **Step 4: Create Toolbar component**
- [ ] **Step 5: Create inventory route with toolbar + table**
- [ ] **Step 6: Add product modal form (9 fields, 2-column grid)**
- [ ] **Step 7: Test in browser**

Navigate to `/inventory`:
- Table shows 15 products with correct columns
- Search filters products
- Lab filter narrows by laboratorio
- Sort arrows toggle on header click
- "Nuevo producto" opens modal with form
- Low-stock rows (Losartan, Amoxicilina, Omeprazol, Metformina, Ranitidina) have red tint
- Omeprazol vencimiento shows in red (< 90 days)

- [ ] **Step 8: Commit**

```bash
git add app/components/sgi/data-table/ app/components/sgi/toolbar/ app/components/sgi/modal/ app/components/sgi/select/ app/routes/_desktop._app.inventory.*
git commit -m "feat: add inventory screen with sortable table, search, filters, and product modal"
```

---

### Task 10: Build billing components + Billing screen

**Files:**
- Create: `app/components/sgi/payment-selector/PaymentSelector.tsx`
- Create: `app/components/sgi/payment-selector/payment-selector.module.scss`
- Create: `app/components/sgi/quantity-control/QuantityControl.tsx`
- Create: `app/components/sgi/quantity-control/quantity-control.module.scss`
- Create: `app/components/sgi/invoice-panel/InvoicePanel.tsx`
- Create: `app/components/sgi/invoice-panel/invoice-panel.module.scss`
- Create: `app/components/sgi/invoice-preview/InvoicePreview.tsx`
- Create: `app/components/sgi/invoice-preview/invoice-preview.module.scss`
- Create: `app/components/sgi/toast/Toast.tsx`
- Create: `app/components/sgi/toast/toast.module.scss`
- Create: `app/routes/_desktop._app.billing.tsx`
- Create: `app/routes/_desktop._app.billing.module.scss`

The billing screen has a split layout: left (invoice history table) + right (320px InvoicePanel).

Consult spec Section 4.4 and mockup `04-inventory-billing.html` for layout. Mockup `06-harden-delight-optimize.html` for stock validation, editable qty, and invoice success states.

**QuantityControl**: -/+ buttons + editable center input (44px wide). Shows stock indicator. Validates qty ≤ max stock. Red border + inline error on overflow.

**PaymentSelector**: 3 pills (Efectivo / Transferencia / Datafono). Active state: purple border + tint.

**InvoicePanel**: Client search, product search (with out-of-stock disabled), item list with QuantityControl, PaymentSelector, totals box, confirm button.

**Toast**: Fixed top-right, slide from right, auto-dismiss 3s. Used for invoice success confirmation.

**InvoicePreview**: Receipt-style modal (pharmacy header, dashed borders, item list, purple total, Imprimir + Cerrar buttons).

**Billing flow:**
1. User selects client from search
2. Adds products (out-of-stock disabled in dropdown)
3. Adjusts quantities (validates against stock)
4. Selects payment method
5. Clicks "Confirmar factura"
6. Toast shows "Factura F-XXX creada" + InvoicePreview modal opens

- [ ] **Step 1: Create Toast component**
- [ ] **Step 2: Create QuantityControl component**
- [ ] **Step 3: Create PaymentSelector component**
- [ ] **Step 4: Create InvoicePreview component**
- [ ] **Step 5: Create InvoicePanel component**
- [ ] **Step 6: Create billing route with split layout**
- [ ] **Step 7: Test full billing flow**

Navigate to `/billing`:
- Left side shows invoice history table
- Right panel: select client, add products, adjust qty, select payment, confirm
- Out-of-stock products (Amoxicilina) show "Sin stock" and are not selectable
- Qty > stock shows red border + error message
- Confirm shows green toast + invoice preview modal
- "Imprimir" and "Cerrar" buttons work

- [ ] **Step 8: Commit**

```bash
git add app/components/sgi/payment-selector/ app/components/sgi/quantity-control/ app/components/sgi/invoice-panel/ app/components/sgi/invoice-preview/ app/components/sgi/toast/ app/routes/_desktop._app.billing.*
git commit -m "feat: add billing screen with invoice panel, stock validation, and success flow"
```

---

## Phase 3: Integration & Polish

### Task 11: Update control panel sidebar + add SGI component showcase routes

**Files:**
- Modify: `app/components/sidebar/Sidebar.tsx`

- [ ] **Step 1: Add LaCaja AI section to control panel sidebar**

Add a new section to the `sections` array in `app/components/sidebar/Sidebar.tsx`:

```typescript
{
  title: "LaCaja AI",
  items: [
    { name: "SGI Dashboard", icon: <LuLayoutGrid />, path: "/ui-ux/components/sgi-dashboard" },
    { name: "SGI Sidebar", icon: <LuPanelLeft />, path: "/ui-ux/components/sgi-sidebar" },
    { name: "SGI KPI Card", icon: <LuBarChart3 />, path: "/ui-ux/components/sgi-kpi-card" },
    { name: "SGI Data Table", icon: <LuTable />, path: "/ui-ux/components/sgi-data-table" },
  ],
},
```

Import the additional icons at the top.

- [ ] **Step 2: Verify sidebar renders**

```bash
npm run dev
```

Navigate to `/ui-ux` — "LaCaja AI" section should appear in sidebar. Links go to the dynamic route `ui-ux.$category.$name` which shows a placeholder.

- [ ] **Step 3: Commit**

```bash
git add app/components/sidebar/Sidebar.tsx
git commit -m "feat: add LaCaja AI section to control panel sidebar"
```

---

### Task 12: Final validation + full navigation test

**Files:** None (testing only)

- [ ] **Step 1: Run full validation**

```bash
npm run validate
```

Expected: typecheck + lint pass with no errors.

- [ ] **Step 2: Run production build**

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 3: Manual navigation test**

Open dev server and verify this flow:
1. `/` → Login screen renders inside MacWindow
2. Select "Administrador" → click "Ingresar" → redirects to `/dashboard`
3. Dashboard: KPIs render, charts render (area + donut), tables show data, FAB visible
4. Click "Inventario" in sidebar → `/inventory` with toolbar + table
5. Click "Nuevo producto" → modal opens with 9-field form
6. Close modal → click "Facturacion" → `/billing` with split layout
7. Add a product, adjust qty, select payment, click "Confirmar" → toast + preview
8. Click "Clientes" → placeholder empty state with CTA
9. Click FAB → navigates to `/billing`
10. Click "Cerrar sesion" → returns to `/`
11. Navigate to control panel via Apple icon → `/ui-ux` sidebar shows "LaCaja AI" section

- [ ] **Step 4: Commit any fixes**

```bash
git add -A
git commit -m "fix: address validation and navigation issues"
```

---

## File Summary

| Phase | Files Created | Files Modified |
|-------|--------------|----------------|
| 1: Foundation | 27 files (tokens, data, context, 5 atomic components, 3 shell components, 8 placeholder routes, 1 layout route) | 3 files (root.tsx, app.css, package.json) |
| 2: Core Screens | 20 files (KpiCard, Fab, DataTable, Toolbar, Modal, Select, PaymentSelector, QuantityControl, InvoicePanel, InvoicePreview, Toast + 3 screen routes with SCSS) | 0 |
| 3: Integration | 0 | 1 file (Sidebar.tsx) |
| **Total** | **47 files** | **4 files** |

---

## Task Dependency Graph

```
Task 1 (recharts + fonts)
  └─→ Task 2 (tokens) ─→ Task 5 (atomic components) ─→ Task 6 (shell) ─→ Task 7 (routes + login)
Task 3 (mock data) ─────────────────────────────────────────────────────→ Task 7
Task 4 (auth context) ──────────────────────────────────────────────────→ Task 7

Task 7 (routes) ─→ Task 8 (dashboard)
Task 7 (routes) ─→ Task 9 (inventory)
Task 7 (routes) ─→ Task 10 (billing)

Tasks 8, 9, 10 ─→ Task 11 (control panel)
Task 11 ─→ Task 12 (validation)
```

**Parallelizable:** Tasks 1-4 can run in parallel. Tasks 8, 9, 10 can run in parallel (after Task 7).
