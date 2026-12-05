# Restructure knowledge folders

## Why

Knowledge folders currently share the repository root with maintenance tooling.
Move them into `src/` without rewriting notes so structural changes remain reviewable.

## What Changes

- Move the ten existing topic folders into `src/`, preserving all contents.
- Update root README links to the new locations.
- Provide a preview-first migration script that refuses ambiguous layouts.
- Keep formatting cleanup and ongoing automation in a separate change.

## Capabilities

### New Capabilities

- `knowledge-layout`: Store topic folders under `src/` and preserve navigation.

### Modified Capabilities

None.

## Impact

Existing external links to root-level notes will change; no redirects are provided.
Internal sibling-topic links retain their relative layout.
The migration script uses only Node.js built-ins and does not run note examples.
