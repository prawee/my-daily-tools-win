# Tasks

## 1. Implementation

- [x] Add marker-bounded index generator and read-only freshness check.
- [x] Add local Markdown link target checker.
- [x] Add npm entry points and agent-neutral skill guide.
- [x] Document migration sequence, syntax limitations and existing lint debt.

## 2. Verification after migration

- [ ] Confirm `restructure-knowledge` migration is complete.
- [ ] Run `npm run docs:index` twice and confirm the second run changes nothing.
- [ ] Confirm README outside the marker region is unchanged.
- [ ] Run `npm run docs:links` and `npm run docs:index:check`.
- [ ] Test a missing local target and stale index, then restore test changes.
- [ ] Run `npm run check` and distinguish existing format/lint debt from regressions.

## 3. Tool integration

- [ ] Select an AI tool and configure skill discovery using its supported mechanism.
- [ ] Validate changes using the selected OpenSpec CLI version.
- [ ] Review and archive only after verification.

No shell commands or runtime tests were executed in the editor session.
