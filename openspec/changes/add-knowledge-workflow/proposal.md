# Add knowledge maintenance workflow

## Why

Maintainers and AI agents need the same reproducible entry points for navigation
and document validation after knowledge moves to `src/`.

## What Changes

- Generate the README index from `src/` only inside explicit markers.
- Check local Markdown link targets without running note commands or HTTP requests.
- Provide an agent-neutral skill guide and an aggregate npm check.
- Keep the original formatting and lint commands, including existing debt.

## Capabilities

### New Capabilities

- `knowledge-maintenance`: Reproducible index and local-link checks.

### Modified Capabilities

None.

## Impact

Depends on completion of the `restructure-knowledge` migration.
Generated navigation replaces the manually curated topic order and includes all
Markdown notes. Skill discovery must be configured for the selected AI tool;
placing a guide in `skills/` alone does not guarantee automatic discovery.
