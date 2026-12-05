# Design

## Decisions

Use Node.js built-ins for maintenance scripts, without adding runtime dependencies.
Generate the index from topic folders and Markdown files sorted by name with
numeric ordering. Use the first level-one heading as a title, falling back to
the filename. Preserve README content outside the unique marker pair.

Provide `--check` for read-only index freshness validation. Index commands require
`src/` to exist: do not silently produce an empty index before migration.

The local-link checker supports ordinary inline Markdown links, images and
reference definitions. It skips fenced and inline code and checks filesystem
targets only. It is not a full Markdown parser: HTML, complex nested syntax,
anchor validity and external URLs are outside its scope.

Keep the skill guide agent-neutral until an AI tool is selected. It is a human
and agent workflow reference, not an installed OpenSpec CLI-generated skill.
OpenSpec manages change artifacts; npm scripts execute maintenance operations.

## Verification

After migration, generate the index twice to confirm idempotence; check index
freshness and local targets. Temporarily test a missing target and stale index,
then restore fixtures. Confirm content outside index markers remains unchanged.
Run formatting and lint checks separately to distinguish existing debt.
