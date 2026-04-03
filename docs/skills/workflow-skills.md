# Workflow Skills

Utility skills that orchestrate the development process rather than directly producing design output.

---

## `prompt-optimizer`

**Source:** superpowers (Everything Claude Code)  
**Location:** `.agents/skills/prompt-optimizer/`

Analyzes and optimizes prompts before sending them to Claude Code. Maps intent to the right skills, commands, and workflow stages. Detects missing context.

```
/prompt-optimizer <your request>
```

**Example:**
```
/prompt-optimizer I need to add a notification toast component
```

The optimizer will:
1. Identify which skills apply (Impeccable for design, tdd for tests)
2. Suggest the right workflow stage (plan first? build directly?)
3. Detect missing context (which page? which trigger?)
4. Return a refined prompt ready for execution

**Use when:** You have a vague request and want Claude to interpret it correctly before burning tokens on the wrong approach.

---

## `tdd-workflow`

**Source:** Everything Claude Code  
**Location:** `.agents/skills/tdd-workflow/`

Enforces test-driven development: RED → GREEN → IMPROVE cycle. Targets 80%+ coverage.

```
/tdd <feature to implement>
```

**The cycle:**

```
RED    → Write a failing test first
GREEN  → Write minimal code to pass the test
IMPROVE → Refactor while tests stay green
```

**What it enforces:**
- Tests written before implementation
- Incremental red-green-refactor cycles
- 80%+ coverage target
- Correct test structure (unit, integration, E2E)

**Use when:** Adding any new component, hook, or utility to the project.

**Example:**
```
/tdd Add a useWindowResize hook that tracks MacWindow dimensions
```

---

## Combined Workflow

```
User Request
  │
  ├─ /prompt-optimizer → Clarify intent + map to skills
  │
  ├─ /tdd → RED: Write failing test
  │         GREEN: Implement
  │         IMPROVE: Refactor
  │
  ├─ /design-heuristics → Quick diagnostic
  ├─ /ui-ux-reviewer    → Score quality
  ├─ /audit             → Design audit (Impeccable)
  ├─ /harden            → Accessibility pass
  │
  └─ Commit
```
