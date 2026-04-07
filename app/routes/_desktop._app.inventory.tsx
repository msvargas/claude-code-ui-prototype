import { useState } from 'react';
import {
  LuPencil,
  LuTrash2,
  LuPlus,
  LuPrinter,
  LuChevronUp,
  LuChevronDown,
  LuChevronsUpDown,
  LuCalendar,
  LuScanLine,
  LuCheck,
} from 'react-icons/lu';
import { Card } from '~/components/sgi/card/Card';
import { Badge } from '~/components/sgi/badge/Badge';
import { Button } from '~/components/sgi/button/Button';
import { SearchInput, Input } from '~/components/sgi/input/Input';
import { Fab } from '~/components/sgi/fab/Fab';
import { Toolbar } from '~/components/sgi/toolbar/Toolbar';
import { Modal } from '~/components/sgi/modal/Modal';
import { Select } from '~/components/sgi/select/Select';
import { tableStyles } from '~/components/sgi/data-table/DataTable';
import { PRODUCTS, formatCOP, getTotalInventoryValue, type Product } from '~/data/products';
import styles from './_desktop._app.inventory.module.scss';

export const handle = { title: 'Inventario de Medicamentos', subtitle: '248 productos' };

type SortDirection = 'asc' | 'desc';
type SortColumn = 'name' | 'precioVenta' | 'stock' | 'vencimiento' | 'margen';

const DAYS_90 = 90 * 24 * 60 * 60 * 1000;

function isExpiringSoon(vencimiento: string): boolean {
  const expiry = new Date(vencimiento).getTime();
  const now = Date.now();
  return expiry - now < DAYS_90;
}

