import { useEffect, useState } from 'react';
import { LuCheck, LuCircleAlert, LuInfo, LuX } from 'react-icons/lu';
import styles from './toast.module.scss';

export interface ToastData {
  readonly type: 'success' | 'error' | 'info';
  readonly title: string;
  readonly subtitle?: string;
}

interface ToastProps extends ToastData {
  readonly onDismiss: () => void;
}

const typeConfig = {
  success: {
    icon: LuCheck,
    className: styles.toastSuccess,
  },
  error: {
    icon: LuCircleAlert,
    className: styles.toastError,
  },
  info: {
    icon: LuInfo,
    className: styles.toastInfo,
  },
} as const;

export function Toast({ type, title, subtitle, onDismiss }: ToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = requestAnimationFrame(() => setVisible(true));
    const dismissTimer = setTimeout(onDismiss, 3000);

    return () => {
      cancelAnimationFrame(showTimer);
      clearTimeout(dismissTimer);
    };
  }, [onDismiss]);

  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={`${styles.toast} ${config.className} ${visible ? styles.toastVisible : ''}`}
      role="alert"
      aria-live="assertive"
    >
      <div className={styles.toastIcon} aria-hidden="true">
        <Icon size={14} strokeWidth={2.5} />
      </div>
      <div className={styles.toastContent}>
        <span className={styles.toastTitle}>{title}</span>
        {subtitle && <span className={styles.toastSubtitle}>{subtitle}</span>}
      </div>
      <button
        type="button"
        className={styles.toastDismiss}
        onClick={onDismiss}
        aria-label="Cerrar notificacion"
      >
        <LuX size={13} strokeWidth={2} />
      </button>
    </div>
  );
}

export function useToast() {
  const [toast, setToast] = useState<ToastData | null>(null);

  const show = (data: ToastData) => setToast(data);
  const dismiss = () => setToast(null);

  return { toast, show, dismiss };
}
