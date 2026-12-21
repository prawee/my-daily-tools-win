# Tasks

## 1. Implementation

- [x] Add marker-bounded index generator and read-only freshness check.
- [x] Add local Markdown link target checker.
- [x] Add npm entry points and agent-neutral skill guide.
- [x] Document migration sequence, syntax limitations and existing lint debt.

## 2. Verification after migration

- [x] Confirm `restructure-knowledge` migration is complete.
- [ ] Run `npm run docs:index` twice and confirm the second run changes nothing.
- [ ] Confirm README outside the marker region is unchanged.
- [ ] Run `npm run docs:links` and `npm run docs:index:check`.
- [ ] Test a missing local target and stale index, then restore test changes.
- [ ] Run `npm run check` and distinguish existing format/lint debt from regressions.

## 3. Tool integration

- [x] Select an AI tool and configure skill discovery using its supported mechanism.
- [x] Validate changes using the selected OpenSpec CLI version.
- [ ] Review and archive only after verification.

## Verified state

- Migration is complete: all ten topic folders are under `src/` and absent from root.
- `skills/knowledge-maintenance/SKILL.md` exists as the agent-neutral guide.
  A copy is installed at `.agents/skills/knowledge-maintenance/SKILL.md`.
  Mittr Code successfully loaded `knowledge-maintenance` by name via `load_skill`.
- README lists all 34 Scoop notes after adding the four missing entries.
  The npm freshness and link checks still need a post-edit run.
- `openspec validate --all --strict` passed.
- `npm run docs:links` passed with zero failures (run by maintainer).
