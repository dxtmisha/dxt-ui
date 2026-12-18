---
name: cms-postgresql-drizzle-schemas-and-database-queries
description: Bootstrap PostgreSQL/Drizzle via initCms and useCmsDb, define tables with getCms*Columns, query with CmsDbQuery and *Item/*Manager repositories, and run idempotent seeders in @dxtmisha/cms-api. Use when adding schemas, repositories, database queries, or seeders.
---

# CMS Database, Schemas & Queries (`initCms`, `useCmsDb`, `CmsDbQuery`)

Practical guide for bootstrapping PostgreSQL/Drizzle, defining schemas, querying repositories, and writing idempotent seeders in `@dxtmisha/cms-api`.

> Never instantiate `drizzle(...)` or `postgres(...)` directly inside endpoint handlers — always use `CmsDbInstance`, `useCmsDb()`, or `initCms()`.

---

## 1. Bootstrap & Connection Lifecycle (`initCms` & `useCmsDb`)

Call `initCms()` once on server startup to configure infrastructure and seed default records idempotently:

```typescript
import { initCms, useCmsDb } from '@dxtmisha/cms-api'

// 1. Bootstrap infrastructure + run idempotent database seeding
const seedResult = await initCms({
  connectionString: process.env.DATABASE_URL
})

// 2. Access the shared CmsDbInstance or Drizzle client
const { cmsDbInstance, getCmsDb, closeCmsDb } = useCmsDb()
const db = getCmsDb()

// 3. Close pool cleanly on server shutdown
await closeCmsDb()
```

---

## 2. Schema Conventions (`getCms*Columns`)

Build all PostgreSQL tables using the standard column helpers so `id`, `systemStatus`, timestamps, `code`, and `createdOrigin` stay consistent:

```typescript
import { pgTable } from 'drizzle-orm/pg-core'
import {
  getCmsBaseColumns,
  getCmsBasicInfoColumns,
  getCmsCodeColumn,
  getCmsCreatedOriginColumn,
  getCmsMetadataColumn
} from '@dxtmisha/cms-api'

export interface ArticleMetadata {
  featured?: boolean
}

export const articles = pgTable('articles', {
  ...getCmsBaseColumns(), // id, systemStatus, createdAt, updatedAt
  ...getCmsBasicInfoColumns(), // name, description
  ...getCmsCodeColumn(), // unique code
  ...getCmsCreatedOriginColumn(), // createdOrigin FK -> created_origins.code
  ...getCmsMetadataColumn<ArticleMetadata>() // typed JSONB metadata
})
```

---

## 3. Repository & Query Layer (`CmsDbQuery`, `*Item`, `*Manager`)

Use `*Item` and `*Manager` classes for entity CRUD, or extend `CmsDbItemAbstract` / `CmsDbList*Abstract` and `CmsDbQuery` for custom tables:

```typescript
import { eq } from 'drizzle-orm'
import {
  CmsDbQuery,
  CmsRoleItem,
  CmsRoleManager,
  escapeCmsSearchPattern,
  useCmsDb
} from '@dxtmisha/cms-api'

// 1. Use built-in Item / Manager classes
const roleItem = new CmsRoleItem()
await roleItem.loadByCode('admin')
const roleJson = await roleItem.toJSON()

const roleManager = new CmsRoleManager()
const page = await roleManager
  .setSearch('admin')
  .setPage(1, 20)
  .toJSONList()

// 2. Use CmsDbQuery for safe low-level checks
const db = useCmsDb().getCmsDb()
const exists = await CmsDbQuery.has(db, articles, eq(articles.code, 'welcome'))
const safePattern = escapeCmsSearchPattern('100%_off') // Escapes %, _, \
```

- **Abstract hierarchy**: Extend `CmsDbItemAbstract` (`CmsDbCodeAbstract`, `CmsDbBasicInfoAbstract`, `CmsDbCreatedOriginAbstract`, `CmsDbSystemStatusAbstract`, `CmsDbTimestampAbstract`, `CmsDbValuesAbstract`) and `CmsDbListAbstract` (`CmsDbListLimitAbstract`, `CmsDbListOrderAbstract`, `CmsDbListSearchAbstract`, `CmsDbListSelectAbstract`, `CmsDbListSystemStatusAbstract`, `CmsDbListWhereAbstract`, `CmsDbListCreatedOriginAbstract`) instead of duplicating SQL.

---

## 4. Idempotent Seeding (`seedCmsByCode` & `seedCmsRelationByCode`)

Keep all seeders idempotent so `seedCmsDatabase()` can run safely on every startup:

```typescript
import {
  seedCmsByCode,
  seedCmsRelationByCode,
  useCmsDb
} from '@dxtmisha/cms-api'

const db = useCmsDb().getCmsDb()

// 1. Insert default records idempotently by unique code and fetch persisted rows
const persistedRoles = await seedCmsByCode(db, rolesTable, [
  { code: 'editor', name: 'Editor', description: 'Can edit content' }
])

// 2. Link source IDs to target records by code through a junction table
const editorRole = persistedRoles.find(role => role.code === 'editor')
if (editorRole) {
  await seedCmsRelationByCode(db, {
    relationTable: rolePermissionsTable,
    sourceColumn: rolePermissionsTable.roleId,
    targetColumn: rolePermissionsTable.permissionId,
    targetTable: permissionsTable,
    links: [
      { sourceId: editorRole.id, targetCodes: ['articles:read', 'articles:write'] }
    ]
  })
}
```
