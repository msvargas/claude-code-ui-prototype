import { useState, useRef, useEffect } from 'react';
import { LuCheck, LuTrash2 } from 'react-icons/lu';
import { Button } from '~/components/sgi/button/Button';
import { SearchInput } from '~/components/sgi/input/Input';
import { Badge } from '~/components/sgi/badge/Badge';
import { QuantityControl } from '~/components/sgi/quantity-control/QuantityControl';
import { PaymentSelector, type PaymentMethod } from '~/components/sgi/payment-selector/PaymentSelector';
import { PRODUCTS, formatCOP, type Product } from '~/data/products';
import { INVOICES } from '~/data/invoices';
import { CLIENTS, searchClients, getClientFullName, type Client } from '~/data/clients';
import styles from './invoice-panel.module.scss';

interface LineItem {
  readonly product: Product;
  readonly quantity: number;
}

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

interface InvoicePanelProps {
  readonly onInvoiceCreated: (invoice: CreatedInvoice) => void;
}

function searchProducts(query: string): readonly Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return PRODUCTS.slice(0, 6);
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.codigoBarras.includes(q) ||
      p.laboratorio.toLowerCase().includes(q),
  );
}

function generateInvoiceNumber(): string {
  const next = INVOICES.length + 1;
  return `F-${String(next).padStart(3, '0')}`;
}

