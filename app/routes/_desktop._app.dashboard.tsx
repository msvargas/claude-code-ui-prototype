import { Link } from 'react-router';
import {
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { LuChevronRight } from 'react-icons/lu';
import { KpiCard } from '~/components/sgi/kpi-card/KpiCard';
import { Card, CardHeader } from '~/components/sgi/card/Card';
import { Badge } from '~/components/sgi/badge/Badge';
import { PRODUCTS, getLowStockProducts, formatCOP } from '~/data/products';
import { INVOICES, WEEKLY_SALES, PAYMENT_BREAKDOWN } from '~/data/invoices';
import styles from './_desktop._app.dashboard.module.scss';

export const handle = { title: 'Dashboard' };

const lowStockProducts = getLowStockProducts(PRODUCTS).slice(0, 4);
const recentInvoices = INVOICES.slice(0, 4);

const paymentVariantMap: Record<string, 'success' | 'info' | 'warning'> = {
  efectivo: 'success',
  transferencia: 'info',
  datafono: 'warning',
};

const paymentLabelMap: Record<string, string> = {
  efectivo: 'Efectivo',
  transferencia: 'Transferencia',
  datafono: 'Datáfono',
};

export default function DashboardPage() {
  return (
    <div className={styles.dashboard}>
      {/* Row 1: KPIs */}
      <div className={styles.kpiGrid}>
        <KpiCard
          accent="success"
          label="Ganancia Neta del Dia"
          value={formatCOP(580_000)}
          hero
          valueColor="var(--sgi-color-success)"
        >
          <div className={styles.heroSubMetrics}>
            <span>
              Ventas: <strong>{formatCOP(1_450_000)}</strong>
            </span>
            <span>
              Gastos: <strong>{formatCOP(870_000)}</strong>
            </span>
          </div>
        </KpiCard>

        <KpiCard
          accent="primary"
          label="Medicamentos"
          value="248"
          subtitle="En catalogo"
        />

        <KpiCard
          accent="danger"
          label="Stock Bajo"
          value={String(getLowStockProducts(PRODUCTS).length)}
          subtitle="Requieren atencion"
          valueColor="var(--sgi-color-danger)"
        />

        <KpiCard
          accent="primary"
          label="Facturas Hoy"
          value="8"
          subtitle={<span className={styles.facturaHoySubtitle}>+23% vs ayer</span>}
        />
      </div>

      {/* Row 2: Charts */}
      <div className={styles.chartRow}>
        {/* Area chart — weekly sales */}
        <Card>
          <CardHeader
            title="Ventas de la Semana"
            action={<Badge variant="info">7 dias</Badge>}
          />
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart
                data={WEEKLY_SALES as unknown as Record<string, unknown>[]}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4845A8" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#4845A8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="4"
                  stroke="#DDDDF0"
                  strokeOpacity={0.5}
                  vertical={false}
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#6B6B90' }}
                />
                <Tooltip
                  formatter={(value: unknown) => [formatCOP(typeof value === 'number' ? value : 0), 'Ventas']}
                  contentStyle={{
                    background: '#FFFFFF',
                    border: '1px solid #DDDDF0',
                    borderRadius: 8,
                    fontSize: 13,
                    color: '#1C1A3E',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    padding: '8px 12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#4845A8"
                  strokeWidth={2.5}
                  fill="url(#salesGradient)"
                  dot={{ r: 3, fill: '#FFFFFF', stroke: '#4845A8', strokeWidth: 2 }}
                  activeDot={{ r: 4, fill: '#4845A8', stroke: '#FFFFFF', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Donut chart — payment methods */}
        <Card>
          <CardHeader title="Metodos de Pago" />
          <div className={styles.donutContainer}>
            <div className={styles.donutChartWrap}>
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie
                    data={PAYMENT_BREAKDOWN as unknown as Record<string, unknown>[]}
                    cx="50%"
                    cy="50%"
                    innerRadius={42}
                    outerRadius={58}
                    paddingAngle={2}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {PAYMENT_BREAKDOWN.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: unknown) => [`${value}%`, '']}
                    contentStyle={{
                      background: '#FFFFFF',
                      border: '1px solid #DDDDF0',
                      borderRadius: 8,
                      fontSize: 13,
                      color: '#1C1A3E',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      padding: '8px 12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className={styles.donutCenter}>
                <span className={styles.donutTotal}>{formatCOP(1_450_000)}</span>
                <span className={styles.donutLabel}>Total hoy</span>
              </div>
            </div>
            <div className={styles.donutLegend}>
              {PAYMENT_BREAKDOWN.map((entry) => (
                <div key={entry.name} className={styles.legendItem}>
                  <span
                    className={styles.legendDot}
                    style={{ background: entry.color }}
                  />
                  <span className={styles.legendName}>{entry.name}</span>
                  <span className={styles.legendValue}>{entry.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Row 3: Tables */}
      <div className={styles.tableRow}>
        {/* Recent sales */}
        <Card>
          <CardHeader
            title="Ventas Recientes"
            action={
              <Link to="/billing" className={styles.viewAllLink}>
                Ver todas
                <LuChevronRight size={14} />
              </Link>
            }
          />
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Factura</th>
                <th>Cliente</th>
                <th className={styles.alignRight}>Total</th>
                <th>Pago</th>
              </tr>
            </thead>
            <tbody>
              {recentInvoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td>
                    <span className={styles.mono}>{invoice.id}</span>
                  </td>
                  <td>{invoice.clientName}</td>
                  <td className={styles.alignRight}>
                    <span className={styles.monoPrice}>{formatCOP(invoice.total)}</span>
                  </td>
                  <td>
                    <Badge variant={paymentVariantMap[invoice.metodoPago] ?? 'info'}>
                      {paymentLabelMap[invoice.metodoPago] ?? invoice.metodoPago}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Low stock */}
        <Card>
          <CardHeader
            title="Stock Bajo"
            action={
              <Badge variant="danger">
                {getLowStockProducts(PRODUCTS).length} alertas
              </Badge>
            }
          />
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Stock</th>
                <th>Min</th>
              </tr>
            </thead>
            <tbody>
              {lowStockProducts.map((product) => (
                <tr
                  key={product.id}
                  className={product.stock < product.stockMinimo ? styles.lowStockRow : ''}
                >
                  <td>
                    <strong>{product.name}</strong>
                  </td>
                  <td>
                    <Badge variant={product.stock === 0 ? 'danger' : product.stock < product.stockMinimo ? 'danger' : 'warning'}>
                      {product.stock}
                    </Badge>
                  </td>
                  <td>
                    <span className={styles.muted}>{product.stockMinimo}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

    </div>
  );
}
