import clsx from 'clsx';
import styles from './Select.module.css';

type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: SelectOption[];
  required?: boolean;
  error?: string;
  placeholder?: string;
  className?: string;
};

export default function Select({
  label,
  name,
  value,
  onChange,
  options,
  required,
  error,
  placeholder,
  className,
}: SelectProps) {
  return (
    <div className={clsx(styles.group, className)}>
      <label htmlFor={name} className={styles.label}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={clsx(styles.select, error && styles.selectError)}
        aria-invalid={!!error}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p role="alert" className={styles.error}>{error}</p>}
    </div>
  );
}
