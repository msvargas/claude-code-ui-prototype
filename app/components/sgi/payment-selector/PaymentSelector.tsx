import styles from './payment-selector.module.scss';

export type PaymentMethod = 'efectivo' | 'transferencia' | 'datafono';

interface PaymentSelectorProps {
  readonly value: PaymentMethod;
  readonly onChange: (method: PaymentMethod) => void;
}

const METHODS: readonly { readonly id: PaymentMethod; readonly label: string }[] = [
  { id: 'efectivo', label: 'Efectivo' },
  { id: 'transferencia', label: 'Transferencia' },
  { id: 'datafono', label: 'Datáfono' },
];

export function PaymentSelector({ value, onChange }: PaymentSelectorProps) {
  return (
    <div className={styles.paymentSelector} role="group" aria-label="Metodo de pago">
      {METHODS.map((method) => (
        <button
          key={method.id}
          type="button"
          className={`${styles.option} ${value === method.id ? styles.optionActive : ''}`}
          onClick={() => onChange(method.id)}
          aria-pressed={value === method.id}
        >
          {method.label}
        </button>
      ))}
    </div>
  );
}
