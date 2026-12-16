# CMS Database, Schema & Query Rules

Guidelines for working with PostgreSQL, Drizzle ORM schemas, repository classes, and database seeding in `@dxtmisha/cms-api`.

---

## 1. Connection & Lifecycle (`CmsDbInstance` / `useCmsDb`)

- **NEVER** instantiate `drizzle(...)` or `postgres(...)` directly inside endpoint handlers.
- Always obtain the database client through `CmsDbInstance` or `useCmsDb(databaseInstance)`.
- Bootstrap the database and default records on server startup via `initCms(options)`.

---

## 2. Schema Conventions (`src/media/schema/`)

All PostgreSQL tables must use the standard column builders from `src/functions/schema/`:
- `getCmsBaseColumns()` — adds `id`, `systemStatus`, `createdAt`, `updatedAt`.
- `getCmsBasicInfoColumns()` — adds `name`, `description`.
- `getCmsCodeColumn()` — adds unique `code` identifier.
- `getCmsMetadataColumn<T>()` — adds typed JSONB `metadata` column.
- `getCmsCreatedOriginColumn()` — adds `createdOriginId` foreign key.

---

## 3. Repository & Query Layer (`CmsDbQuery` / `CmsDbAbstract`)

- Use `CmsDbQuery` and `CmsDbRelation` for querying, pagination, sorting (`toOrderBy`), search (`escapeCmsSearchPattern`), and junction-table relations.
- Extend the abstract hierarchy instead of duplicating SQL logic:
  - **Item operations**: `CmsDbItemAbstract`, `CmsDbCodeAbstract`, `CmsDbBasicInfoAbstract`, `CmsDbCreatedOriginAbstract`, `CmsDbSystemStatusAbstract`, `CmsDbTimestampAbstract`, `CmsDbValuesAbstract`.
  - **List operations**: `CmsDbListAbstract`, `CmsDbListLimitAbstract`, `CmsDbListOrderAbstract`, `CmsDbListSearchAbstract`, `CmsDbListSelectAbstract`, `CmsDbListSystemStatusAbstract`, `CmsDbListWhereAbstract`, `CmsDbListCreatedOriginAbstract`.
- Use `*Item` and `*Manager` classes (`CmsUserManager`, `CmsRoleManager`, `CmsPermissionManager`, `CmsCreatedOriginManager`, `CmsSessionManager`) for entity CRUD.

---

## 4. Idempotent Seeding (`src/functions/seed/`)

- All seeders (`seedCmsDatabase`, `seedCmsCreatedOrigins`, `seedCmsPermissions`, `seedCmsRoles`, `seedCmsAdminUser`) must remain idempotent.
- Use `seedCmsByCode` and `seedCmsRelationByCode` when adding new default system records.
