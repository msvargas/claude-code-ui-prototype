# Tooling Reference

## Oxlint

Fast Rust-based linter for TypeScript and React. Configured in `oxlint.json`.

Key rules:
- `no-console: warn` — warns on console.log
- `no-debugger: error` — blocks debugger statements
- `typescript/no-explicit-any: warn` — discourages `any`

```bash
npx oxlint .              # Lint
npx oxlint --fix .        # Lint + auto-fix
```

## Stylelint

SCSS linter configured in `.stylelintrc.json` with `stylelint-config-standard-scss`.

Key rules:
- Max 3 nesting levels
- No ID selectors
- No `!important`
- camelCase class names (enforced by `selector-class-pattern`)
- No named colors

```bash
npx stylelint "app/**/*.scss"          # Lint
npx stylelint --fix "app/**/*.scss"    # Lint + auto-fix
```

## Lefthook

Git hooks manager. Configured in `lefthook.yml`.

- **pre-commit**: typecheck + oxlint + stylelint (parallel)
- **pre-push**: typecheck + full lint

Installs automatically via `postinstall` script. If missing:
```bash
npx lefthook install --force
```

## Claude Code Hooks

Project-specific hooks in `.claude/settings.json`:

| Hook | Trigger | What it does |
|------|---------|-------------|
| stylelint | PostToolUse (Write/Edit) | Auto-fix SCSS on save |
| oxlint | PostToolUse (Write/Edit) | Auto-fix TS/JS on save |
| console-warn | PostToolUse (Edit/Write) | Warn about console.log |
| design-quality | PostToolUse (Edit/Write) | Warn about hardcoded colors in SCSS |
| block-no-verify | PreToolUse (Bash) | Prevent --no-verify bypass |
| batch-typecheck | Stop | TypeScript check on session end |
