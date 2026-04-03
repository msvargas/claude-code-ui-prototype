# UI/UX Pro Max — Design Intelligence

**Source:** [ui-ux-pro-max-skill.nextlevelbuilder.io](https://ui-ux-pro-max-skill.nextlevelbuilder.io/)  
**Location:** `.agents/skills/ui-ux-pro-max/`  
**Scripts:** `.agents/skills/ui-ux-pro-max/scripts/`

A comprehensive design intelligence system with 67 styles, 96 color palettes, 57 font pairings, and 99 UX guidelines. Use it to generate opinionated design systems before prototyping.

## Generate a Full Design System

```bash
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<keywords>" --design-system -p "Project Name"
```

**Examples:**

```bash
# For a task management app
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "productivity minimal focus" --design-system -p "TaskFlow"

# For a data dashboard
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "data visualization dark enterprise" --design-system -p "Analytics Hub"

# For a creative tool
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "creative bold editorial" --design-system -p "Canvas"
```

This outputs: a complete design system with palette, typography, spacing scale, style direction, and component guidelines.

## Search by Domain

```bash
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<keywords>" --domain <domain>
```

| Domain | What You Get |
|--------|-------------|
| `style` | Visual style directions (67 styles) |
| `color` | Color palette recommendations (96 palettes) |
| `typography` | Font pairings and type scale (57 pairings) |
| `ux` | UX patterns and guidelines (99 guidelines) |
| `chart` | Data visualization patterns |
| `landing` | Landing page design patterns |

**Examples:**

```bash
# Find color palettes for a fintech app
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "fintech trust professional" --domain color

# Find typography for editorial content
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "editorial magazine serif" --domain typography

# Find UX patterns for onboarding
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "onboarding steps progress" --domain ux
```

## Persistence Options

```bash
# Save results to a file
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "keywords" --design-system -p "Name" --output design-system.md

# Append to existing file
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "keywords" --design-system -p "Name" --append
```

## Recommended Workflow

```
Before building a new prototype:

1. Run --design-system to establish visual direction
2. Copy the generated CSS tokens into app/styles/tokens.css
3. Use the font pairing in app/styles/typography.css
4. Prototype using the defined palette via ThemeProvider
```

## Integration with This Project

After generating a design system, update the CSS tokens:

```css
/* app/styles/tokens.css */
:root {
  /* Paste generated color tokens here */
  --color-prototype-bg: <generated>;
  --color-prototype-text: <generated>;
  /* etc. */
}
```

The `ThemeProvider` in `app/context/theme-context.tsx` applies these tokens dynamically.
