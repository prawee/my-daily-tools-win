# Design

## Decisions

Use a Node.js built-in-only migration script so the same entry point works on
Windows and Unix without shell-specific move commands. Resolve paths relative
to the script rather than the caller's working directory.

Preflight all source and target directories before moving any folder. Preview
is the default; writes require `--apply`. Use directory renames to preserve note
contents and nested assets. Attempt rollback on ordinary operation errors;
process interruption or rollback failure still requires manual recovery.

Rewrite only root README topic-link prefixes. Internal sibling-topic links keep
their existing paths. Do not provide redirects for external inbound links.

## Verification

Review the move diff for unchanged contents. Verify all ten topic directories,
root README navigation and local link targets. Keep pre-existing Markdown lint
and formatting debt out of the structural change.

## Rollout

Run preview, inspect the working tree, apply migration, and verify links.
Do not archive this change until execution and review are complete.
