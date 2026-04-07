import type { ChangeEvent } from 'react';
import { LuSearch } from 'react-icons/lu';
import styles from './input.module.scss';

interface InputProps {
  readonly placeholder?: string;
  readonly value?: string;
  readonly onChange?: (value: string) => void;
  readonly type?: 'text' | 'email' | 'password' | 'number';
  readonly label?: string;
  readonly id?: string;
  readonly className?: string;
}

interface SearchInputProps {
  readonly placeholder?: string;
  readonly value?: string;
  readonly onChange?: (value: string) => void;
  readonly className?: string;
}

export function Input({
  placeholder,
  value,
  onChange,
  type = 'text',
  label,
  id,
  className,
}: InputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={styles.inputWrapper}>
      {label && (
        <label htmlFor={id} className={styles.inputLabel}>
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className={`${styles.input} ${className ?? ''}`}
      />
    </div>
  );
}

export function SearchInput({ placeholder = 'Buscar...', value, onChange, className }: SearchInputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={`${styles.searchWrapper} ${className ?? ''}`}>
      <LuSearch className={styles.searchIcon} aria-hidden="true" />
      <input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className={styles.searchInput}
      />
    </div>
  );
}
