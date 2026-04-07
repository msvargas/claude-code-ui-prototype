import { useState, useEffect } from 'react';
import { ThemeToggle } from '~/components/sgi/theme-toggle/ThemeToggle';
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

export function SgiTopbar({ title, subtitle }: SgiTopbarProps) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    setFormattedDate(formatDateEs(new Date()));
  }, []);

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      <div className={styles.right}>
        <ThemeToggle />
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
      </div>
    </header>
  );
}
