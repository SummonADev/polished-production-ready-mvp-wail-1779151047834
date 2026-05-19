import clsx from 'clsx';
import styles from './Input.module.css';

type InputProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
};

export default function Input({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  error,
  hint,
  className,
}: InputProps) {
  return (
    <div className={clsx(styles.group, className)}>
      <label htmlFor={name} className={styles.label}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={clsx(styles.input, error && styles.inputError)}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : hint ? `${name}-hint` : undefined}
      />
      {hint && !error && <p id={`${name}-hint`} className={styles.hint}>{hint}</p>}
      {error && <p id={`${name}-error`} role="alert" className={styles.error}>{error}</p>}
    </div>
  );
}
