---
name: knowledge-maintenance
description: Maintain knowledge notes, regenerate navigation and check local Markdown links through npm scripts.
---

# Knowledge maintenance

This is an agent-neutral workflow guide. Configure discovery separately for the
chosen AI tool; this path alone does not install or activate a skill.

## Preconditions

- Use Node.js 22 LTS or newer with npm dependencies installed.
- Read the relevant OpenSpec change and requirements before editing.
- Complete the `src/` migration before generating the index.
- Keep structural migration separate from content cleanup.

## Workflow

1. Choose the appropriate topic under `src/`.
2. Add or update Markdown notes following the root README writing conventions.
3. Run `npm run docs:index` to update only the marked README navigation.
4. Run `npm run docs:links` and `npm run docs:index:check`.
5. Run `npm run format:check` and `npm run lint:md` separately if diagnosing failures,
   or use `npm run check` for a fail-fast aggregate check.
6. Review the diff, report command outcomes and list checks not executed.
7. Update OpenSpec tasks only when implementation or verification actually occurred.

## Safety and boundaries

- Never execute example commands copied from notes, including deploy, destroy,
  installation, credential configuration or cloud operations.
- Do not read secret files or request credentials for document validation.
- Do not run repo-wide formatting merely to make a structural migration pass.
- The link checker validates supported local file targets, not external URLs,
  headings, HTML links or every Markdown syntax variant.
- OpenSpec describes changes; it does not automatically execute these scripts.
- Do not archive a change while required verification remains incomplete.
