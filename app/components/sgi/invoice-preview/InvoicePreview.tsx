import { LuPrinter, LuX } from 'react-icons/lu';
import { Modal } from '~/components/sgi/modal/Modal';
import { Button } from '~/components/sgi/button/Button';
import { formatCOP } from '~/data/products';
import styles from './invoice-preview.module.scss';

interface InvoiceLineItem {
  readonly name: string;
  readonly quantity: number;
  readonly unitPrice: number;
  readonly lineTotal: number;
}

interface InvoicePreviewProps {
  readonly invoiceNumber: string;
  readonly clientName: string;
  readonly items: readonly InvoiceLineItem[];
  readonly total: number;
  readonly paymentMethod: string;
  readonly date: string;
  readonly onClose: () => void;
  readonly onPrint: () => void;
}

export function InvoicePreview({
  invoiceNumber,
  clientName,
  items,
  total,
  paymentMethod,
  date,
  onClose,
  onPrint,
}: InvoicePreviewProps) {
  const subtotal = items.reduce((acc, item) => acc + item.lineTotal, 0);

  const footer = (
    <div className={styles.footerButtons}>
      <Button variant="secondary" onClick={onClose}>
        <LuX size={15} />
        Cerrar
      </Button>
      <Button variant="primary" onClick={onPrint}>
        <LuPrinter size={15} />
        Imprimir
      </Button>
    </div>
  );

  return (
    <Modal isOpen title="Vista previa" onClose={onClose} footer={footer}>
      <div className={styles.receipt}>
        {/* Pharmacy header */}
        <header className={styles.receiptHeader}>
          <p className={styles.pharmacyName}>Farma Anita</p>
          <p className={styles.pharmacyMeta}>NIT 901.234.567-8</p>
          <p className={styles.pharmacyMeta}>Cll 36 #27-45, Floridablanca</p>
        </header>

        {/* Invoice metadata */}
        <section className={styles.invoiceMeta}>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Factura</span>
            <span className={styles.metaValueMono}>{invoiceNumber}</span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Cliente</span>
            <span className={styles.metaValue}>{clientName}</span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Fecha</span>
            <span className={styles.metaValue}>{date}</span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Pago</span>
            <span className={styles.metaValue}>{paymentMethod}</span>
          </div>
        </section>

        {/* Items list */}
        <section className={styles.itemsList}>
          {items.map((item, idx) => (
            <div key={idx} className={styles.itemRow}>
              <div className={styles.itemLeft}>
                <span className={styles.itemName}>{item.name}</span>
                <span className={styles.itemQty}>
                  x{item.quantity} · {formatCOP(item.unitPrice)} c/u
                </span>
              </div>
              <span className={styles.itemTotal}>{formatCOP(item.lineTotal)}</span>
            </div>
          ))}
        </section>

        {/* Subtotal if multiple items */}
        {items.length > 1 && (
          <div className={styles.subtotalRow}>
            <span className={styles.subtotalLabel}>Subtotal</span>
            <span className={styles.subtotalValue}>{formatCOP(subtotal)}</span>
          </div>
        )}

        {/* Total */}
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>TOTAL</span>
          <span className={styles.totalValue}>{formatCOP(total)}</span>
        </div>
      </div>
    </Modal>
  );
}
