import type { ReactNode } from 'react';
import styles from './badge.module.scss';

interface BadgeProps {
  readonly variant: 'success' | 'warning' | 'danger' | 'info';
  readonly children: ReactNode;
}

const variantClass: Record<BadgeProps['variant'], string> = {
  success: styles.badgeSuccess,
  warning: styles.badgeWarning,
  danger: styles.badgeDanger,
  info: styles.badgeInfo,
};

export function Badge({ variant, children }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${variantClass[variant]}`}>
      {children}
    </span>
  );
}
