# ui-skills — ibelick's UI Quality Collection

**Source:** [ui-skills.com](https://www.ui-skills.com/) · GitHub: [ibelick/ui-skills](https://github.com/ibelick/ui-skills)

A set of Claude Code skills that enforce UI quality constraints, preventing AI-generated interface slop. Each skill acts as a focused lint pass over a specific quality dimension.

## Installed Skills

### `baseline-ui`

Validates animation durations, enforces typography scale, checks component accessibility, and prevents layout anti-patterns in Tailwind CSS projects.

**Stack requirements:** Tailwind CSS, `motion/react` (formerly Framer Motion), `tw-animate-css`, `cn` utility

```
/baseline-ui                    # Apply constraints to this conversation
/baseline-ui <file>             # Review a specific file
```

**Checks:**
- Animation timing (no instant or excessively slow transitions)
- Typography scale adherence (no arbitrary font sizes)
- Accessible component primitives (Base UI, React Aria, Radix)
- Icon-only buttons have `aria-label`
- AlertDialog for destructive actions
- Skeleton loaders for loading states

---

### `fixing-accessibility`

Audits and fixes HTML accessibility issues: ARIA labels, keyboard navigation, focus management, color contrast, form errors.

```
/fixing-accessibility           # Apply to this conversation
/fixing-accessibility <file>    # Review a specific file
```

**Checks:**
- Missing ARIA roles and labels
- Keyboard navigation gaps
- Focus trap and focus restoration
- Color contrast (WCAG AA minimum)
- Form error handling

---

### `fixing-motion-performance`

Audits and fixes animation performance issues: layout thrashing, compositor properties, scroll-linked motion, blur effects.

```
/fixing-motion-performance           # Apply to this conversation
/fixing-motion-performance <file>    # Review a specific file
```

**Checks:**
- Avoid animating layout-bound properties (width, height, top, left)
- Use `transform` and `opacity` only for compositor-layer animations
- `will-change` used sparingly and removed after use
- Scroll-linked animations use passive listeners or CSS scroll-driven APIs
- Heavy blur filters on animated elements

---

### `fixing-metadata`

Audits and fixes HTML metadata: page titles, meta descriptions, canonical URLs, Open Graph tags, Twitter cards, favicons, JSON-LD, robots directives.

```
/fixing-metadata           # Apply to this conversation
/fixing-metadata <file>    # Review a specific file
```

**Priority order:**
1. Fix duplicates and indexing errors first
2. Ensure title, description, canonical, og:url all agree
3. Verify social cards render correctly on real URLs (not localhost)

---

### `interaction-design`

Designs and implements microinteractions, motion design, transitions, and user feedback patterns. Use when adding polish to UI interactions, implementing loading states, or creating delightful UX.

```
/interaction-design
```

---

### `interface-design`

Interface design for dashboards, admin panels, apps, tools, and interactive products. NOT for marketing design (landing pages, campaigns).

```
/interface-design
```

---

### `wcag-audit-patterns`

Comprehensive WCAG 2.2 accessibility audits with automated testing, manual verification, and remediation guidance.

```
/wcag-audit-patterns
```

**Conformance levels:**
- **A** — Legal minimum
- **AA** — Standard (required for most regulations)
- **AAA** — Enhanced (specialized needs)

**POUR principles:** Perceivable · Operable · Understandable · Robust

Use when: conducting accessibility audits, preparing for ADA/Section 508 compliance, achieving VPAT compliance.

---

### `web-design-guidelines`

Reviews UI code against Vercel's [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines). Fetches the latest guidelines live before each review.

```
/web-design-guidelines <file>
/web-design-guidelines <pattern>
```

**What it does:**
1. Fetches latest guidelines from GitHub (live, always current)
2. Reads the specified files
3. Checks against all rules
4. Outputs findings as `file:line` violations

---

## Suggested Combined Workflow

```
New component built:
  1. /baseline-ui <file>              → Stack constraints check
  2. /fixing-accessibility <file>     → A11y pass
  3. /fixing-motion-performance <file> → Animation perf check
  4. /web-design-guidelines <file>    → Vercel guidelines check
  5. /wcag-audit-patterns             → Deep accessibility audit (when shipping)
```
