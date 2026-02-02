# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

CLI tool that installs curated configurations for Claude Code and Cursor. Users run `npx agent-configs` to browse and install commands, skills, rules, agents, hooks, and bundles.

## Commands

```bash
# Run the CLI interactively
node cli.js

# Install dependencies
pnpm install
```

No build step or tests exist in this project.

## Architecture

**Data-driven design**: `configs.json` is the central registry that defines all configuration items. The CLI (`cli.js`) reads this registry and installs items to the appropriate platform directories.

### Key Files

- `cli.js` - Single-file CLI using `@inquirer/prompts`. Contains all installation logic including path resolution, file copying, and JSON merging.
- `configs.json` - Registry defining categories, items, platform targets, and presets.

### Configuration Categories

| Category | Source Directory | Description |
|----------|-----------------|-------------|
| Commands | `commands/*.md` | Slash commands (e.g., `/plan`, `/tdd`) |
| Skills | `skills/*/` | Directory-based workflows with references |
| Rules | `rules/*.md` | Cursor-only coding standards |
| Agents | `agents/*.md` | Specialized AI role definitions |
| Bundles | `bundles/*/` | Grouped configurations (may include hooks) |

**Note**: Hooks are provided through bundles (e.g., `review-bundle`, `docs-bundle`) rather than as a standalone category. They are merged into existing JSON files (`settings.json` for Claude Code, `hooks.json` for Cursor) rather than overwritten.

### Bundle Types

1. **Reference bundles** - Defined via `includes` array in `configs.json`, references other items
2. **File bundles** - Have `hasFiles: true`, contain platform subdirectories (`.claude/`, `.cursor/`) copied directly

### Installation Targets

The CLI maps categories to platform-specific paths:
- Claude Code: `~/.claude/` (global) or `.claude/` (project)
- Cursor: `~/.cursor/` (global) or `.cursor/` (project)

Rules are Cursor-only. Hooks are provided through bundles and merged into existing JSON files (`settings.json` for Claude Code, `hooks.json` for Cursor) rather than overwritten.

## Adding New Configurations

1. Create the content file in the appropriate directory (`commands/`, `skills/`, etc.)
2. Register it in `configs.json` under the matching category's `items` array
3. For bundles, either create a directory with platform subdirectories or define an `includes` array referencing existing items