function formatVencimiento(vencimiento: string): string {
  const date = new Date(vencimiento);
  return date.toLocaleDateString('es-CO', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

function getStockVariant(stock: number, min: number): 'success' | 'warning' | 'danger' {
  if (stock === 0 || stock < min) return 'danger';
  if (stock === min) return 'warning';
  return 'success';
}

const UNIQUE_LABS = Array.from(new Set(PRODUCTS.map((p) => p.laboratorio))).sort();

const LAB_OPTIONS = [
  { value: 'all', label: 'Todos los labs' },
  ...UNIQUE_LABS.map((lab) => ({ value: lab, label: lab })),
];

interface ProductFormState {
  readonly nombre: string;
  readonly presentacion: string;
  readonly precioCosto: string;
  readonly precioVenta: string;
  readonly stockActual: string;
  readonly stockMinimo: string;
  readonly vencimiento: string;
  readonly laboratorio: string;
  readonly codigoBarras: string;
}

const EMPTY_FORM: ProductFormState = {
  nombre: '',
  presentacion: '',
  precioCosto: '',
  precioVenta: '',
  stockActual: '',
  stockMinimo: '10',
  vencimiento: '',
  laboratorio: '',
  codigoBarras: '',
};

function calcMargin(costo: string, venta: string): string {
  const c = parseFloat(costo);
  const v = parseFloat(venta);
  if (!c || !v || c <= 0 || v <= 0) return '—';
  const margin = ((v - c) / c) * 100;
  return `${margin.toFixed(1)}%`;
}

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [labFilter, setLabFilter] = useState('all');
  const [sortColumn, setSortColumn] = useState<SortColumn>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<ProductFormState>(EMPTY_FORM);

  const handleSort = (column: SortColumn) => {
    if (sortColumn === column) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const filteredProducts = PRODUCTS.filter((p) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.codigoBarras.includes(q)) {
        return false;
      }
    }
    if (labFilter !== 'all' && p.laboratorio !== labFilter) {
      return false;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aVal = a[sortColumn as keyof Product];
    const bVal = b[sortColumn as keyof Product];
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    }
    return sortDirection === 'asc'
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  const totalInventoryValue = getTotalInventoryValue(filteredProducts);

  const openModal = () => {
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleFormChange = (field: keyof ProductFormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    closeModal();
  };

  const renderSortIcon = (column: SortColumn) => {
    if (sortColumn !== column) {
      return <LuChevronsUpDown size={12} className={`${styles.sortIcon} ${styles.sortIconInactive}`} />;
    }
    return sortDirection === 'asc'
      ? <LuChevronUp size={12} className={styles.sortIcon} />
      : <LuChevronDown size={12} className={styles.sortIcon} />;
  };

  const calculatedMargin = calcMargin(form.precioCosto, form.precioVenta);

  const modalFooter = (
    <>
      <Button variant="secondary" onClick={closeModal}>
        Cancelar
      </Button>
      <Button variant="primary" onClick={handleSave}>
        <LuCheck size={16} />
        Guardar producto
      </Button>
    </>
  );

  return (
    <div className={styles.inventory}>
      {/* Toolbar */}
      <Toolbar>
        <SearchInput
          placeholder="Buscar por nombre o codigo..."
          value={searchQuery}
          onChange={setSearchQuery}
          className={styles.toolbarSearch}
        />
        <Select
          value={labFilter}
          onChange={setLabFilter}
          options={LAB_OPTIONS}
          className={styles.toolbarSelect}
        />
        <Button
          variant="icon"
          ariaLabel="Imprimir inventario"
        >
          <LuPrinter size={16} />
        </Button>
        <div className={styles.toolbarSpacer} />
        <Button variant="primary" onClick={openModal}>
          <LuPlus size={16} />
          Nuevo producto
        </Button>
      </Toolbar>

      {/* Table */}
      <Card>
        <div style={{ overflowX: 'auto' }}>
          <table className={tableStyles.table}>
            <thead>
              <tr>
                <th
                  className={`${tableStyles.th} ${tableStyles.thSortable}`}
                  onClick={() => handleSort('name')}
                >
                  <span className={styles.sortHeader}>
                    Producto
                    {renderSortIcon('name')}
                  </span>
                </th>
                <th className={tableStyles.th}>Presentacion</th>
                <th
                  className={`${tableStyles.th} ${tableStyles.thRight} ${tableStyles.thSortable}`}
                  onClick={() => handleSort('precioVenta')}
                >
                  <span className={styles.sortHeader}>
                    Precio
                    {renderSortIcon('precioVenta')}
                  </span>
                </th>
                <th
                  className={`${tableStyles.th} ${tableStyles.thCenter} ${tableStyles.thSortable}`}
                  onClick={() => handleSort('stock')}
                >
                  <span className={styles.sortHeader}>
                    Stock
                    {renderSortIcon('stock')}
                  </span>
                </th>
                <th className={`${tableStyles.th} ${tableStyles.thCenter}`}>Min</th>
                <th
                  className={`${tableStyles.th} ${tableStyles.thSortable}`}
                  onClick={() => handleSort('vencimiento')}
                >
                  <span className={styles.sortHeader}>
                    Vence
                    {renderSortIcon('vencimiento')}
                  </span>
                </th>
                <th
                  className={`${tableStyles.th} ${tableStyles.thRight} ${tableStyles.thSortable}`}
                  onClick={() => handleSort('margen')}
                >
                  <span className={styles.sortHeader}>
                    Margen
                    {renderSortIcon('margen')}
                  </span>
                </th>
                <th className={tableStyles.th}>Lab</th>
                <th className={`${tableStyles.th} ${tableStyles.thCenter}`}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {sortedProducts.map((product) => {
                const isLowStock = product.stock <= product.stockMinimo;
                const expiring = isExpiringSoon(product.vencimiento);
                const rowClass = [
                  tableStyles.rowHover,
                  isLowStock ? tableStyles.rowLowStock : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <tr key={product.id} className={rowClass}>
                    <td className={`${tableStyles.td} ${tableStyles.tdBold}`}>
                      {product.name}
                    </td>
                    <td className={`${tableStyles.td} ${tableStyles.tdMuted}`}>
                      {product.presentacion}
                    </td>
                    <td className={`${tableStyles.td} ${tableStyles.tdRight} ${tableStyles.tdMono}`}>
                      {formatCOP(product.precioVenta)}
                    </td>
                    <td className={`${tableStyles.td} ${tableStyles.tdCenter}`}>
                      <Badge variant={getStockVariant(product.stock, product.stockMinimo)}>
                        {product.stock}
                      </Badge>
                    </td>
                    <td className={`${tableStyles.td} ${tableStyles.tdCenter} ${tableStyles.tdMuted}`}>
                      {product.stockMinimo}
                    </td>
                    <td className={tableStyles.td}>
                      <span className={expiring ? styles.vencimientoDanger : undefined}>
                        {formatVencimiento(product.vencimiento)}
                      </span>
                    </td>
                    <td className={`${tableStyles.td} ${tableStyles.tdRight}`}>
                      <span className={product.margen < 20 ? styles.margenLow : styles.margenNormal}>
                        {product.margen}%
                      </span>
                    </td>
                    <td className={`${tableStyles.td}`}>
                      <span className={styles.labLabel}>{product.laboratorio}</span>
                    </td>
                    <td className={`${tableStyles.td} ${tableStyles.tdCenter}`}>
                      <div className={styles.actionButtons}>
                        <button
                          type="button"
                          className={`${styles.actionBtn} ${styles.actionBtnEdit}`}
                          aria-label={`Editar ${product.name}`}
                        >
                          <LuPencil size={13} strokeWidth={2} />
                        </button>
                        <button
                          type="button"
                          className={`${styles.actionBtn} ${styles.actionBtnDelete}`}
                          aria-label={`Eliminar ${product.name}`}
                        >
                          <LuTrash2 size={13} strokeWidth={2} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table footer */}
        <div className={tableStyles.footer}>
          <span>
            Mostrando {sortedProducts.length} de {PRODUCTS.length} productos
          </span>
          <span>
            Valor total inventario:{' '}
            <span className={styles.footerMono}>{formatCOP(totalInventoryValue)}</span>
          </span>
        </div>
      </Card>

      {/* Product creation modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Nuevo Producto"
        footer={modalFooter}
      >
        <div className={styles.modalForm}>
          <div className={styles.formGrid}>
            {/* Nombre — full width */}
            <div className={styles.formFullWidth}>
              <Input
                id="prod-nombre"
                label="Nombre"
                value={form.nombre}
                onChange={handleFormChange('nombre')}
                placeholder="Ej: Acetaminofen 500mg"
              />
            </div>

            {/* Presentacion — full width */}
            <div className={styles.formFullWidth}>
              <Input
                id="prod-presentacion"
                label="Presentacion"
                value={form.presentacion}
                onChange={handleFormChange('presentacion')}
                placeholder="Ej: 500mg x 24 tabletas"
              />
            </div>

            {/* Precio costo */}
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label
                  htmlFor="prod-precio-costo"
                  style={{
                    display: 'block',
                    fontSize: 'var(--sgi-text-sm)',
                    fontWeight: 'var(--sgi-font-weight-medium)',
                    color: 'var(--sgi-color-text)',
                    lineHeight: '1.2',
                  }}
                >
                  Precio costo
                </label>
                <div className={styles.priceInputWrapper}>
                  <span className={styles.pricePrefix}>$</span>
                  <input
                    id="prod-precio-costo"
                    type="number"
                    value={form.precioCosto}
                    onChange={(e) => handleFormChange('precioCosto')(e.target.value)}
                    placeholder="0"
                    style={{
                      height: '44px',
                      width: '100%',
                      background: 'var(--sgi-input-bg)',
                      border: '1.5px solid var(--sgi-input-border)',
                      borderRadius: 'var(--sgi-input-radius)',
                      paddingLeft: '26px',
                      paddingRight: '14px',
                      fontFamily: 'var(--sgi-font-primary)',
                      fontSize: 'var(--sgi-text-sm)',
                      color: 'var(--sgi-input-text)',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Precio venta */}
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label
                  htmlFor="prod-precio-venta"
                  style={{
                    display: 'block',
                    fontSize: 'var(--sgi-text-sm)',
                    fontWeight: 'var(--sgi-font-weight-medium)',
                    color: 'var(--sgi-color-text)',
                    lineHeight: '1.2',
                  }}
                >
                  Precio venta
                </label>
                <div className={styles.priceInputWrapper}>
                  <span className={styles.pricePrefix}>$</span>
                  <input
                    id="prod-precio-venta"
                    type="number"
                    value={form.precioVenta}
                    onChange={(e) => handleFormChange('precioVenta')(e.target.value)}
                    placeholder="0"
                    style={{
                      height: '44px',
                      width: '100%',
                      background: 'var(--sgi-input-bg)',
                      border: '1.5px solid var(--sgi-input-border)',
                      borderRadius: 'var(--sgi-input-radius)',
                      paddingLeft: '26px',
                      paddingRight: '14px',
                      fontFamily: 'var(--sgi-font-primary)',
                      fontSize: 'var(--sgi-text-sm)',
                      color: 'var(--sgi-input-text)',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Margen auto-calculated — full width */}
            <div className={styles.formFullWidth}>
              <div className={styles.marginDisplay}>
                <span className={styles.marginLabel}>Margen de ganancia</span>
                <span className={styles.marginValue}>{calculatedMargin}</span>
              </div>
            </div>

            {/* Stock actual */}
            <Input
              id="prod-stock"
              label="Stock actual"
              type="number"
              value={form.stockActual}
              onChange={handleFormChange('stockActual')}
              placeholder="0"
            />

            {/* Stock minimo */}
            <Input
              id="prod-stock-min"
              label="Stock minimo"
              type="number"
              value={form.stockMinimo}
              onChange={handleFormChange('stockMinimo')}
              placeholder="10"
            />

            {/* Fecha vencimiento */}
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label
                  htmlFor="prod-vencimiento"
                  style={{
                    display: 'block',
                    fontSize: 'var(--sgi-text-sm)',
                    fontWeight: 'var(--sgi-font-weight-medium)',
                    color: 'var(--sgi-color-text)',
                    lineHeight: '1.2',
                  }}
                >
                  Fecha vencimiento
                </label>
                <div className={styles.dateInputWrapper}>
                  <input
                    id="prod-vencimiento"
                    type="date"
                    value={form.vencimiento}
                    onChange={(e) => handleFormChange('vencimiento')(e.target.value)}
                    style={{
                      height: '44px',
                      width: '100%',
                      background: 'var(--sgi-input-bg)',
                      border: '1.5px solid var(--sgi-input-border)',
                      borderRadius: 'var(--sgi-input-radius)',
                      paddingLeft: '14px',
                      paddingRight: '36px',
                      fontFamily: 'var(--sgi-font-primary)',
                      fontSize: 'var(--sgi-text-sm)',
                      color: 'var(--sgi-input-text)',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                  <LuCalendar size={16} className={styles.dateIcon} aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Laboratorio */}
            <Select
              id="prod-lab"
              label="Laboratorio"
              value={form.laboratorio}
              onChange={handleFormChange('laboratorio')}
              options={UNIQUE_LABS.map((lab) => ({ value: lab, label: lab }))}
              placeholder="Seleccionar..."
            />

            {/* Codigo de barras — full width, optional */}
            <div className={styles.formFullWidth}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label
                  htmlFor="prod-barcode"
                  style={{
                    display: 'block',
                    fontSize: 'var(--sgi-text-sm)',
                    fontWeight: 'var(--sgi-font-weight-medium)',
                    color: 'var(--sgi-color-text)',
                    lineHeight: '1.2',
                  }}
                >
                  Codigo de barras <span style={{ color: 'var(--sgi-color-muted)', fontWeight: 400 }}>(opcional)</span>
                </label>
                <div className={styles.barcodeInputWrapper}>
                  <LuScanLine size={16} className={styles.barcodeIcon} aria-hidden="true" />
                  <input
                    id="prod-barcode"
                    type="text"
                    value={form.codigoBarras}
                    onChange={(e) => handleFormChange('codigoBarras')(e.target.value)}
                    placeholder="Escanear o ingresar codigo"
                    style={{
                      height: '44px',
                      width: '100%',
                      background: 'var(--sgi-input-bg)',
                      border: '1.5px solid var(--sgi-input-border)',
                      borderRadius: 'var(--sgi-input-radius)',
                      paddingLeft: '36px',
                      paddingRight: '14px',
                      fontFamily: 'var(--sgi-font-primary)',
                      fontSize: 'var(--sgi-text-sm)',
                      color: 'var(--sgi-input-text)',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Fab path="/billing" label="Nueva Factura" />
    </div>
  );
}
