import { Link } from 'react-router';
import { LuPlus } from 'react-icons/lu';
import type { ReactNode } from 'react';
import styles from './fab.module.scss';

interface FabProps {
  readonly path: string;
  readonly label: string;
  readonly icon?: ReactNode;
}

export function Fab({ path, label, icon }: FabProps) {
  return (
    <div className={styles.fabAnchor}>
      <Link to={path} className={styles.fab} aria-label={label}>
        <span className={styles.tooltip}>{label}</span>
        {icon ?? <LuPlus size={20} strokeWidth={2.5} />}
      </Link>
    </div>
  );
}
