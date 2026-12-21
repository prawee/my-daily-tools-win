# knowledge-maintenance Specification

## Purpose

Provide shared, repeatable npm entry points for maintaining the knowledge
repository: generate the README index from `src/` within bounded markers, and
check local Markdown link targets without running commands from documents or
requesting external URLs.

## Requirements

### Requirement: Generated navigation is bounded

The index generator SHALL read Markdown notes under `src/` and update only the
unique knowledge-index marker region in the root README.

#### Scenario: Generate navigation

- **WHEN** `npm run docs:index` runs after migration
- **THEN** notes are listed by topic and filename with local links and heading-based titles
- **AND** README content outside the markers remains unchanged

#### Scenario: Stale navigation

- **WHEN** `npm run docs:index:check` detects a difference
- **THEN** it exits unsuccessfully without writing files

### Requirement: Link validation is safe

The checker SHALL inspect local Markdown link targets without running commands
from documents or requesting external URLs. It SHALL report its syntax limits.

#### Scenario: Missing local target

- **WHEN** `npm run docs:links` encounters a supported link to a missing local file
- **THEN** it reports the document location and exits unsuccessfully

### Requirement: Shared maintenance entry points

The repository SHALL expose format, lint, link and index checks through npm.
The skill guide SHALL describe those entry points without depending on automatic
skill discovery by any particular AI tool.

#### Scenario: Maintain knowledge

- **WHEN** a maintainer or agent adds a note
- **THEN** the workflow calls for index generation and checks with explicit result reporting
