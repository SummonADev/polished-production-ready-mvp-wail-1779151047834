import clsx from 'clsx';
import styles from './Textarea.module.css';

type TextareaProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  rows?: number;
  className?: string;
};

export default function Textarea({
  label,
  name,
  value,
  onChange,
  placeholder,
  required,
  error,
  rows = 4,
  className,
}: TextareaProps) {
  return (
    <div className={clsx(styles.group, className)}>
      <label htmlFor={name} className={styles.label}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={clsx(styles.textarea, error && styles.textareaError)}
        aria-invalid={!!error}
      />
      {error && <p role="alert" className={styles.error}>{error}</p>}
    </div>
  );
}