export function InvoicePanel({ onInvoiceCreated }: InvoicePanelProps) {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [clientSearch, setClientSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [items, setItems] = useState<LineItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('efectivo');
  const [showClientDropdown, setShowClientDropdown] = useState(false);
  const [showProductDropdown, setShowProductDropdown] = useState(false);

  const clientRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (clientRef.current && !clientRef.current.contains(e.target as Node)) {
        setShowClientDropdown(false);
      }
      if (productRef.current && !productRef.current.contains(e.target as Node)) {
        setShowProductDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const clientResults = searchClients(CLIENTS, clientSearch);
  const productResults = searchProducts(productSearch);

  const handleSelectClient = (client: Client) => {
    setSelectedClient(client);
    setClientSearch(getClientFullName(client));
    setShowClientDropdown(false);
  };

  const handleAddProduct = (product: Product) => {
    if (product.stock === 0) return;
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
            : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setProductSearch('');
    setShowProductDropdown(false);
  };

  const handleQuantityChange = (productId: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item,
      ),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const subtotal = items.reduce((acc, item) => acc + item.product.precioVenta * item.quantity, 0);

  const handleConfirm = () => {
    if (items.length === 0) return;

    const invoiceNumber = generateInvoiceNumber();
    const clientName = selectedClient ? getClientFullName(selectedClient) : 'Cliente General';
    const mappedItems = items.map((item) => ({
      name: item.product.name,
      quantity: item.quantity,
      unitPrice: item.product.precioVenta,
      lineTotal: item.product.precioVenta * item.quantity,
    }));

    onInvoiceCreated({
      number: invoiceNumber,
      clientName,
      items: mappedItems,
      total: subtotal,
      paymentMethod:
        paymentMethod === 'efectivo'
          ? 'Efectivo'
          : paymentMethod === 'transferencia'
            ? 'Transferencia'
            : 'Datáfono',
    });

    // Reset panel
    setSelectedClient(null);
    setClientSearch('');
    setProductSearch('');
    setItems([]);
    setPaymentMethod('efectivo');
  };

  return (
    <div className={styles.panel}>
      <h2 className={styles.heading}>Nueva Factura</h2>

      {/* Client search */}
      <div className={styles.field} ref={clientRef}>
        <label className={styles.fieldLabel}>Cliente</label>
        <div className={styles.dropdownWrapper}>
          <SearchInput
            placeholder="Buscar cliente..."
            value={clientSearch}
            onChange={(val) => {
              setClientSearch(val);
              setSelectedClient(null);
              setShowClientDropdown(true);
            }}
            className={styles.searchInput}
          />
          {showClientDropdown && clientSearch && (
            <div className={styles.dropdown}>
              {clientResults.length === 0 ? (
                <div className={styles.dropdownEmpty}>Sin resultados</div>
              ) : (
                clientResults.map((client) => (
                  <button
                    key={client.id}
                    type="button"
                    className={styles.dropdownItem}
                    onClick={() => handleSelectClient(client)}
                  >
                    <span className={styles.dropdownItemName}>{getClientFullName(client)}</span>
                    <span className={styles.dropdownItemMeta}>{client.cedula}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
        {selectedClient && (
          <p className={styles.selectedInfo}>
            Seleccionado: <strong>{getClientFullName(selectedClient)}</strong>
          </p>
        )}
      </div>

      {/* Product search */}
      <div className={styles.field} ref={productRef}>
        <label className={styles.fieldLabel}>Agregar producto</label>
        <div className={styles.dropdownWrapper}>
          <SearchInput
            placeholder="Nombre o codigo de barras..."
            value={productSearch}
            onChange={(val) => {
              setProductSearch(val);
              setShowProductDropdown(true);
            }}
            className={styles.searchInput}
          />
          {showProductDropdown && productSearch && (
            <div className={styles.dropdown}>
              {productResults.length === 0 ? (
                <div className={styles.dropdownEmpty}>Sin resultados</div>
              ) : (
                productResults.map((product) => {
                  const outOfStock = product.stock === 0;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      className={`${styles.dropdownItem} ${outOfStock ? styles.dropdownItemDisabled : ''}`}
                      onClick={() => handleAddProduct(product)}
                      disabled={outOfStock}
                    >
                      <div className={styles.productDropdownLeft}>
                        <span className={styles.dropdownItemName}>{product.name}</span>
                        <span className={styles.dropdownItemMeta}>
                          {product.laboratorio} · {formatCOP(product.precioVenta)}
                        </span>
                      </div>
                      {outOfStock ? (
                        <Badge variant="danger">Sin stock</Badge>
                      ) : (
                        <span className={styles.stockBadge}>{product.stock}</span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>

      {/* Items list */}
      <div className={styles.itemsList}>
        {items.length === 0 ? (
          <div className={styles.emptyItems}>
            <p>Sin productos agregados</p>
            <p>Busca un producto arriba para agregarlo</p>
          </div>
        ) : (
          items.map((item) => {
            const remaining = item.product.stock;
            const lineTotal = item.product.precioVenta * item.quantity;
            const overStock = item.quantity > remaining;

            return (
              <div key={item.product.id} className={styles.itemCard}>
                <div className={styles.itemRow}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{item.product.name}</span>
                    <span className={styles.itemMeta}>
                      {item.product.laboratorio} · {formatCOP(item.product.precioVenta)} c/u ·{' '}
                      <span className={styles.stockCount}>Stock: {remaining}</span>
                    </span>
                  </div>
                  <div className={styles.itemControls}>
                    <QuantityControl
                      value={item.quantity}
                      onChange={(qty) => handleQuantityChange(item.product.id, qty)}
                      max={item.product.stock}
                      error={overStock ? `Solo quedan ${remaining} unidades` : undefined}
                    />
                    <span className={styles.lineTotal}>{formatCOP(lineTotal)}</span>
                    <button
                      type="button"
                      className={styles.removeBtn}
                      onClick={() => handleRemoveItem(item.product.id)}
                      aria-label={`Quitar ${item.product.name}`}
                    >
                      <LuTrash2 size={13} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Payment selector */}
      <div className={styles.field}>
        <label className={styles.fieldLabel}>Metodo de pago</label>
        <PaymentSelector value={paymentMethod} onChange={setPaymentMethod} />
      </div>

      {/* Totals */}
      <div className={styles.totalsBox}>
        <div className={styles.subtotalRow}>
          <span className={styles.subtotalLabel}>Subtotal</span>
          <span className={styles.subtotalValue}>{formatCOP(subtotal)}</span>
        </div>
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Total</span>
          <span className={styles.totalValue}>{formatCOP(subtotal)}</span>
        </div>
      </div>

      {/* Confirm button */}
      <Button
        variant="primary"
        onClick={handleConfirm}
        disabled={items.length === 0}
        className={styles.confirmBtn}
      >
        <LuCheck size={16} />
        Confirmar factura
      </Button>
    </div>
  );
}
