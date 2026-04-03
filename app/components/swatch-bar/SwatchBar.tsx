import { useTheme } from "~/context/theme-context";
import styles from "./swatch-bar.module.scss";

export function SwatchBar() {
  const { palettes, activePalette, setActivePalette } = useTheme();

  return (
    <div className={styles.bar} role="toolbar" aria-label="Color palette">
      {palettes.map((palette) => (
        <button
          key={palette.name}
          className={`${styles.swatch} ${palette.name === activePalette.name ? styles.active : ""}`}
          style={{ background: palette.bg }}
          onClick={() => setActivePalette(palette)}
          aria-label={`Switch to ${palette.name} palette`}
          aria-pressed={palette.name === activePalette.name}
        />
      ))}
    </div>
  );
}
