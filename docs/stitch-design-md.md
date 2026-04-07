# Stitch DESIGN.md Standard

> Google Stitch's DESIGN.md is a plain-text design system document that AI agents read to generate consistent UI. It functions as a machine-readable design spec — like a README.md, but for your design system.

**Official docs:** https://stitch.withgoogle.com/docs/design-md/overview

---

## What It Is

A `DESIGN.md` file at the root of a project that:
- Documents colors, typography, spacing, components, and visual patterns in markdown
- Gets included as context in every AI generation request
- Lets coding agents apply your specific tokens instead of making arbitrary decisions
- Is parsed deterministically via explicit headings — no special tooling needed

---

## The 9 Canonical Sections

Every DESIGN.md following the Stitch standard includes these sections in order:

| # | Section | What It Contains |
|---|---------|-----------------|
| 1 | **Visual Theme & Atmosphere** | Overall aesthetic direction, mood, style references |
| 2 | **Color Palette & Roles** | Palette definition + semantic roles (primary, surface, accent, error…) |
| 3 | **Typography Rules** | Font families, scale, weights, line heights, role mappings (heading-1, body, caption…) |
| 4 | **Component Stylings** | Buttons, cards, forms, nav — descriptions or snippets with variants |
| 5 | **Layout Principles** | Grid, spacing scale, alignment, density |
| 6 | **Depth & Elevation** | Shadows, blur, layering, z-index system |
| 7 | **Do's and Don'ts** | Explicit rules for what the system allows and forbids |
| 8 | **Responsive Behavior** | Breakpoints, fluid scaling, touch targets |
| 9 | **Agent Prompt Guide** | Instructions for AI agents: how to apply this design system, stack specifics |

---

## awesome-design-md — 58 Ready-Made Examples

Repo: https://github.com/VoltAgent/awesome-design-md

Each entry ships 3 files:
- `DESIGN.md` — full Stitch-format design system
- `preview.html` — light mode preview
- `preview-dark.html` — dark mode preview

### Available by Category

| Category | Systems |
|----------|---------|
| AI & ML (12) | Claude, Cohere, ElevenLabs, Minimax, Mistral AI, Ollama, OpenCode AI, Replicate, RunwayML, Together AI, VoltAgent, xAI |
| Developer Tools (14) | Cursor, Expo, Linear, Lovable, Mintlify, PostHog, Raycast, Resend, Sentry, Supabase, Superhuman, Vercel, Warp, Zapier |
| Infrastructure (6) | ClickHouse, Composio, HashiCorp, MongoDB, Sanity, Stripe |
| Design & Productivity (10) | Airtable, Cal.com, Clay, Figma, Framer, Intercom, Miro, Notion, Pinterest, Webflow |
| Fintech & Crypto (4) | Coinbase, Kraken, Revolut, Wise |
| Enterprise & Consumer (7) | Airbnb, Apple, IBM, NVIDIA, SpaceX, Spotify, Uber |
| Car Brands (5) | BMW, Ferrari, Lamborghini, Renault, Tesla |

**Best candidates for this project's macOS-native aesthetic:**
Apple, Linear, Vercel, Raycast, Warp, Cursor

---

## How to Use in This Project

### 1. Pick and copy a base

```bash
# Browse the list and pick one, e.g. Linear
# Fetch from: https://github.com/VoltAgent/awesome-design-md/tree/main/linear

# Copy to project root:
cp DESIGN.md       → /DESIGN.md
cp preview.html    → /design-preview.html
cp preview-dark.html → /design-preview-dark.html
```

### 2. Adapt to this stack

In the copied `DESIGN.md`:
- Replace Tailwind/shadcn references with SCSS Modules + CSS custom properties
- Convert all color values to OKLCH
- Add `--proto-` prefix to all token names: `--proto-color-bg`, `--proto-text-sm`
- Update **§9 Agent Prompt Guide** to mention React 19, SCSS Modules, `tokens.css`

### 3. Sync tokens.css

Translate §2 (colors), §3 (typography), §6 (depth) into `app/styles/tokens.css`:

```css
/* Generated from DESIGN.md §2 — Color Palette */
:root {
  --proto-color-bg:       oklch(12% 0.01 260);
  --proto-color-surface:  oklch(16% 0.01 260);
  --proto-color-text:     oklch(95% 0 0);
  --proto-accent:         oklch(68% 0.21 250);
  /* … */
}
```

### 4. Keep in sync

`DESIGN.md` is the source of truth. When you add a new token to `tokens.css`,
update the corresponding section in `DESIGN.md` too.

---

## Token Prefix Convention

All CSS custom properties in this project use the `--proto-` prefix:

| Category | Pattern | Example |
|----------|---------|---------|
| Colors | `--proto-color-*` | `--proto-color-bg`, `--proto-color-text` |
| Spacing | `--proto-space-*` | `--proto-space-4`, `--proto-space-section` |
| Typography | `--proto-text-*` | `--proto-text-sm`, `--proto-text-hero` |
| Motion | `--proto-duration-*`, `--proto-ease-*` | `--proto-duration-fast` |
| Radius | `--proto-radius-*` | `--proto-radius-sm`, `--proto-radius-lg` |
| Shadow | `--proto-shadow-*` | `--proto-shadow-card` |

---

## Related

- [stitch-skills GitHub](https://github.com/google-labs-code/stitch-skills/tree/main/skills/design-md) — official Stitch skills for Claude Code
- [Stitch overview](https://stitch.withgoogle.com/docs/design-md/overview) — official docs (JS-heavy SPA, best viewed in browser)
- [MindStudio guide](https://www.mindstudio.ai/blog/google-stitch-design-md-claude-code-consistent-ui) — how to use DESIGN.md with Claude Code
