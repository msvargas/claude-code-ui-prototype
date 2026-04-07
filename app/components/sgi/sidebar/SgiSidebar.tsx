import { NavLink } from 'react-router';
import {
  LuLayoutGrid,
  LuPackage,
  LuFileText,
  LuUser,
  LuClipboardCheck,
  LuDollarSign,
  LuActivity,
  LuChartPie,
  LuLogOut,
} from 'react-icons/lu';
import { useSgiAuth } from '~/context/sgi-auth-context';
import { getLowStockProducts, PRODUCTS } from '~/data/products';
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

const lowStockCount = getLowStockProducts(PRODUCTS).length;

const ROLE_LABELS: Record<'admin' | 'member', string> = {
  admin: 'Administrador',
  member: 'Auxiliar',
};

export function SgiSidebar() {
  const { role, userName, userInitials, logout } = useSgiAuth();

  return (
    <nav className={styles.sidebar} aria-label="Navegacion principal">
      {/* Logo area */}
      <div className={styles.logoArea}>
        <div className={styles.logoRow}>
          <div className={styles.logoMark} aria-hidden="true">
            C
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoName}>Farma Anita</span>
            <span className={styles.logoTag}>LaCaja AI</span>
          </div>
        </div>
      </div>

      {/* User badge */}
      <div className={styles.userBadge}>
        <div className={styles.userAvatar} aria-hidden="true">
          {userInitials || 'DA'}
        </div>
        <div className={styles.userInfo}>
          <span className={styles.userName}>{userName || 'Dona Anita'}</span>
          <span className={styles.userRole}>{ROLE_LABELS[role]}</span>
        </div>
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

      {/* Logout */}
      <div className={styles.logoutArea}>
        <button
          type="button"
          className={styles.logoutButton}
          onClick={logout}
          aria-label="Cerrar sesion"
        >
          <LuLogOut size={12} strokeWidth={2} aria-hidden="true" />
          <span>Cerrar sesion</span>
        </button>
      </div>
    </nav>
  );
}
