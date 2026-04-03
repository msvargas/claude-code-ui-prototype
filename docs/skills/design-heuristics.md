# Design Heuristics

**Location:** `.agents/skills/design-heuristics/`

Quick-reference for design decision-making. Combines Nielsen's 10, Laws of UX, cognitive biases, and AI-era principles into a single evaluative reference.

## When to Use

- **Before building** a new component — scan relevant heuristics
- **After building** — run the Quick Diagnostic checklist
- **During review** — score issues with severity ratings
- **When stuck** — check the Decision Heuristics section

```
/design-heuristics
```

## Nielsen's 10 Usability Heuristics

| # | Heuristic | Severity if Violated |
|---|-----------|---------------------|
| 1 | Visibility of System Status | 3–4 |
| 2 | Match Between System and Real World | 2–3 |
| 3 | User Control and Freedom | 3–4 |
| 4 | Consistency and Standards | 2–3 |
| 5 | Error Prevention | 3–4 |
| 6 | Recognition Over Recall | 2–3 |
| 7 | Flexibility and Efficiency | 1–2 |
| 8 | Aesthetic and Minimalist Design | 2 |
| 9 | Help Users Recover from Errors | 3–4 |
| 10 | Help and Documentation | 1–2 |

**Severity:** 0 = Not a problem · 1 = Cosmetic · 2 = Minor · 3 = Major · **4 = Fix immediately**

## Key Laws of UX

| Law | Rule |
|-----|------|
| Fitts's Law | Big targets, close to action. Min 44×44px touch. |
| Hick's Law | Fewer choices = faster decisions. |
| Jakob's Law | Follow conventions users already know. |
| Miller's Law | Chunk items into groups of 7 ± 2. |
| Peak-End Rule | Users remember the peak and the end of an experience. |
| Doherty Threshold | Response < 400ms keeps users in flow. |
| Aesthetic-Usability Effect | Beautiful UI is perceived as easier to use. |

## Quick Diagnostic (10 Points)

Run this on any component before shipping:

1. Is the purpose immediately clear? (< 3 seconds)
2. Is the primary action obvious?
3. Does every interactive element look interactive?
4. Are errors prevented or caught early?
5. Can the user undo the last action?
6. Does it work without a mouse? (keyboard only)
7. Does it work at 200% zoom?
8. Is there feedback for every action?
9. Is the copy plain language, not dev jargon?
10. Would a new user understand this without help?

## Krug's Trunk Test

6 questions to test navigation clarity:

1. What site/app is this? (Logo/name visible)
2. What page am I on? (Current location clear)
3. What are the major sections? (Main nav visible)
4. What are my options at this level?
5. Where am I in the hierarchy?
6. How do I search?

## Decision Heuristics (When Stuck)

| Heuristic | When to Apply |
|-----------|---------------|
| Jakob's Law | Default to conventions unless you have a good reason not to |
| MAYA Principle | Most Advanced Yet Acceptable — push boundaries, but stay usable |
| Occam's Razor | The simplest solution that works is usually correct |
| Tesler's Law | Complexity can't be eliminated, only moved (push it to the system, not the user) |
| Pareto Principle | 20% of features get 80% of use — design for that 20% first |

## AI-Era Principles

- **Transparency**: Always show what AI is doing and why
- **Control**: Let users override AI decisions
- **Calibrated confidence**: Distinguish high vs. low confidence suggestions
- **Graceful degradation**: AI failure should not break the core task
