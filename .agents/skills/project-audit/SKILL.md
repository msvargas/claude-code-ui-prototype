---
name: project-audit
description: >
  Audit all skills, rules, agents, and configuration in the project.
  Checks symlink integrity, missing SKILL.md files, broken references,
  AGENTS.md/README.md accuracy, and build health. Use when adding/removing
  skills, after config changes, or to verify project setup.
---

# Project Audit

Run a comprehensive audit of the project's skills, rules, agents, and documentation.

## When to Use

- After installing or removing skills/agents
- After modifying AGENTS.md, README.md, or .claude/ config
- Before committing configuration changes
- When something seems broken or misconfigured
- Periodic health check

## Audit Checklist

Run each section in order. Report results using the output format at the bottom.

### 1. Symlinks Integrity

```bash
# Check all .claude/skills/ symlinks resolve
for link in .claude/skills/*; do
  if [ -L "$link" ]; then
    target=$(readlink "$link")
    if [ ! -e "$link" ]; then
      echo "BROKEN: $link -> $target"
    fi
  fi
done

# Check all .claude/agents/ symlinks resolve
for link in .claude/agents/*; do
  if [ -L "$link" ]; then
    target=$(readlink "$link")
    if [ ! -e "$link" ]; then
      echo "BROKEN: $link -> $target"
    fi
  fi
done
```

Report: total symlinks, broken count, list of broken ones.

### 2. Skills Completeness

```bash
# Every directory in .agents/skills/ must have SKILL.md
for dir in .agents/skills/*/; do
  if [ ! -f "$dir/SKILL.md" ]; then
    echo "MISSING SKILL.md: $dir"
  fi
done

# Every skill in .agents/skills/ must have a symlink in .claude/skills/
for dir in .agents/skills/*/; do
  name=$(basename "$dir")
  if [ ! -L ".claude/skills/$name" ]; then
    echo "MISSING SYMLINK: .claude/skills/$name"
  fi
done
```

### 3. Agents Completeness

```bash
# Every .md in .agents/agents/ must have a symlink in .claude/agents/
for file in .agents/agents/*.md; do
  name=$(basename "$file")
  if [ ! -L ".claude/agents/$name" ]; then
    echo "MISSING SYMLINK: .claude/agents/$name"
  fi
done

# Verify agent frontmatter has required fields (name, description)
for file in .agents/agents/*.md; do
  if ! head -20 "$file" | grep -q "^name:"; then
    echo "MISSING name: in $file"
  fi
  if ! head -20 "$file" | grep -q "^description:"; then
    echo "MISSING description: in $file"
  fi
done
```

### 4. Rules Validation

```bash
# Every .md in .claude/rules/ must have paths frontmatter
for file in .claude/rules/*.md; do
  if ! head -5 "$file" | grep -q "^paths:"; then
    echo "MISSING paths: frontmatter in $file"
  fi
done
```

### 5. Documentation Accuracy

Compare documented structure with reality:

- **AGENTS.md**: Check that every skill in `.agents/skills/` is mentioned
- **AGENTS.md**: Check that every agent in `.agents/agents/` is mentioned
- **AGENTS.md**: Check that the file route tree matches `find app/routes -type f`
- **README.md**: Check that the project structure matches the actual filesystem
- **README.md**: Verify Quick Start commands work (`npm run dev`, `npm run build`)

### 6. Config Files

Verify existence and validity of:
- `.claude/launch.json` — has `dev_server.command` and `dev_server.port`
- `.claude/settings.json` — exists and is valid JSON
- `CLAUDE.md` — exists and imports AGENTS.md

### 7. Build Health

```bash
npx react-router build 2>&1
```

Report: pass/fail + any errors.

## Output Format

```markdown
## Project Audit Report

### Summary
| Check | Status | Issues |
|-------|--------|--------|
| Symlinks | ✅/❌ | X broken |
| Skills | ✅/❌ | X missing SKILL.md, X missing symlinks |
| Agents | ✅/❌ | X missing symlinks, X missing frontmatter |
| Rules | ✅/❌ | X missing paths frontmatter |
| Docs accuracy | ✅/❌ | X discrepancies |
| Config files | ✅/❌ | X missing/invalid |
| Build | ✅/❌ | pass/fail |

### Inventory
- Skills installed: X
- Agents configured: X
- Rules configured: X
- Plugins recommended: X

### Issues Found
| # | Severity | Category | Issue | Fix |
|---|----------|----------|-------|-----|
| 1 | 🔴 | Symlink | .claude/skills/foo broken | Re-create symlink |

### Recommendations
[Any suggested improvements]
```
