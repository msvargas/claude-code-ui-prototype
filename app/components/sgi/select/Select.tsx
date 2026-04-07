import { LuChevronDown } from 'react-icons/lu';
import styles from './select.module.scss';

interface SelectOption {
  readonly value: string;
  readonly label: string;
}

interface SelectProps {
  readonly label?: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly options: readonly SelectOption[];
  readonly placeholder?: string;
  readonly className?: string;
  readonly id?: string;
}

export function Select({
  label,
  value,
  onChange,
  options,
  placeholder,
  className,
  id,
}: SelectProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={`${styles.selectWrapper} ${className ?? ''}`}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.selectContainer}>
        <select
          id={id}
          value={value}
          onChange={handleChange}
          className={styles.select}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <LuChevronDown className={styles.chevron} aria-hidden="true" />
      </div>
    </div>
  );
}
