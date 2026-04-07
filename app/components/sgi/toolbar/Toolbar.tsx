import type { ReactNode } from 'react';
import styles from './toolbar.module.scss';

interface ToolbarProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function Toolbar({ children, className }: ToolbarProps) {
  return (
    <div className={`${styles.toolbar} ${className ?? ''}`}>
      {children}
    </div>
  );
}
