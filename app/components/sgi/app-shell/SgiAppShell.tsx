import { useState, useCallback } from 'react';
import { Outlet, useMatches, useLocation, Link } from 'react-router';
import { LuPlus } from 'react-icons/lu';
import { SgiSidebar } from '~/components/sgi/sidebar/SgiSidebar';
import { SgiTopbar } from '~/components/sgi/topbar/SgiTopbar';
import styles from './sgi-app-shell.module.scss';

interface RouteHandle {
  title?: string;
  subtitle?: string;
  backLabel?: string;
}

const SIDEBAR_KEY = 'sgi-sidebar-collapsed';

function readStoredCollapsed(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_KEY) === 'true';
  } catch {
    return false;
  }
}

export function SgiAppShell() {
  const matches = useMatches();
  const lastMatch = matches[matches.length - 1];
  const handle = (lastMatch?.handle as RouteHandle) ?? {};
  const title = handle.title ?? 'Dashboard';
  const subtitle = handle.subtitle;
  const backLabel = handle.backLabel;

  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState<boolean>(readStoredCollapsed);

  const showFab = isCollapsed && location.pathname !== '/billing';

  const toggleSidebar = useCallback(() => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return (
    <div data-sgi className={styles.shell}>
      <div className={`${styles.sidebarContainer} ${isCollapsed ? styles.sidebarContainerCollapsed : ''}`}>
        <SgiSidebar isCollapsed={isCollapsed} />
      </div>
      {showFab && (
        <Link to="/billing" className={styles.fab} aria-label="Nueva Factura">
          <span className={styles.fabLabel}>Nueva Factura</span>
          <LuPlus size={20} strokeWidth={2.5} aria-hidden="true" />
        </Link>
      )}
      <div className={styles.main}>
        <SgiTopbar
          title={title}
          subtitle={subtitle}
          backLabel={backLabel}
          sidebarCollapsed={isCollapsed}
          onToggleSidebar={toggleSidebar}
        />
        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
