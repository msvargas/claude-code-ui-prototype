export type PaymentMethod = 'efectivo' | 'transferencia' | 'datafono';

export interface InvoiceItem {
  readonly productId: string;
  readonly name: string;
  readonly quantity: number;
  readonly precioUnitario: number;
  readonly subtotal: number;
}

export interface Invoice {
  readonly id: string;
  readonly clientId: string;
  readonly clientName: string;
  readonly items: readonly InvoiceItem[];
  readonly subtotal: number;
  readonly iva: number;
  readonly total: number;
  readonly metodoPago: PaymentMethod;
  readonly fecha: string;
  readonly estado: 'pagada' | 'pendiente' | 'anulada';
}

export interface WeeklySalesEntry {
  readonly day: string;
  readonly total: number;
}

export interface PaymentBreakdownEntry {
  readonly name: string;
  readonly value: number;
  readonly color: string;
}

export function getPaymentMethodLabel(method: PaymentMethod): string {
  const labels: Record<PaymentMethod, string> = {
    efectivo: 'Efectivo',
    transferencia: 'Transferencia',
    datafono: 'Datáfono',
  };
  return labels[method];
}

export const INVOICES: readonly Invoice[] = [
  {
    id: 'FAC-2026-0041',
    clientId: 'cli-001',
    clientName: 'María Rodríguez Pérez',
    items: [
      {
        productId: 'prod-001',
        name: 'Acetaminofen 500mg',
        quantity: 2,
        precioUnitario: 7200,
        subtotal: 14400,
      },
      {
        productId: 'prod-007',
        name: 'Loratadina 10mg',
        quantity: 1,
        precioUnitario: 6400,
        subtotal: 6400,
      },
    ],
    subtotal: 20800,
    iva: 0,
    total: 20800,
    metodoPago: 'efectivo',
    fecha: '2026-04-06T09:14:00',
    estado: 'pagada',
  },
  {
    id: 'FAC-2026-0040',
    clientId: 'cli-002',
    clientName: 'Jorge Gómez Torres',
    items: [
      {
        productId: 'prod-008',
        name: 'Enalapril 10mg',
        quantity: 1,
        precioUnitario: 11200,
        subtotal: 11200,
      },
      {
        productId: 'prod-005',
        name: 'Metformina 850mg',
        quantity: 1,
        precioUnitario: 12400,
        subtotal: 12400,
      },
    ],
    subtotal: 23600,
    iva: 0,
    total: 23600,
    metodoPago: 'transferencia',
    fecha: '2026-04-06T08:52:00',
    estado: 'pagada',
  },
  {
    id: 'FAC-2026-0039',
    clientId: 'cli-004',
    clientName: 'Droguería El Alivio S.A.S.',
    items: [
      {
        productId: 'prod-013',
        name: 'Azitromicina 500mg',
        quantity: 5,
        precioUnitario: 21500,
        subtotal: 107500,
      },
      {
        productId: 'prod-004',
        name: 'Ibuprofeno 400mg',
        quantity: 10,
        precioUnitario: 8600,
        subtotal: 86000,
      },
    ],
    subtotal: 193500,
    iva: 0,
    total: 193500,
    metodoPago: 'datafono',
    fecha: '2026-04-05T16:30:00',
    estado: 'pagada',
  },
  {
    id: 'FAC-2026-0038',
    clientId: 'cli-003',
    clientName: 'Ana Martínez López',
    items: [
      {
        productId: 'prod-003',
        name: 'Omeprazol 20mg',
        quantity: 1,
        precioUnitario: 11500,
        subtotal: 11500,
      },
    ],
    subtotal: 11500,
    iva: 0,
    total: 11500,
    metodoPago: 'efectivo',
    fecha: '2026-04-05T14:10:00',
    estado: 'pagada',
  },
  {
    id: 'FAC-2026-0037',
    clientId: 'cli-000',
    clientName: 'Cliente General',
    items: [
      {
        productId: 'prod-010',
        name: 'Cetirizina 10mg',
        quantity: 2,
        precioUnitario: 5400,
        subtotal: 10800,
      },
      {
        productId: 'prod-001',
        name: 'Acetaminofen 500mg',
        quantity: 1,
        precioUnitario: 7200,
        subtotal: 7200,
      },
    ],
    subtotal: 18000,
    iva: 0,
    total: 18000,
    metodoPago: 'efectivo',
    fecha: '2026-04-05T11:45:00',
    estado: 'pagada',
  },
  {
    id: 'FAC-2026-0036',
    clientId: 'cli-005',
    clientName: 'Carlos Herrera Díaz',
    items: [
      {
        productId: 'prod-002',
        name: 'Losartan 50mg',
        quantity: 1,
        precioUnitario: 14200,
        subtotal: 14200,
      },
      {
        productId: 'prod-014',
        name: 'Hidroclorotiazida 25mg',
        quantity: 1,
        precioUnitario: 5200,
        subtotal: 5200,
      },
    ],
    subtotal: 19400,
    iva: 0,
    total: 19400,
    metodoPago: 'transferencia',
    fecha: '2026-04-04T10:20:00',
    estado: 'pagada',
  },
  {
    id: 'FAC-2026-0035',
    clientId: 'cli-001',
    clientName: 'María Rodríguez Pérez',
    items: [
      {
        productId: 'prod-015',
        name: 'Fluconazol 150mg',
        quantity: 1,
        precioUnitario: 14600,
        subtotal: 14600,
      },
    ],
    subtotal: 14600,
    iva: 0,
    total: 14600,
    metodoPago: 'efectivo',
    fecha: '2026-04-04T09:05:00',
    estado: 'pagada',
  },
  {
    id: 'FAC-2026-0034',
    clientId: 'cli-000',
    clientName: 'Cliente General',
    items: [
      {
        productId: 'prod-009',
        name: 'Diclofenaco 50mg',
        quantity: 1,
        precioUnitario: 8200,
        subtotal: 8200,
      },
      {
        productId: 'prod-012',
        name: 'Naproxeno 500mg',
        quantity: 1,
        precioUnitario: 13200,
        subtotal: 13200,
      },
    ],
    subtotal: 21400,
    iva: 0,
    total: 21400,
    metodoPago: 'datafono',
    fecha: '2026-04-03T15:55:00',
    estado: 'anulada',
  },
] as const;

export const WEEKLY_SALES: readonly WeeklySalesEntry[] = [
  { day: 'Lun', total: 980000 },
  { day: 'Mar', total: 1240000 },
  { day: 'Mié', total: 1105000 },
  { day: 'Jue', total: 1380000 },
  { day: 'Vie', total: 1720000 },
  { day: 'Sáb', total: 1560000 },
  { day: 'Hoy', total: 302800 },
] as const;

export const PAYMENT_BREAKDOWN: readonly PaymentBreakdownEntry[] = [
  { name: 'Efectivo', value: 55, color: '#15803D' },
  { name: 'Transferencia', value: 28, color: '#4845A8' },
  { name: 'Datáfono', value: 17, color: '#B45309' },
] as const;
