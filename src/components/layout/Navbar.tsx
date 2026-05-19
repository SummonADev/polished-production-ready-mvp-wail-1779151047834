import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isApp = location.pathname !== '/';

  const navItems = isApp
    ? [
        { label: 'Dashboard', path: '/dashboard' },
        { label: 'Style Wizard', path: '/workflow' },
      ]
    : [];

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <button className={styles.logo} onClick={() => navigate('/')}>
          <span className={styles.logoEmoji}>🐾</span>
          <span className={styles.logoText}>Bark <span className={styles.amp}>&</span> Bow</span>
        </button>

        {navItems.length > 0 && (
          <div className={styles.links}>
            {navItems.map((item) => (
              <button
                key={item.path}
                className={styles.link}
                onClick={() => navigate(item.path)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {!isApp && (
          <div className={styles.actions}>
            <button className={styles.ctaBtn} onClick={() => {
              navigate('/onboarding');
            }}>Get Started</button>
          </div>
        )}

        {isApp && (
          <button className={styles.mobileToggle} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        )}
      </nav>

      {mobileOpen && isApp && (
        <div className={styles.mobileMenu}>
          {navItems.map((item) => (
            <button
              key={item.path}
              className={styles.mobileLink}
              onClick={() => { navigate(item.path); setMobileOpen(false); }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
