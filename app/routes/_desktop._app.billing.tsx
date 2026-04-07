import { useState } from 'react';
import { Card, CardHeader } from '~/components/sgi/card/Card';
import { Badge } from '~/components/sgi/badge/Badge';
import { SearchInput } from '~/components/sgi/input/Input';
import { InvoicePanel } from '~/components/sgi/invoice-panel/InvoicePanel';
import { InvoicePreview } from '~/components/sgi/invoice-preview/InvoicePreview';
import { Toast, useToast } from '~/components/sgi/toast/Toast';
import { tableStyles } from '~/components/sgi/data-table/DataTable';
import { INVOICES, getPaymentMethodLabel, type Invoice } from '~/data/invoices';
import { formatCOP } from '~/data/products';
import styles from './_desktop._app.billing.module.scss';

export const handle = { title: 'Facturacion No POS', subtitle: '8 facturas hoy' };

interface CreatedInvoice {
  readonly number: string;
  readonly clientName: string;
  readonly items: readonly {
    readonly name: string;
    readonly quantity: number;
    readonly unitPrice: number;
    readonly lineTotal: number;
  }[];
  readonly total: number;
  readonly paymentMethod: string;
}

function getPaymentBadgeVariant(
  method: Invoice['metodoPago'],
): 'success' | 'info' | 'warning' {
  if (method === 'efectivo') return 'success';
  if (method === 'transferencia') return 'info';
  return 'warning';
}

function formatFecha(fecha: string): string {
  return new Date(fecha).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
}

export default function BillingPage() {
  const { toast, show: showToast, dismiss: dismissToast } = useToast();
  const [previewInvoice, setPreviewInvoice] = useState<CreatedInvoice | null>(null);
  const [invoiceSearch, setInvoiceSearch] = useState('');

  const filteredInvoices = INVOICES.filter((inv) => {
    if (!invoiceSearch) return true;
    const q = invoiceSearch.toLowerCase();
    return (
      inv.id.toLowerCase().includes(q) ||
      inv.clientName.toLowerCase().includes(q)
    );
  }).slice(0, 5);

  const handleInvoiceCreated = (invoice: CreatedInvoice) => {
    showToast({
      type: 'success',
      title: `Factura ${invoice.number} creada`,
      subtitle: `${invoice.clientName} · ${formatCOP(invoice.total)} · ${invoice.paymentMethod}`,
    });
    setPreviewInvoice(invoice);
  };

  const handleClosePreview = () => {
    setPreviewInvoice(null);
  };

  const handlePrint = () => {
    window.print();
  };

  const today = new Date().toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className={styles.billingLayout}>
      {/* Left: Invoice history */}
      <div className={styles.historyPanel}>
        <Card>
          <CardHeader
            title="Facturas del Dia"
            action={
              <SearchInput
                placeholder="Buscar factura..."
                value={invoiceSearch}
                onChange={setInvoiceSearch}
                className={styles.historySearch}
              />
            }
          />
          <div style={{ overflowX: 'auto' }}>
            <table className={tableStyles.table}>
              <thead>
                <tr>
                  <th className={tableStyles.th}>No.</th>
                  <th className={tableStyles.th}>Cliente</th>
                  <th className={`${tableStyles.th} ${tableStyles.thCenter}`}>Items</th>
                  <th className={`${tableStyles.th} ${tableStyles.thRight}`}>Total</th>
                  <th className={`${tableStyles.th} ${tableStyles.thCenter}`}>Pago</th>
                  <th className={`${tableStyles.th} ${tableStyles.thRight}`}>Hora</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((inv) => (
                  <tr key={inv.id} className={tableStyles.rowHover}>
                    <td className={`${tableStyles.td} ${tableStyles.tdMono} ${tableStyles.tdBold}`}>
                      {inv.id}
                    </td>
                    <td className={tableStyles.td}>{inv.clientName}</td>
                    <td className={`${tableStyles.td} ${tableStyles.tdCenter} ${tableStyles.tdMuted}`}>
                      {inv.items.length}
                    </td>
                    <td className={`${tableStyles.td} ${tableStyles.tdRight} ${tableStyles.tdMono} ${tableStyles.tdBold}`}>
                      {formatCOP(inv.total)}
                    </td>
                    <td className={`${tableStyles.td} ${tableStyles.tdCenter}`}>
                      <Badge variant={getPaymentBadgeVariant(inv.metodoPago)}>
                        {getPaymentMethodLabel(inv.metodoPago)}
                      </Badge>
                    </td>
                    <td className={`${tableStyles.td} ${tableStyles.tdRight} ${tableStyles.tdMuted}`}>
                      {formatFecha(inv.fecha)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={tableStyles.footer}>
            <span>Mostrando {filteredInvoices.length} facturas</span>
            <span>{today}</span>
          </div>
        </Card>
      </div>

      {/* Right: Invoice creation panel */}
      <aside className={styles.invoicePanel}>
        <InvoicePanel onInvoiceCreated={handleInvoiceCreated} />
      </aside>

      {/* Toast notification */}
      {toast && (
        <Toast
          type={toast.type}
          title={toast.title}
          subtitle={toast.subtitle}
          onDismiss={dismissToast}
        />
      )}

      {/* Invoice preview modal */}
      {previewInvoice && (
        <InvoicePreview
          invoiceNumber={previewInvoice.number}
          clientName={previewInvoice.clientName}
          items={previewInvoice.items}
          total={previewInvoice.total}
          paymentMethod={previewInvoice.paymentMethod}
          date={new Date().toLocaleDateString('es-CO', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          })}
          onClose={handleClosePreview}
          onPrint={handlePrint}
        />
      )}
    </div>
  );
}
