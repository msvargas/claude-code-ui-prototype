# Design Skills Reference

All skills are installed at `.agents/skills/` and symlinked from `.claude/skills/`.  
**Convention:** never create skill directories directly in `.claude/skills/` — always create in `.agents/skills/` first, then symlink.

---

## Skill Collections

### Impeccable — `pbakaus/impeccable`

> 21 steering commands for design quality · [impeccable.style](https://impeccable.style/)

**Docs:** [impeccable.md](./impeccable.md)

Key commands: `/audit` `/critique` `/polish` `/normalize` `/harden` `/colorize` `/typeset` `/animate` `/adapt` `/bolder` `/quieter` `/delight` `/distill` `/clarify` `/optimize` `/onboard` `/overdrive` `/extract` `/arrange` `/teach-impeccable`

---

### UI/UX Pro Max — `nextlevelbuilder`

> Design intelligence: 67 styles, 96 palettes, 57 font pairings, 99 UX guidelines · [ui-ux-pro-max-skill.nextlevelbuilder.io](https://ui-ux-pro-max-skill.nextlevelbuilder.io/)

**Docs:** [ui-ux-pro-max.md](./ui-ux-pro-max.md)

```bash
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<keywords>" --design-system -p "Project"
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<keywords>" --domain <style|color|typography|ux|chart|landing>
```

---

### ui-skills — `ibelick/ui-skills`

> UI quality constraints — prevent AI interface slop · [ui-skills.com](https://www.ui-skills.com/)

**Docs:** [ui-skills.md](./ui-skills.md)

| Skill | Command | Purpose |
|-------|---------|---------|
| `baseline-ui` | `/baseline-ui` | Stack constraints, animation, a11y primitives |
| `fixing-accessibility` | `/fixing-accessibility` | ARIA, keyboard, contrast, forms |
| `fixing-motion-performance` | `/fixing-motion-performance` | Compositor props, layout thrashing |
| `fixing-metadata` | `/fixing-metadata` | OG tags, canonical, SEO |
| `interaction-design` | `/interaction-design` | Microinteractions, feedback patterns |
| `interface-design` | `/interface-design` | Dashboards, apps, tools |
| `wcag-audit-patterns` | `/wcag-audit-patterns` | WCAG 2.2 full audit |
| `web-design-guidelines` | `/web-design-guidelines` | Vercel Web Interface Guidelines |

---

### Emil Design Engineering — `emilkowalski/skill`

> Emil Kowalski's philosophy on UI polish and animation · [emilkowal.ski/skill](https://emilkowal.ski/skill)

**Docs:** [emil-design-eng.md](./emil-design-eng.md)

```
/emil-design-eng
```

Ask about animation timing, interaction feel, component details, and the invisible details that compound into delight. Reference course: [animations.dev](https://animations.dev/).

---

### Design Heuristics — local

> Nielsen's 10 + Laws of UX + Cognitive Biases + Quick Diagnostic

**Docs:** [design-heuristics.md](./design-heuristics.md)

```
/design-heuristics
```

---

### UI/UX Reviewer — `galaxy4276/ui-ux-reviewer`

> Scores UI against Nielsen, Laws of UX, Apple HIG, WCAG 2.2

**Docs:** [ui-ux-reviewer.md](./ui-ux-reviewer.md)

```
/ui-ux-reviewer <file>
```

---

### Workflow Skills — superpowers + ECC

**Docs:** [workflow-skills.md](./workflow-skills.md)

| Skill | Command | Purpose |
|-------|---------|---------|
| `prompt-optimizer` | `/prompt-optimizer <request>` | Refine prompts before execution |
| `tdd-workflow` | `/tdd <feature>` | RED → GREEN → IMPROVE cycle |

---

## Recommended Workflow per Feature

```
New component or prototype:

1. /prompt-optimizer     → Clarify intent
2. /design-heuristics    → Scan relevant heuristics
3. ui-ux-pro-max         → Generate design system if needed
4. /tdd                  → Write tests first
5. Build                 → SCSS Modules + tokens + semantic HTML
6. /baseline-ui          → Stack constraints check
7. /fixing-accessibility → A11y pass
8. /audit                → Full design audit (Impeccable)
9. /ui-ux-reviewer       → Score against 4 standards
10. /polish              → Final refinements
```

---

## Symlink Convention

All skills follow this pattern:

```
.agents/skills/<skill-name>/   ← actual content lives here
.claude/skills/<skill-name>    ← symlink: ../../.agents/skills/<skill-name>
```

To add a new skill:
```bash
# 1. Install content to .agents/skills
cp -r /path/to/skill .agents/skills/<skill-name>

# 2. Create symlink in .claude/skills
cd .claude/skills
ln -s ../../.agents/skills/<skill-name> <skill-name>

# 3. Track in skills-lock.json
```
