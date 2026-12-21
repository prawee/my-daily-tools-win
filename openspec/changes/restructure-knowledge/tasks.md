# Tasks

## 1. Preparation

- [x] Inventory topic folders and review relative Markdown links.
- [x] Add preview-first migration script and npm entry point.
- [x] Run migration preview and review the plan.

## 2. Migration

- [x] Run `npm run docs:migrate -- --apply`.
- [x] Confirm all ten folders are beneath `src/` and absent from root.
- [x] Review version-control diff to confirm note contents are unchanged.
- [x] Run `npm run docs:links` and resolve migration-related broken links.

## 3. Completion

- [x] Validate this change with the team's chosen OpenSpec CLI version.
- [ ] Review and archive the change only after migration verification.

## Verified state

- All ten topic folders (aws, aws-cdk, bash, choco, docker, git, nano, prisma,
  scoop, serverless) exist under `src/` and are absent from the repository root.
- Root README topic links point to `src/` and the generated index is in place.
- `openspec validate --specs` and `openspec validate --all --strict` passed.
- `npm run docs:links` passed with zero failures (run by maintainer).
