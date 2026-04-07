import { useState, useCallback, useEffect } from 'react';

export type SgiTheme = 'light' | 'dark';

const STORAGE_KEY = 'sgi-theme';

export function getStoredTheme(): SgiTheme {
  if (typeof window === 'undefined') return 'light';
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === 'dark' ? 'dark' : 'light';
}

export function applyTheme(theme: SgiTheme): void {
  const root = document.querySelector('[data-sgi]') as HTMLElement | null;
  if (root) {
    root.setAttribute('data-sgi-theme', theme);
  }
  localStorage.setItem(STORAGE_KEY, theme);
}

export function useSgiTheme() {
  const [theme, setTheme] = useState<SgiTheme>('light');

  useEffect(() => {
    const stored = getStoredTheme();
    setTheme(stored);
    applyTheme(stored);
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: SgiTheme = prev === 'light' ? 'dark' : 'light';
      applyTheme(next);
      return next;
    });
  }, []);

  const setExplicit = useCallback((t: SgiTheme) => {
    setTheme(t);
    applyTheme(t);
  }, []);

  return { theme, toggle, setExplicit };
}
