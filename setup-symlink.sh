#!/bin/bash
# setup-symlink.sh — Link lacaja-ai-kb to the current project as .kb/
#
# Usage (from any project repo root):
#   ./scripts/setup-symlink.sh
#   # or with custom KB path:
#   KB_HOME=~/my-custom-path ./scripts/setup-symlink.sh

set -euo pipefail

KB_DIR="${KB_HOME:-$HOME/kb/lacaja-ai-kb}"
LINK_NAME=".kb"

# Verify KB repo exists
if [ ! -d "$KB_DIR" ]; then
  echo "❌ KB repo not found at: $KB_DIR"
  echo ""
  echo "Clone it first:"
  echo "  git clone git@github.com:barvaz-engineering/lacaja-ai-kb.git $KB_DIR"
  echo ""
  echo "Or set KB_HOME to your custom path:"
  echo "  KB_HOME=/path/to/lacaja-ai-kb $0"
  exit 1
fi

# Verify we're in a project root (has a CLAUDE.md or package.json or go.mod)
if [ ! -f "CLAUDE.md" ] && [ ! -f "package.json" ] && [ ! -f "go.mod" ]; then
  echo "⚠️  No CLAUDE.md, package.json, or go.mod found."
  echo "   Are you in a project root directory?"
  read -p "   Continue anyway? [y/N] " -n 1 -r
  echo
  if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    exit 1
  fi
fi

# Create symlink (force overwrite if exists)
ln -sfn "$KB_DIR" "$LINK_NAME"

# Add .kb to .gitignore if not already there
if [ -f ".gitignore" ]; then
  if ! grep -qxF '.kb' .gitignore; then
    echo '.kb' >> .gitignore
    echo "✓ Added .kb to .gitignore"
  fi
else
  echo '.kb' > .gitignore
  echo "✓ Created .gitignore with .kb"
fi

echo "✓ Linked: $LINK_NAME → $KB_DIR"
echo ""
echo "Your CLAUDE.md can now use imports like:"
echo "  @.kb/architecture/02-frontend-stack.md"
echo "  @.kb/design/tokens.md"
echo "  @.kb/claude-code/instructions-app.md"
