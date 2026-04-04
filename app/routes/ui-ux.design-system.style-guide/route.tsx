import { LuCheck } from "react-icons/lu";
import styles from "./style-guide.module.scss";

/* ---------------------------------------------------------------------------
   Data
   --------------------------------------------------------------------------- */

interface TypeScaleEntry {
  token: string;
  size: string;
  cssVar: string;
}

const TYPE_SCALE: TypeScaleEntry[] = [
  { token: "--text-xs", size: "11px", cssVar: "var(--text-xs)" },
  { token: "--text-sm", size: "13px", cssVar: "var(--text-sm)" },
  { token: "--text-base", size: "14px", cssVar: "var(--text-base)" },
  { token: "--text-lg", size: "16px", cssVar: "var(--text-lg)" },
  { token: "--text-xl", size: "20px", cssVar: "var(--text-xl)" },
  { token: "--text-2xl", size: "28px", cssVar: "var(--text-2xl)" },
  { token: "--text-hero", size: "clamp(2.5rem, 1rem + 5vw, 5rem)", cssVar: "var(--text-hero)" },
];

interface SpacingEntry {
  token: string;
  value: string;
  px: number;
}

const SPACING_SCALE: SpacingEntry[] = [
  { token: "--space-xs", value: "4px", px: 4 },
  { token: "--space-sm", value: "8px", px: 8 },
  { token: "--space-md", value: "16px", px: 16 },
  { token: "--space-lg", value: "24px", px: 24 },
  { token: "--space-xl", value: "32px", px: 32 },
  { token: "--space-2xl", value: "48px", px: 48 },
];

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export default function StyleGuidePage() {
  return (
    <div className={styles.container}>
      <header>
        <span className={styles.badge}>Design System</span>
        <h1 className={styles.pageTitle}>Style Guide</h1>
        <p className={styles.pageDescription}>
          Design guidelines and interactive examples for building consistent
          interfaces.
        </p>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* 1. Color Usage — 60-30-10 Rule                                     */}
      {/* ------------------------------------------------------------------ */}
      <section className={styles.section} aria-labelledby="color-heading">
        <h2 id="color-heading" className={styles.sectionTitle}>
          Color Usage &mdash; 60-30-10 Rule
        </h2>
        <p className={styles.sectionDescription}>
          Maintain visual hierarchy by distributing color proportionally: 60%
          dominant surface, 30% secondary elements, and 10% accent for calls to
          action and active states.
        </p>

        <div className={styles.colorBars} role="img" aria-label="60-30-10 color distribution diagram">
          <div className={styles.colorBar}>
            <div className={`${styles.colorBarFill} ${styles.colorBarFill60}`} />
            <span className={styles.colorBarLabel}>
              <span className={styles.colorBarPercent}>60%</span> Surface / Background
            </span>
          </div>
          <div className={styles.colorBar}>
            <div className={`${styles.colorBarFill} ${styles.colorBarFill30}`} />
            <span className={styles.colorBarLabel}>
              <span className={styles.colorBarPercent}>30%</span> Text / Borders / Cards
            </span>
          </div>
          <div className={styles.colorBar}>
            <div className={`${styles.colorBarFill} ${styles.colorBarFill10}`} />
            <span className={styles.colorBarLabel}>
              <span className={styles.colorBarPercent}>10%</span> Accent / CTA / Active
            </span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. The 8 Interaction States                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className={styles.section} aria-labelledby="states-heading">
        <h2 id="states-heading" className={styles.sectionTitle}>
          The 8 Interaction States
        </h2>
        <p className={styles.sectionDescription}>
          Every interactive element must account for all applicable states.
          Below, a sample button demonstrates each visual treatment.
        </p>

        <div className={styles.statesGrid}>
          <div className={styles.stateCell}>
            <button
              type="button"
              className={`${styles.stateBtn} ${styles.btnDefault}`}
            >
              Default
            </button>
            <span className={styles.stateLabel}>Default</span>
          </div>

          <div className={styles.stateCell}>
            <button
              type="button"
              className={`${styles.stateBtn} ${styles.btnHover}`}
            >
              Hover
            </button>
            <span className={styles.stateLabel}>Hover</span>
          </div>

          <div className={styles.stateCell}>
            <button
              type="button"
              className={`${styles.stateBtn} ${styles.btnFocus}`}
            >
              Focus
            </button>
            <span className={styles.stateLabel}>Focus</span>
          </div>

          <div className={styles.stateCell}>
            <button
              type="button"
              className={`${styles.stateBtn} ${styles.btnActive}`}
            >
              Active
            </button>
            <span className={styles.stateLabel}>Active / Pressed</span>
          </div>

          <div className={styles.stateCell}>
            <button
              type="button"
              className={`${styles.stateBtn} ${styles.btnDisabled}`}
              disabled
              aria-disabled="true"
            >
              Disabled
            </button>
            <span className={styles.stateLabel}>Disabled</span>
          </div>

          <div className={styles.stateCell}>
            <button
              type="button"
              className={`${styles.stateBtn} ${styles.btnLoading}`}
              aria-busy="true"
              aria-label="Loading"
            >
              <span className={styles.spinner} aria-hidden="true" />
              Loading
            </button>
            <span className={styles.stateLabel}>Loading</span>
          </div>

          <div className={styles.stateCell}>
            <button
              type="button"
              className={`${styles.stateBtn} ${styles.btnError}`}
            >
              Error
            </button>
            <span className={styles.stateLabel}>Error</span>
          </div>

          <div className={styles.stateCell}>
            <button
              type="button"
              className={`${styles.stateBtn} ${styles.btnSuccess}`}
            >
              <LuCheck aria-hidden="true" />
              Success
            </button>
            <span className={styles.stateLabel}>Success</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 3. Typography Scale                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className={styles.section} aria-labelledby="type-heading">
        <h2 id="type-heading" className={styles.sectionTitle}>
          Typography Scale
        </h2>
        <p className={styles.sectionDescription}>
          A modular type scale defined as CSS custom properties. Body minimum is
          14px on desktop; hero text uses fluid sizing via clamp().
        </p>

        <table className={styles.typeTable}>
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">Size</th>
              <th scope="col">Sample</th>
            </tr>
          </thead>
          <tbody>
            {TYPE_SCALE.map((entry) => (
              <tr key={entry.token}>
                <td>
                  <code className={styles.typeToken}>{entry.token}</code>
                </td>
                <td>
                  <span className={styles.typeSize}>{entry.size}</span>
                </td>
                <td
                  style={{ fontSize: entry.cssVar, color: "var(--color-text-primary)" }}
                >
                  The quick brown fox
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 4. Spacing Scale                                                   */}
      {/* ------------------------------------------------------------------ */}
      <section className={styles.section} aria-labelledby="spacing-heading">
        <h2 id="spacing-heading" className={styles.sectionTitle}>
          Spacing Scale
        </h2>
        <p className={styles.sectionDescription}>
          All spacing follows a 4px base grid. Use gap for sibling spacing and
          tokens for all padding and margin values.
        </p>

        <div className={styles.spacingList}>
          {SPACING_SCALE.map((entry) => (
            <div key={entry.token} className={styles.spacingRow}>
              <div className={styles.spacingMeta}>
                <span className={styles.spacingToken}>{entry.token}</span>
                <span className={styles.spacingValue}>{entry.value}</span>
              </div>
              <div
                className={styles.spacingBar}
                style={{ width: `${(entry.px / 48) * 100}%` }}
                role="img"
                aria-label={`${entry.token}: ${entry.value}`}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
