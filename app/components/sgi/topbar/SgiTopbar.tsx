import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  LuLogOut,
  LuPanelLeftClose,
  LuPanelLeftOpen,
  LuChevronLeft,
  LuChevronRight,
} from 'react-icons/lu';
import { useSgiTheme } from '~/hooks/useSgiTheme';
import type { SgiTheme } from '~/hooks/useSgiTheme';
import { useSgiAuth } from '~/context/sgi-auth-context';
import { formatRelativeTime } from '~/lib/sgi/format';
import styles from './sgi-topbar.module.scss';

interface SgiTopbarProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly backLabel?: string;
  readonly sidebarCollapsed?: boolean;
  readonly onToggleSidebar?: () => void;
}

const ROLE_LABELS: Record<'admin' | 'member', string> = {
  admin: 'Administrador',
  member: 'Auxiliar',
};

export function SgiTopbar({
  title,
  subtitle,
  backLabel,
  sidebarCollapsed,
  onToggleSidebar,
}: SgiTopbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [historyIndex, setHistoryIndex] = useState(() => window.history.state?.idx ?? 0);
  const [lastSyncedAt] = useState(() => new Date());
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { role, userName, userInitials, logout } = useSgiAuth();
  const { theme, setExplicit: setTheme } = useSgiTheme();

  // Track history position to enable/disable ← → buttons
  useEffect(() => {
    setHistoryIndex(window.history.state?.idx ?? 0);
  }, [location]);

  // Close dropdown on outside click
  useEffect(() => {
    if (!userMenuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [userMenuOpen]);

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < window.history.length - 1;

  const toggleMenu = () => setUserMenuOpen((prev) => !prev);
  const handleLogout = () => {
    setUserMenuOpen(false);
    logout();
  };

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        {/* Sidebar toggle */}
        {onToggleSidebar && (
          <button
            type="button"
            className={styles.sidebarToggle}
            onClick={onToggleSidebar}
            aria-label={sidebarCollapsed ? 'Expandir barra lateral' : 'Colapsar barra lateral'}
            aria-pressed={!sidebarCollapsed}
          >
            {sidebarCollapsed ? (
              <LuPanelLeftOpen size={16} strokeWidth={2} aria-hidden="true" />
            ) : (
              <LuPanelLeftClose size={16} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        )}

        {/* History navigation — Task 3 */}
        <div className={styles.histGroup}>
          <button
            type="button"
            className={styles.histBtn}
            onClick={() => navigate(-1)}
            disabled={!canGoBack}
            aria-label="Ir atrás"
          >
            <LuChevronLeft size={14} strokeWidth={2.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.histBtn}
            onClick={() => navigate(1)}
            disabled={!canGoForward}
            aria-label="Ir adelante"
          >
            <LuChevronRight size={14} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>

        {/* Contextual back label pill — Task 7 (renders only on detail routes) */}
        {backLabel && (
          <>
            <button
              type="button"
              className={styles.backPill}
              onClick={() => navigate(-1)}
              aria-label={`Volver a ${backLabel}`}
            >
              <LuChevronLeft size={11} strokeWidth={2.5} aria-hidden="true" />
              {backLabel}
            </button>
            <div className={styles.topbarSep} aria-hidden="true" />
          </>
        )}

        <div className={styles.topbarSep} aria-hidden="true" />

        {/* Title — Task 4: prefix when sidebar is collapsed */}
        <div className={styles.titleBlock}>
          {sidebarCollapsed && (
            <>
              <span className={styles.titleAppName}>LaCajaAI</span>
              <span className={styles.titleSep} aria-hidden="true">|</span>
            </>
          )}
          <h1 className={styles.title}>{title}</h1>
        </div>

        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>

      <div className={styles.right}>
        {/* Sync badge — Task 6: tooltip with last sync time */}
        <span
          className={styles.syncBadge}
          role="status"
          aria-label="Estado de sincronizacion: sincronizado"
          title={`Última sincronización: ${formatRelativeTime(lastSyncedAt)}`}
        >
          <svg
            className={styles.syncDot}
            viewBox="0 0 8 8"
            width="8"
            height="8"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="4" cy="4" r="3" fill="currentColor" />
          </svg>
          Sincronizado
        </span>

        {/* User avatar + dropdown — Task 5: theme pill added, date removed */}
        <div className={styles.userMenuWrap} ref={menuRef}>
          <button
            type="button"
            className={styles.userAvatar}
            onClick={toggleMenu}
            aria-label={`Menu de usuario: ${userName}`}
            aria-expanded={userMenuOpen}
            aria-haspopup="menu"
          >
            {userInitials || 'U'}
          </button>

          {userMenuOpen && (
            <div className={styles.userDropdown} role="menu">
              <div className={styles.userDropdownHeader}>
                <span className={styles.userDropdownName}>{userName}</span>
                <span className={styles.userDropdownRole}>{ROLE_LABELS[role]}</span>
              </div>
              <div className={styles.userDropdownDivider} aria-hidden="true" />

              {/* Theme row */}
              <div className={styles.userDropdownThemeRow}>
                <span className={styles.userDropdownThemeLabel}>Tema</span>
                <div className={styles.themePill} role="group" aria-label="Seleccionar tema">
                  <button
                    type="button"
                    className={`${styles.themePillOpt} ${theme === 'light' ? styles.themePillOptActive : ''}`}
                    onClick={() => setTheme('light' as SgiTheme)}
                    aria-pressed={theme === 'light'}
                  >
                    Claro
                  </button>
                  <button
                    type="button"
                    className={`${styles.themePillOpt} ${theme === 'dark' ? styles.themePillOptActive : ''}`}
                    onClick={() => setTheme('dark' as SgiTheme)}
                    aria-pressed={theme === 'dark'}
                  >
                    Oscuro
                  </button>
                </div>
              </div>

              <div className={styles.userDropdownDivider} aria-hidden="true" />
              <button
                type="button"
                className={styles.userDropdownLogout}
                onClick={handleLogout}
                role="menuitem"
              >
                <LuLogOut size={13} strokeWidth={2} aria-hidden="true" />
                <span>Cerrar sesion</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
