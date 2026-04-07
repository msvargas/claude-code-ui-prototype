import { LuSun, LuMoon } from 'react-icons/lu';
import { useSgiTheme } from '~/hooks/useSgiTheme';
import styles from './theme-toggle.module.scss';

export function ThemeToggle() {
  const { theme, toggle } = useSgiTheme();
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
