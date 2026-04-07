import type { ReactNode } from 'react';
import styles from './card.module.scss';

interface CardProps {
  readonly children: ReactNode;
  readonly className?: string;
}

interface CardHeaderProps {
  readonly title: string;
  readonly action?: ReactNode;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={`${styles.card} ${className ?? ''}`}>
      {children}
    </div>
  );
}

export function CardHeader({ title, action }: CardHeaderProps) {
  return (
    <div className={styles.cardHeader}>
      <span className={styles.cardTitle}>{title}</span>
      {action && <div className={styles.cardAction}>{action}</div>}
    </div>
  );
}
