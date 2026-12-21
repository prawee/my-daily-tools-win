# knowledge-layout Specification

## Purpose

จัดเก็บโน้ตความรู้ตามหมวดใต้ src/ และรักษาลิงก์ให้ใช้งานได้หลังย้ายโครงสร้าง

## Requirements

### Requirement: Topics live under src

The repository SHALL store the aws, aws-cdk, bash, choco, docker, git, nano,
prisma, scoop and serverless knowledge folders beneath `src/` without changing
note contents during migration.

#### Scenario: Preview migration

- **WHEN** a maintainer runs `npm run docs:migrate`
- **THEN** the script lists planned moves without modifying any files

#### Scenario: Apply migration

- **WHEN** a maintainer runs `npm run docs:migrate -- --apply` on the original layout
- **THEN** all ten folders move to `src/` and root README topic links are updated

#### Scenario: Conflicting layout

- **WHEN** a source folder is missing or a target already exists in a partial migration
- **THEN** migration fails before moving any folder

#### Scenario: Migration already completed

- **WHEN** all source folders are absent and all target folders exist
- **THEN** migration reports completion without moving files again

### Requirement: Navigation remains usable

Local Markdown links SHALL resolve after migration. Verification SHALL NOT execute
any command examples contained in the knowledge notes.

#### Scenario: Review migrated links

- **WHEN** the migration is reviewed
- **THEN** local link targets are checked and unresolved links are reported
