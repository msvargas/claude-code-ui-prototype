import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { LuArrowRight } from 'react-icons/lu';
import { Button } from '../button/Button';
import styles from './empty-state.module.scss';

interface EmptyStateProps {
  readonly icon: ReactNode;
  readonly title: string;
  readonly description: string;
  readonly ctaLabel?: string;
  readonly ctaPath?: string;
}

export function EmptyState({ icon, title, description, ctaLabel, ctaPath }: EmptyStateProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.emptyState}>
        <div className={styles.iconWrapper} aria-hidden="true">
          {icon}
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {ctaLabel && ctaPath && (
          <Link to={ctaPath} className={styles.ctaLink}>
            <Button variant="secondary" ariaLabel={ctaLabel}>
              <span>{ctaLabel}</span>
              <LuArrowRight aria-hidden="true" />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
