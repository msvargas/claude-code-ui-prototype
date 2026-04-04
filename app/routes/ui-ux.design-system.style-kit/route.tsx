import styles from "./style-kit.module.scss";

/* ---------------------------------------------------------------------------
   Token data — maps token names to CSS var references and raw values
   --------------------------------------------------------------------------- */

interface ColorToken {
  name: string;
  variable: string;
  value: string;
}

interface SpacingToken {
  name: string;
  variable: string;
  value: string;
  px: number;
}

interface TypeToken {
  name: string;
  variable: string;
  value: string;
}

interface ShadowToken {
  name: string;
  variable: string;
}

interface RadiusToken {
  name: string;
  variable: string;
  value: string;
}

interface TimingToken {
  name: string;
  variable: string;
  value: string;
}

/* --- Color sections --- */

const SURFACE_COLORS: ColorToken[] = [
  { name: "window-bg", variable: "--color-window-bg", value: "oklch(20% 0.02 270)" },
  { name: "window-chrome", variable: "--color-window-chrome", value: "oklch(15% 0.01 270)" },
  { name: "menubar-bg", variable: "--color-menubar-bg", value: "oklch(12% 0.01 270 / 85%)" },
  { name: "sidebar-bg", variable: "--color-sidebar-bg", value: "oklch(14% 0.01 270)" },
  { name: "sidebar-hover", variable: "--color-sidebar-hover", value: "oklch(22% 0.02 270)" },
  { name: "sidebar-active", variable: "--color-sidebar-active", value: "oklch(28% 0.03 270)" },
  { name: "surface-root", variable: "--color-surface-root", value: "oklch(10% 0.01 270)" },
  { name: "surface-card", variable: "--color-surface-card", value: "oklch(16% 0.02 270)" },
  { name: "surface-inset", variable: "--color-surface-inset", value: "oklch(18% 0.02 270)" },
  { name: "surface-toolbar", variable: "--color-surface-toolbar", value: "oklch(15% 0.01 270 / 75%)" },
  { name: "surface-code", variable: "--color-surface-code", value: "oklch(100% 0 0 / 6%)" },
];

const TEXT_COLORS: ColorToken[] = [
  { name: "text-primary", variable: "--color-text-primary", value: "oklch(95% 0 0)" },
  { name: "text-secondary", variable: "--color-text-secondary", value: "oklch(70% 0 0)" },
  { name: "text-muted", variable: "--color-text-muted", value: "oklch(50% 0 0)" },
  { name: "text-on-accent", variable: "--color-text-on-accent", value: "oklch(100% 0 0)" },
  { name: "text-inverse", variable: "--color-text-inverse", value: "oklch(15% 0.01 250)" },
];

const ACCENT_COLORS: ColorToken[] = [
  { name: "accent", variable: "--color-accent", value: "oklch(68% 0.21 250)" },
  { name: "accent-hover", variable: "--color-accent-hover", value: "oklch(72% 0.23 250)" },
  { name: "accent-subtle", variable: "--color-accent-subtle", value: "oklch(68% 0.21 250 / 15%)" },
  { name: "gradient-start", variable: "--color-accent-gradient-start", value: "oklch(60% 0.2 250)" },
  { name: "gradient-end", variable: "--color-accent-gradient-end", value: "oklch(55% 0.25 280)" },
];

const BORDER_COLORS: ColorToken[] = [
  { name: "border-subtle", variable: "--color-border-subtle", value: "oklch(100% 0 0 / 6%)" },
  { name: "border-default", variable: "--color-border-default", value: "oklch(100% 0 0 / 10%)" },
  { name: "border-hover", variable: "--color-border-hover", value: "oklch(100% 0 0 / 12%)" },
  { name: "border-strong", variable: "--color-border-strong", value: "oklch(100% 0 0 / 20%)" },
  { name: "border-active", variable: "--color-border-active", value: "oklch(100% 0 0 / 60%)" },
];

const FILL_COLORS: ColorToken[] = [
  { name: "fill-subtle", variable: "--color-fill-subtle", value: "oklch(100% 0 0 / 4%)" },
  { name: "fill-muted", variable: "--color-fill-muted", value: "oklch(100% 0 0 / 5%)" },
  { name: "fill-hover", variable: "--color-fill-hover", value: "oklch(100% 0 0 / 8%)" },
];

