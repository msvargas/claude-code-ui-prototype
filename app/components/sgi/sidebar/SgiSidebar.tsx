import { NavLink, Link } from 'react-router';
import {
  LuLayoutGrid,
  LuPackage,
  LuFileText,
  LuUser,
  LuClipboardCheck,
  LuDollarSign,
  LuActivity,
  LuChartPie,
  LuPlus,
} from 'react-icons/lu';
import { useSgiAuth } from '~/context/sgi-auth-context';
import { getLowStockProducts, PRODUCTS } from '~/data/products';
import { SgiLogoMark } from '~/components/sgi/logo/SgiLogoMark';
import styles from './sgi-sidebar.module.scss';

interface NavItem {
  readonly label: string;
  readonly icon: React.ReactNode;
  readonly path: string;
}

interface NavSection {
  readonly sectionLabel: string;
  readonly items: readonly NavItem[];
  readonly adminOnly?: boolean;
}

const NAV_SECTIONS: readonly NavSection[] = [
  {
    sectionLabel: 'Principal',
    items: [
      { label: 'Dashboard', icon: <LuLayoutGrid size={14} strokeWidth={2} />, path: '/dashboard' },
      { label: 'Inventario', icon: <LuPackage size={14} strokeWidth={2} />, path: '/inventory' },
      { label: 'Facturacion', icon: <LuFileText size={14} strokeWidth={2} />, path: '/billing' },
    ],
  },
  {
    sectionLabel: 'Gestion',
    items: [
      { label: 'Clientes', icon: <LuUser size={14} strokeWidth={2} />, path: '/clients' },
      { label: 'Cotizaciones', icon: <LuClipboardCheck size={14} strokeWidth={2} />, path: '/quotes' },
      { label: 'Gastos y Caja', icon: <LuDollarSign size={14} strokeWidth={2} />, path: '/expenses' },
    ],
  },
  {
    sectionLabel: 'Administracion',
    adminOnly: true,
    items: [
      { label: 'Movimientos', icon: <LuActivity size={14} strokeWidth={2} />, path: '/movements' },
      { label: 'Reportes', icon: <LuChartPie size={14} strokeWidth={2} />, path: '/reports' },
    ],
  },
];

interface SgiSidebarProps {
  isCollapsed?: boolean;
}

const lowStockCount = getLowStockProducts(PRODUCTS).length;

export function SgiSidebar({ isCollapsed = false }: SgiSidebarProps) {
  const { role } = useSgiAuth();

  const sidebarClass = [styles.sidebar, isCollapsed ? styles.sidebarCollapsed : '']
    .filter(Boolean)
    .join(' ');

  return (
    <nav className={sidebarClass} aria-label="Navegacion principal">
      {/* Logo area */}
      <div className={styles.logoArea}>
        <div className={styles.logoRow}>
          <SgiLogoMark size={32} />
          <span className={styles.logoName}>LaCaja AI</span>
        </div>
      </div>

      {/* Nueva Factura CTA */}
      <div className={styles.newInvoiceWrap}>
        <Link to="/billing" className={styles.newInvoiceButton}>
          <LuPlus size={14} strokeWidth={2.5} aria-hidden="true" />
          <span className={styles.newInvoiceLabel}>Nueva Factura</span>
        </Link>
      </div>

      {/* Navigation sections */}
      <div className={styles.navSections}>
        {NAV_SECTIONS.map((section) => {
          if (section.adminOnly && role !== 'admin') return null;

          return (
            <div key={section.sectionLabel} className={styles.navSection}>
              <span className={styles.sectionLabel}>{section.sectionLabel}</span>
              <ul className={styles.navList} role="list">
                {section.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                      }
                    >
                      <span className={styles.navIcon} aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className={styles.navLabel}>{item.label}</span>
                      {item.path === '/inventory' && lowStockCount > 0 && (
                        <span className={styles.navBadge} aria-label={`${lowStockCount} productos con stock bajo`}>
                          {lowStockCount}
                        </span>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Footer: tenant label only */}
      <div className={styles.logoutArea}>
        <span className={styles.tenantName}>Farma Anita</span>
      </div>
    </nav>
  );
}
