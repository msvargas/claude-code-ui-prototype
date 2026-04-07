import { useState, useEffect, useCallback } from 'react';
import { LuSun, LuMoon } from 'react-icons/lu';
import styles from './theme-toggle.module.scss';

type SgiTheme = 'light' | 'dark';

const STORAGE_KEY = 'sgi-theme';

function getStoredTheme(): SgiTheme {
  if (typeof window === 'undefined') return 'light';
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme: SgiTheme, root: HTMLElement): void {
  root.setAttribute('data-sgi-theme', theme);
  localStorage.setItem(STORAGE_KEY, theme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<SgiTheme>('light');

  useEffect(() => {
    const stored = getStoredTheme();
    setTheme(stored);
    const root = document.querySelector('[data-sgi]') as HTMLElement | null;
    if (root) {
      applyTheme(stored, root);
    }
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: SgiTheme = prev === 'light' ? 'dark' : 'light';
      const root = document.querySelector('[data-sgi]') as HTMLElement | null;
      if (root) {
        applyTheme(next, root);
      }
      return next;
    });
  }, []);

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={styles.toggleButton}
      onClick={toggle}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      aria-pressed={isDark}
    >
      {isDark ? (
        <LuSun size={14} strokeWidth={2} aria-hidden="true" />
      ) : (
        <LuMoon size={14} strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}