const SEMANTIC_COLORS: ColorToken[] = [
  { name: "success", variable: "--color-success", value: "oklch(72% 0.19 145)" },
  { name: "success-subtle-bg", variable: "--color-success-subtle-bg", value: "oklch(72% 0.19 145 / 15%)" },
  { name: "success-text", variable: "--color-success-text", value: "oklch(78% 0.16 145)" },
  { name: "warning", variable: "--color-warning", value: "oklch(78% 0.18 85)" },
  { name: "warning-subtle-bg", variable: "--color-warning-subtle-bg", value: "oklch(65% 0.18 85 / 20%)" },
  { name: "warning-text", variable: "--color-warning-text", value: "oklch(78% 0.15 85)" },
  { name: "error", variable: "--color-error", value: "oklch(65% 0.22 25)" },
  { name: "error-subtle-bg", variable: "--color-error-subtle-bg", value: "oklch(55% 0.22 25 / 20%)" },
  { name: "error-text", variable: "--color-error-text", value: "oklch(70% 0.2 25)" },
  { name: "info", variable: "--color-info", value: "oklch(68% 0.15 250)" },
  { name: "info-subtle-bg", variable: "--color-info-subtle-bg", value: "oklch(60% 0.15 200 / 15%)" },
  { name: "info-text", variable: "--color-info-text", value: "oklch(70% 0.12 200)" },
];

/* --- Spacing --- */

const SPACING_TOKENS: SpacingToken[] = [
  { name: "space-xs", variable: "--space-xs", value: "4px", px: 4 },
  { name: "space-sm", variable: "--space-sm", value: "8px", px: 8 },
  { name: "space-md", variable: "--space-md", value: "16px", px: 16 },
  { name: "space-lg", variable: "--space-lg", value: "24px", px: 24 },
  { name: "space-xl", variable: "--space-xl", value: "32px", px: 32 },
  { name: "space-2xl", variable: "--space-2xl", value: "48px", px: 48 },
];

/* --- Typography --- */

const TYPE_TOKENS: TypeToken[] = [
  { name: "text-xs", variable: "--text-xs", value: "11px" },
  { name: "text-sm", variable: "--text-sm", value: "13px" },
  { name: "text-base", variable: "--text-base", value: "14px" },
  { name: "text-lg", variable: "--text-lg", value: "16px" },
  { name: "text-xl", variable: "--text-xl", value: "20px" },
  { name: "text-2xl", variable: "--text-2xl", value: "28px" },
  { name: "text-hero", variable: "--text-hero", value: "clamp(2.5rem, 1rem + 5vw, 5rem)" },
];

/* --- Shadows --- */

const SHADOW_TOKENS: ShadowToken[] = [
  { name: "shadow-sm", variable: "--shadow-sm" },
  { name: "shadow-md", variable: "--shadow-md" },
  { name: "shadow-lg", variable: "--shadow-lg" },
  { name: "shadow-window", variable: "--shadow-window" },
];

/* --- Radii --- */

const RADIUS_TOKENS: RadiusToken[] = [
  { name: "radius-sm", variable: "--radius-sm", value: "6px" },
  { name: "radius-md", variable: "--radius-md", value: "10px" },
  { name: "radius-lg", variable: "--radius-lg", value: "14px" },
];

/* --- Timing & Easing --- */

const TIMING_TOKENS: TimingToken[] = [
  { name: "duration-fast", variable: "--duration-fast", value: "120ms" },
  { name: "duration-normal", variable: "--duration-normal", value: "250ms" },
  { name: "duration-exit", variable: "--duration-exit", value: "90ms" },
  { name: "ease-out-expo", variable: "--ease-out-expo", value: "cubic-bezier(0.16, 1, 0.3, 1)" },
  { name: "ease-in-expo", variable: "--ease-in-expo", value: "cubic-bezier(0.55, 0, 1, 0.45)" },
  { name: "ease-in-out", variable: "--ease-in-out", value: "cubic-bezier(0.45, 0, 0.55, 1)" },
];

