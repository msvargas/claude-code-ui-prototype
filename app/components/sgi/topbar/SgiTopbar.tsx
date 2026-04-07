import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { LuPlus, LuLogOut } from 'react-icons/lu';
import { ThemeToggle } from '~/components/sgi/theme-toggle/ThemeToggle';
import { useSgiAuth } from '~/context/sgi-auth-context';
import styles from './sgi-topbar.module.scss';

interface SgiTopbarProps {
  readonly title: string;
  readonly subtitle?: string;
}

function formatDateEs(date: Date): string {
  return date.toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

const ROLE_LABELS: Record<'admin' | 'member', string> = {
  admin: 'Administrador',
  member: 'Auxiliar',
};

export function SgiTopbar({ title, subtitle }: SgiTopbarProps) {
  const [formattedDate, setFormattedDate] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { role, userName, userInitials, logout } = useSgiAuth();

  useEffect(() => {
    setFormattedDate(formatDateEs(new Date()));
  }, []);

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

  const toggleMenu = () => setUserMenuOpen((prev) => !prev);

  const handleLogout = () => {
    setUserMenuOpen(false);
    logout();
  };

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

        {/* Nueva Factura CTA — left side, like v0's "New Chat" */}
        <Link to="/billing" className={styles.newInvoiceButton} aria-label="Nueva Factura">
          <LuPlus size={14} strokeWidth={2.5} aria-hidden="true" />
          <span>Nueva Factura</span>
        </Link>
      </div>
      <div className={styles.right}>
        {/* Theme toggle */}
        <ThemeToggle />

        {/* Sync badge + date (compact) */}
        <span className={styles.syncBadge} role="status" aria-label="Estado de sincronizacion: sincronizado">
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
        {formattedDate && (
          <time className={styles.dateText} dateTime={new Date().toISOString().split('T')[0]}>
            {formattedDate}
          </time>
        )}

        {/* User avatar + dropdown */}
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
