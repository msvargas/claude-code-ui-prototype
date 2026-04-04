# Contributing

## Development Setup

```bash
npm install          # Installs deps + lefthook git hooks
npm run dev          # Dev server at http://localhost:6173
```

## Branch Naming

Follow gitflow conventions:

| Prefix | Purpose | Example |
|--------|---------|---------|
| `feature/` | New feature or component | `feature/dashboard-component` |
| `fix/` | Bug fix | `fix/sidebar-overflow` |
| `docs/` | Documentation | `docs/update-readme` |
| `refactor/` | Code refactoring | `refactor/extract-tokens` |
| `chore/` | Tooling, deps, config | `chore/update-oxlint` |

## Git Workflow

1. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feature/my-feature main
   ```

2. **Use worktrees for parallel work** (recommended):
   ```bash
   # Claude Code: use the /worktree command
   # Manual: git worktree add ../ui-prototype-feat-X -b feature/X
   ```

3. **Commit with conventional commits**:
   ```
   feat: add dashboard component
   fix: resolve sidebar overflow on mobile
   docs: update contributing guide
   refactor: extract color tokens from SCSS
   ```

4. **Push and create a PR** targeting `main`:
   ```bash
   git push -u origin feature/my-feature
   gh pr create --base main
   ```

## Pre-commit Hooks

Lefthook runs automatically on commit:
- **typecheck** — `react-router typegen && tsc --noEmit`
- **oxlint** — lint + auto-fix TypeScript/React files
- **stylelint** — lint + auto-fix SCSS files

On push:
- Full `npm run typecheck`
- Full `npm run lint`

**Never use `--no-verify`** — it's blocked by Claude Code hooks.

## Validation

Before requesting review:

```bash
npm run validate     # typecheck + lint (must pass)
npm run build        # production build (must pass)
```

## Adding Components

See the [README](README.md#adding-a-new-prototype) for how to add prototypes and components to either layout.

## Design Workflow

Follow the agent workflow documented in [AGENTS.md](AGENTS.md):

1. `@design-advisor` — before building
2. Build the component
3. `@design-reviewer` — evaluate quality
4. `@design-polisher` — fix refinements
5. `@accessibility-hardener` — WCAG + edge cases

## Worktrees

For parallel feature development, use git worktrees:

```bash
# Create a worktree for a new feature
git worktree add ../ui-prototype-dashboard -b feature/dashboard

# List active worktrees
git worktree list

# Remove when done
git worktree remove ../ui-prototype-dashboard
```

In Claude Code, use the `/worktree` command for managed worktree sessions.
