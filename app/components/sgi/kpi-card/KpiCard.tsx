import type { ReactNode } from 'react';
import styles from './kpi-card.module.scss';

type AccentVariant = 'primary' | 'success' | 'danger' | 'warning';

interface KpiCardProps {
  readonly accent: AccentVariant;
  readonly label: string;
  readonly value: string;
  readonly subtitle?: ReactNode;
  readonly hero?: boolean;
  readonly valueColor?: string;
  readonly children?: ReactNode;
}

const accentClass: Record<AccentVariant, string> = {
  primary: styles.accentPrimary,
  success: styles.accentSuccess,
  danger: styles.accentDanger,
  warning: styles.accentWarning,
};

export function KpiCard({ accent, label, value, subtitle, hero = false, valueColor, children }: KpiCardProps) {
  return (
    <div className={`${styles.card} ${accentClass[accent]} ${hero ? styles.hero : ''}`}>
      <span className={styles.label}>{label}</span>
      <span
        className={styles.value}
        style={valueColor ? { color: valueColor } : undefined}
      >
        {value}
      </span>
      {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      {children && <div className={styles.children}>{children}</div>}
    </div>
  );
}
