import clsx from 'clsx';
import styles from './Card.module.css';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  highlight?: boolean;
  onClick?: () => void;
};

export default function Card({ children, className, highlight, onClick }: CardProps) {
  return (
    <div
      className={clsx(styles.card, highlight && styles.highlight, onClick && styles.clickable, className)}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter') onClick(); } : undefined}
    >
      {children}
    </div>
  );
}
