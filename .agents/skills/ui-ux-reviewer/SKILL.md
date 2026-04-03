---
name: ui-ux-reviewer
description: >
  Analyzes UI/UX quality against 4 industry standards (NNg 10 Heuristics, Laws of UX, Apple HIG, WCAG)
  and provides actionable improvement suggestions with severity-ranked issues.

  Triggers:
  - "UX review", "UI audit", "UX improvement", "usability check"
  - "Is this screen OK?", "Is this pattern correct?", "Accessibility issues?"
  - "Review against Nielsen's", "Apply Laws of UX", "Check against HIG"
  - After completing a screen/component implementation
  - UX decision-making or pattern validation requests
---

# UI/UX Reviewer

Evaluates UI/UX against 4 authoritative standards and proposes improvements.

## Reference Standards

Load detailed references as needed:
- **NNg 10 Heuristics** → `references/nngroup.md`
- **Laws of UX** → `references/laws-of-ux.md`
- **Apple HIG (Mobile)** → `references/apple-hig.md`
- **WCAG Accessibility** → `references/wcag.md`

For quick decisions, use the Quick Reference below.

## Quick Reference

### NNg 10 Heuristics (Jakob Nielsen)
1. **Visibility of System Status** — Always provide loading/progress/completion feedback
2. **Match with Real World** — Use user language, avoid technical jargon
3. **User Control & Freedom** — Allow undo, cancel, go back from mistakes
4. **Consistency & Standards** — Same function = same label/behavior
5. **Error Prevention** — Prevent errors before they happen
6. **Recognition > Recall** — Show important info on screen, don't force memory
7. **Flexibility & Efficiency** — Accommodate both novice and expert users
8. **Minimalist Design** — Remove unnecessary elements
9. **Error Recovery** — Clear error messages + solution suggestions
10. **Help & Documentation** — Contextual guidance when needed

### Laws of UX — Key Laws
| Law | Core Rule | Application |
|-----|-----------|-------------|
| Fitts's Law | Bigger target = faster click | Touch targets min 44pt |
| Hick's Law | More choices → slower decisions | Minimize options, highlight recommended |
| Jakob's Law | Users prefer familiar patterns | Follow platform conventions |
| Miller's Law | Short-term memory: 7±2 items | Chunk information into groups |
| Peak-End Rule | Peak + ending memories are strongest | Focus design on key moments |
| Zeigarnik Effect | Incomplete tasks are remembered more | Use progress indicators to drive completion |
| Law of Proximity | Close elements = perceived relationship | Group related elements |
| Doherty Threshold | >400ms = attention loss | Show skeleton/loading feedback |
| Aesthetic-Usability | Beautiful design = perceived as more usable | Visual quality affects trust |

### Apple HIG — Key Rules (Mobile)
- Touch targets: **minimum 44×44pt**
- Safe Area must be respected (notch, home bar)
- Follow default gestures (swipe back, etc.)
- Prefer system fonts/colors → automatic accessibility support
- Prefer full-width Primary buttons
- Avoid modal overuse → prevents context loss

### WCAG Quick Check
- Text contrast: 4.5:1 minimum (AA), 7:1 (AAA)
- Icons must have `accessibilityLabel` / `aria-label`
- Touch targets minimum 44×44pt
- Never convey meaning through color alone (supplement with text/icon)
- Logical focus order

## Workflow

### 1. Identify Input
Determine if input is code, screen description, or screenshot.
If a specific standard is requested (NNg/Laws/HIG/WCAG), load only those references.

### 2. Evaluate
Identify violations against each standard.

```
[Issue ID] Severity: 🔴 Critical / 🟡 Warning / 🟢 Suggestion
Standard: NNg #4 Consistency / Fitts's Law / HIG Touch Target / WCAG Contrast
Problem: What is the issue
Evidence: Why it's a problem (theoretical basis)
Fix: Specific improvement direction
```

### 3. Output Format

```markdown
## UI/UX Review: [Component/Screen Name]

### Summary
[1-2 line overall assessment]

### Issues
| # | Severity | Standard | Issue | Fix |
|---|----------|----------|-------|-----|
| 1 | 🔴 | NNg #1 | ... | ... |
| 2 | 🟡 | Fitts's Law | ... | ... |

### Detailed Analysis
[Per-issue detailed explanation + code examples]

### What's Done Well
[Good patterns, correct implementations]
```

### 4. Severity Criteria
- 🔴 **Critical**: Blocks functionality, accessibility failure, data loss risk
- 🟡 **Warning**: Reduces usability, increases drop-off likelihood, recommended fix
- 🟢 **Suggestion**: Nice improvement but not required

## Web-Specific Rules

Common issues in web prototyping:
- Missing `aria-label` on icon-only buttons → WCAG violation (🔴)
- No loading feedback → NNg #1 + Doherty Threshold violation (🟡)
- Text contrast below 4.5:1 → WCAG AA violation (🔴)
- Touch target below 44px → Fitts's Law + WCAG violation (🟡)
- Color-only status indication → WCAG violation (🟡)
- Same function with different labels → NNg #4 violation (🟡)
- No visible focus indicator → WCAG violation (🔴)
- Missing error prevention on destructive actions → NNg #5 violation (🟡)
