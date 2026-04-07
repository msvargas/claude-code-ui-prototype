import type { ChangeEvent } from 'react';
import { LuMinus, LuPlus, LuCircleAlert } from 'react-icons/lu';
import styles from './quantity-control.module.scss';

interface QuantityControlProps {
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly min?: number;
  readonly max: number;
  readonly error?: string;
}

export function QuantityControl({ value, onChange, min = 1, max, error }: QuantityControlProps) {
  const atMin = value <= min;
  const atMax = value >= max;

  const decrement = () => {
    if (!atMin) onChange(value - 1);
  };

  const increment = () => {
    if (!atMax) onChange(value + 1);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const parsed = parseInt(e.target.value, 10);
    if (isNaN(parsed)) return;
    const clamped = Math.max(min, Math.min(max, parsed));
    onChange(clamped);
  };

  return (
    <div className={styles.quantityControl}>
      <div className={styles.controls}>
        <button
          type="button"
          className={`${styles.btn} ${atMin ? styles.btnDisabled : ''}`}
          onClick={decrement}
          disabled={atMin}
          aria-label="Disminuir cantidad"
        >
          <LuMinus size={10} strokeWidth={2.5} />
        </button>

        <input
          type="number"
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          value={value}
          onChange={handleInputChange}
          min={min}
          max={max}
          aria-label="Cantidad"
        />

        <button
          type="button"
          className={`${styles.btn} ${atMax ? styles.btnDisabled : ''}`}
          onClick={increment}
          disabled={atMax}
          aria-label="Aumentar cantidad"
        >
          <LuPlus size={10} strokeWidth={2.5} />
        </button>
      </div>

      {error && (
        <div className={styles.error} role="alert">
          <LuCircleAlert size={12} strokeWidth={2} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
