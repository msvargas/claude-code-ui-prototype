import type { ReactNode } from 'react';
import styles from './button.module.scss';

interface ButtonProps {
  readonly variant?: 'primary' | 'secondary' | 'danger' | 'icon';
  readonly children: ReactNode;
  readonly onClick?: () => void;
  readonly type?: 'button' | 'submit';
  readonly disabled?: boolean;
  readonly className?: string;
  readonly ariaLabel?: string;
}

const variantClass: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: styles.buttonPrimary,
  secondary: styles.buttonSecondary,
  danger: styles.buttonDanger,
  icon: styles.buttonIcon,
};

export function Button({
  variant = 'primary',
  children,
  onClick,
  type = 'button',
  disabled = false,
  className,
  ariaLabel,
}: ButtonProps) {
  const classNames = [
    styles.button,
    variantClass[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classNames}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
}
