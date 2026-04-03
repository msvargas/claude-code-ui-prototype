# UI/UX Reviewer

**Source:** [galaxy4276/ui-ux-reviewer](https://github.com/galaxy4276/ui-ux-reviewer)  
**Location:** `.agents/skills/ui-ux-reviewer/`

A scoring tool that evaluates UI against 4 established standards, returning severity-ranked issues. Use after building a component to get an objective quality score.

## Usage

```
/ui-ux-reviewer
/ui-ux-reviewer <file>
```

## Scoring Standards

The reviewer scores against all 4 simultaneously:

| Standard | Coverage |
|----------|---------|
| **Nielsen's 10 Heuristics** | Usability fundamentals |
| **Laws of UX** | Cognitive and behavioral principles |
| **Apple HIG** (adapted for web) | Interaction quality and polish |
| **WCAG 2.2** | Accessibility conformance |

## Severity Levels

| Level | Icon | Action Required |
|-------|------|-----------------|
| Critical | 🔴 | Fix before shipping — violates a fundamental standard |
| Warning | 🟡 | Should fix — degrades user experience |
| Suggestion | 🟢 | Consider — improvement opportunity |

## Reference Files

The reviewer uses 4 reference documents (at `.agents/skills/ui-ux-reviewer/references/`):

| File | Content |
|------|---------|
| `nngroup.md` | Nielsen Norman Group's 10 heuristics with examples |
| `laws-of-ux.md` | Full Laws of UX reference |
| `apple-hig.md` | Apple HIG adapted for web interfaces |
| `wcag.md` | WCAG 2.2 success criteria |

## Typical Output Format

```
## UI/UX Review: TaskCard Component

### Score: 74/100

🔴 Critical (2)
- Missing keyboard focus indicator on interactive card (WCAG 2.4.7)
- No visible loading state when data is fetching (Nielsen #1)

🟡 Warning (3)
- Touch target for dismiss button is 32px (min 44px per Apple HIG)
- Color contrast ratio 3.8:1 on secondary text (WCAG AA requires 4.5:1)
- Card action isn't communicated until hover (Nielsen #6)

🟢 Suggestion (4)
- Add hover state animation to signal interactivity (Laws of UX)
- ...
```

## Workflow Integration

```
Build component
  → /ui-ux-reviewer <component-file>
  → Fix 🔴 Critical issues
  → Fix 🟡 Warning issues
  → Consider 🟢 Suggestions
  → /audit (Impeccable)  ← Final design audit
  → Ship
```