/* ---------------------------------------------------------------------------
   Shared renderers
   --------------------------------------------------------------------------- */

function ColorSwatchGrid({ tokens }: { tokens: ColorToken[] }) {
  return (
    <div className={styles.swatchGrid}>
      {tokens.map((t) => (
        <div key={t.name} className={styles.swatch}>
          <div
            className={styles.swatchColor}
            style={{ background: `var(${t.variable})` }}
          />
          <span className={styles.swatchName}>{t.name}</span>
          <span className={styles.swatchValue}>{t.value}</span>
        </div>
      ))}
    </div>
  );
}

function ColorSection({
  title,
  tokens,
}: {
  title: string;
  tokens: ColorToken[];
}) {
  return (
    <section className={styles.section}>
      <h3 className={styles.sectionSubtitle}>{title}</h3>
      <ColorSwatchGrid tokens={tokens} />
    </section>
  );
}

/* ---------------------------------------------------------------------------
   Page
   --------------------------------------------------------------------------- */

export default function StyleKit() {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <span className={styles.badge}>Design System</span>
        <h1 className={styles.title}>Style Kit</h1>
        <p className={styles.subtitle}>
          Live inventory of all design tokens from tokens.css.
        </p>
      </header>

      {/* ================================================================
         Colors
         ================================================================ */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Colors</h2>

        {/* Desktop BG note */}
        <section className={styles.section}>
          <h3 className={styles.sectionSubtitle}>Surfaces</h3>
          <p className={styles.gradientNote}>
            desktop-bg is a multi-stop radial gradient -- see tokens.css
          </p>
          <ColorSwatchGrid tokens={SURFACE_COLORS} />
        </section>

        <ColorSection title="Text" tokens={TEXT_COLORS} />
        <ColorSection title="Accent" tokens={ACCENT_COLORS} />
        <ColorSection title="Borders" tokens={BORDER_COLORS} />
        <ColorSection title="Fills" tokens={FILL_COLORS} />
        <ColorSection title="Semantic" tokens={SEMANTIC_COLORS} />
      </section>

      {/* ================================================================
         Spacing
         ================================================================ */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Spacing</h2>
        <div className={styles.spacingGrid}>
          {SPACING_TOKENS.map((t) => (
            <div key={t.name} className={styles.spacingItem}>
              <div
                className={styles.spacingBox}
                style={{ width: t.px, height: t.px }}
              />
              <span className={styles.spacingLabel}>{t.name}</span>
              <span className={styles.spacingValue}>{t.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
         Typography
         ================================================================ */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Typography</h2>
        <div className={styles.typeList}>
          {TYPE_TOKENS.map((t) => (
            <div key={t.name} className={styles.typeRow}>
              <div className={styles.typeMeta}>
                <span>{t.name}</span>
                <span>{t.value}</span>
              </div>
              <div
                className={styles.typeSample}
                style={{ fontSize: `var(${t.variable})` }}
              >
                The quick brown fox jumps over the lazy dog
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
         Shadows
         ================================================================ */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Shadows</h2>
        <div className={styles.shadowGrid}>
          {SHADOW_TOKENS.map((t) => (
            <div
              key={t.name}
              className={styles.shadowCard}
              style={{ boxShadow: `var(${t.variable})` }}
            >
              <span className={styles.shadowLabel}>{t.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
         Radii
         ================================================================ */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Radii</h2>
        <div className={styles.radiiGrid}>
          {RADIUS_TOKENS.map((t) => (
            <div key={t.name} className={styles.radiusItem}>
              <div
                className={styles.radiusBox}
                style={{ borderRadius: `var(${t.variable})` }}
              />
              <span className={styles.radiusLabel}>{t.name}</span>
              <span className={styles.radiusValue}>{t.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
         Timing & Easing
         ================================================================ */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Timing &amp; Easing</h2>
        <div className={styles.timingList}>
          {TIMING_TOKENS.map((t) => (
            <div key={t.name} className={styles.timingItem}>
              <span className={styles.timingName}>{t.name}</span>
              <span className={styles.timingValue}>{t.value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
