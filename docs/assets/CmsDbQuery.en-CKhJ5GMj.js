import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbQuery - Database Query Execution (Static)`}),`
`,c.jsx(t.h1,{id:`cmsdbquery-class`,children:`CmsDbQuery Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbQuery`}),` class is a `,c.jsx(t.strong,{children:`Primary Static Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for creating Drizzle PostgreSQL database instances and executing typed CRUD and aggregation queries with centralized `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` error handling.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Static Interface`}),` — executes `,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`execute`}),`, `,c.jsx(t.code,{children:`has`}),`, `,c.jsx(t.code,{children:`findOne`}),`, `,c.jsx(t.code,{children:`find`}),`, `,c.jsx(t.code,{children:`findByRelation`}),`, `,c.jsx(t.code,{children:`count`}),`, `,c.jsx(t.code,{children:`insert`}),`, `,c.jsx(t.code,{children:`update`}),`, and `,c.jsx(t.code,{children:`delete`}),` operations without manual class instantiation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Transaction-Ready Executor Support`}),` — accepts either a root `,c.jsx(t.code,{children:`CmsDb`}),` instance or a Drizzle transaction executor (`,c.jsx(t.code,{children:`CmsDbExecutor`}),`) across all query methods.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — wraps database and driver exceptions through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` using domain error codes (`,c.jsx(t.code,{children:`connection`}),`, `,c.jsx(t.code,{children:`query`}),`, `,c.jsx(t.code,{children:`read`}),`, `,c.jsx(t.code,{children:`count`}),`, `,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`update`}),`, `,c.jsx(t.code,{children:`delete`}),`) and a configurable `,c.jsx(t.code,{children:`errorGroup`}),` (defaulting to `,c.jsx(t.code,{children:`CMS_DB_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Empty-Condition Guards`}),` — `,c.jsx(t.code,{children:`has()`}),`, `,c.jsx(t.code,{children:`findOne()`}),`, `,c.jsx(t.code,{children:`update()`}),`, and `,c.jsx(t.code,{children:`delete()`}),` short-circuit safely without touching the database when `,c.jsx(t.code,{children:`whereCondition`}),` is `,c.jsx(t.code,{children:`undefined`}),`, preventing accidental full-table mutations or scans.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Update Payload Validation`}),` — `,c.jsx(t.code,{children:`update()`}),` skips execution and returns `,c.jsx(t.code,{children:`undefined`}),` when `,c.jsx(t.code,{children:`values`}),` is not a plain object or contains no defined own property values, while preserving valid falsy values (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deterministic Ordering & Pagination`}),` — `,c.jsx(t.code,{children:`find()`}),` normalizes `,c.jsx(t.code,{children:`orderBy`}),` via `,c.jsx(t.code,{children:`toOrderBy(table, options.orderBy)`}),` (defaulting to ascending `,c.jsx(t.code,{children:`table.id`}),`) and supports explicit `,c.jsx(t.code,{children:`limit`}),` and `,c.jsx(t.code,{children:`offset`}),` clauses, including `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`connection--execution`,children:`Connection & Execution`}),`
`,c.jsx(t.h4,{id:`cmsdbquerycreate`,children:c.jsx(t.code,{children:`CmsDbQuery.create`})}),`
`,c.jsxs(t.p,{children:[`Creates a `,c.jsx(t.code,{children:`postgres`}),` client from the provided PostgreSQL connection string and wraps it with Drizzle ORM bound to `,c.jsx(t.code,{children:`cmsSchema`}),`. Routes synchronous initialization errors through `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` with `,c.jsx(t.code,{children:`group: 'cms-db'`}),` and `,c.jsx(t.code,{children:`code: 'connection'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString: string`}),` — PostgreSQL connection URI.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsDb`}),` — Typed Drizzle PostgreSQL database instance with schema bindings.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const database = CmsDbQuery.create('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryexecute`,children:c.jsx(t.code,{children:`CmsDbQuery.execute`})}),`
`,c.jsxs(t.p,{children:[`Executes an asynchronous database callback (or `,c.jsx(t.code,{children:`PromiseLike`}),` thenable) and routes any thrown exception through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`. Existing `,c.jsx(t.code,{children:`ErrorCenterError`}),` instances are rethrown without double-wrapping.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => PromiseLike<TResult>`}),` — Async database operation callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string = 'query'`}),` — ErrorCenter error code reported on failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string = CMS_DB_ERROR_GROUP`}),` — ErrorCenter error group reported on failure (defaults to `,c.jsx(t.code,{children:`'cms-db'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TResult>`}),` — The resolved callback result.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const result = await CmsDbQuery.execute(
  () => database.select().from(permissions),
  'read',
  'cms-permission'
)
`})}),`
`,c.jsx(t.h3,{id:`read--aggregation-queries`,children:`Read & Aggregation Queries`}),`
`,c.jsx(t.h4,{id:`cmsdbqueryhas`,children:c.jsx(t.code,{children:`CmsDbQuery.has`})}),`
`,c.jsxs(t.p,{children:[`Checks whether at least one record matching a SQL predicate exists in the specified table. Projects only `,c.jsx(t.code,{children:`{ id: table.id }`}),` via `,c.jsx(t.code,{children:`findOne()`}),` and returns `,c.jsx(t.code,{children:`false`}),` without querying when `,c.jsx(t.code,{children:`whereCondition`}),` is `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema with a required `,c.jsx(t.code,{children:`id`}),` column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — SQL filter predicate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(t.code,{children:`'cms-db'`}),`, error code `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if a matching record exists, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const exists = await CmsDbQuery.has(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryfindone`,children:c.jsx(t.code,{children:`CmsDbQuery.findOne`})}),`
`,c.jsxs(t.p,{children:[`Finds a single record matching a SQL predicate in the specified table using `,c.jsx(t.code,{children:`.limit(1)`}),`. Returns `,c.jsx(t.code,{children:`undefined`}),` without querying when `,c.jsx(t.code,{children:`whereCondition`}),` is `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — SQL filter predicate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select?: SelectedFields`}),` — Optional Drizzle column projection map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(t.code,{children:`'cms-db'`}),`, error code `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TRecord | undefined>`}),` — Found record or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const record = await CmsDbQuery.findOne<CmsPermission>(
  database,
  permissions,
  eq(permissions.id, 10)
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryfind`,children:c.jsx(t.code,{children:`CmsDbQuery.find`})}),`
`,c.jsxs(t.p,{children:[`Queries multiple records matching an optional SQL predicate with optional column selection, ordering (`,c.jsx(t.code,{children:`toOrderBy`}),`), and `,c.jsx(t.code,{children:`limit`}),`/`,c.jsx(t.code,{children:`offset`}),` pagination.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition?: SQL`}),` — Optional SQL filter predicate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsDbFindOptions = {}`}),` — Projection (`,c.jsx(t.code,{children:`select`}),`), sorting (`,c.jsx(t.code,{children:`orderBy`}),`), and pagination (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`) options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(t.code,{children:`'cms-db'`}),`, error code `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TRecord[]>`}),` — List of matching records.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { desc, eq } from 'drizzle-orm'
import { CmsDbQuery, CmsSystemStatus, type CmsPermission } from '@dxtmisha/cms-api'

const list = await CmsDbQuery.find<CmsPermission>(
  database,
  permissions,
  eq(permissions.systemStatus, CmsSystemStatus.active),
  {
    orderBy: desc(permissions.id),
    limit: 20,
    offset: 0
  }
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryfindbyrelation`,children:c.jsx(t.code,{children:`CmsDbQuery.findByRelation`})}),`
`,c.jsxs(t.p,{children:[`Queries target table records linked to a source entity through a junction relation table (`,c.jsx(t.code,{children:`INNER JOIN`}),`), normalizing ordering via `,c.jsx(t.code,{children:`toOrderBy(options.targetTable, options.orderBy)`}),`. Returns an empty array without hitting the database when `,c.jsx(t.code,{children:`options.sourceId`}),` is not a valid positive integer.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsDbRelationFindOptions<TTargetTable>`}),` — Junction relation table, source/target join columns, `,c.jsx(t.code,{children:`sourceId`}),`, `,c.jsx(t.code,{children:`targetTable`}),`, and optional `,c.jsx(t.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(t.code,{children:`'cms-db'`}),`, error code `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TRecord[]>`}),` — List of related target table records (defaults to `,c.jsx(t.code,{children:`TTargetTable['$inferSelect']`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const assignedPermissions = await CmsDbQuery.findByRelation(
  database,
  {
    relationTable: rolePermissions,
    sourceColumn: rolePermissions.roleId,
    sourceId: 2,
    targetColumn: rolePermissions.permissionId,
    targetTable: permissions
  },
  'cms-role'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbquerycount`,children:c.jsx(t.code,{children:`CmsDbQuery.count`})}),`
`,c.jsxs(t.p,{children:[`Counts records matching an optional SQL predicate in the specified table. Returns `,c.jsx(t.code,{children:`0`}),` when the result set is empty.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition?: SQL`}),` — Optional SQL filter predicate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(t.code,{children:`'cms-db'`}),`, error code `,c.jsx(t.code,{children:`'count'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — Number of matching records.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, CmsSystemStatus } from '@dxtmisha/cms-api'

const total = await CmsDbQuery.count(
  database,
  permissions,
  eq(permissions.systemStatus, CmsSystemStatus.active)
)
`})}),`
`,c.jsx(t.h3,{id:`write-queries`,children:`Write Queries`}),`
`,c.jsx(t.h4,{id:`cmsdbqueryinsert`,children:c.jsx(t.code,{children:`CmsDbQuery.insert`})}),`
`,c.jsxs(t.p,{children:[`Inserts a new record into the specified table and returns the first inserted row via `,c.jsx(t.code,{children:`.returning()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Drizzle PostgreSQL table schema (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Column values to insert.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(t.code,{children:`'cms-db'`}),`, error code `,c.jsx(t.code,{children:`'create'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TRecord | undefined>`}),` — Inserted record or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const created = await CmsDbQuery.insert<CmsPermission, typeof permissions>(
  database,
  permissions,
  {
    code: 'posts:read',
    name: 'Read Posts'
  },
  'cms-permission'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryupdate`,children:c.jsx(t.code,{children:`CmsDbQuery.update`})}),`
`,c.jsxs(t.p,{children:[`Updates records matching a SQL predicate and returns the first updated row via `,c.jsx(t.code,{children:`.returning()`}),`. Returns `,c.jsx(t.code,{children:`undefined`}),` without executing a query if `,c.jsx(t.code,{children:`whereCondition`}),` is `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`values`}),` is not a plain object, or `,c.jsx(t.code,{children:`values`}),` contains no defined property values.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Drizzle PostgreSQL table schema (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — SQL filter predicate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Partial column values to set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(t.code,{children:`'cms-db'`}),`, error code `,c.jsx(t.code,{children:`'update'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TRecord | undefined>`}),` — Updated record or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const updated = await CmsDbQuery.update<CmsPermission, typeof permissions>(
  database,
  permissions,
  eq(permissions.id, 10),
  { name: 'Updated Permission Name' },
  'cms-permission'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbquerydelete`,children:c.jsx(t.code,{children:`CmsDbQuery.delete`})}),`
`,c.jsxs(t.p,{children:[`Deletes records matching a SQL predicate in the specified table and returns whether at least one row was removed. Returns `,c.jsx(t.code,{children:`false`}),` without querying when `,c.jsx(t.code,{children:`whereCondition`}),` is `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — SQL filter predicate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(t.code,{children:`'cms-db'`}),`, error code `,c.jsx(t.code,{children:`'delete'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if at least one record was deleted, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const deleted = await CmsDbQuery.delete(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsdbfindoptions`,children:`CmsDbFindOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select?: SelectedFields`}),` — Optional selected columns projection map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — SQL order-by expression or list; defaults to ascending table `,c.jsx(t.code,{children:`id`}),` when omitted or empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — Maximum number of records to return.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`offset?: number`}),` — Number of records to skip.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbrelationfindoptions`,children:`CmsDbRelationFindOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relationTable: PgTable`}),` — Junction relation table schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceColumn: PgColumn`}),` — Source identifier column on the junction table.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceId: number`}),` — Source entity identifier value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — Target identifier column on the junction table.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetTable: TTargetTable`}),` — Target table schema (`,c.jsx(t.code,{children:`TTargetTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Optional SQL order-by expression or list; defaults to ascending target table `,c.jsx(t.code,{children:`id`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbexecutor`,children:`CmsDbExecutor`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDb | Parameters<Parameters<CmsDb['transaction']>[0]>[0]`}),` — Accepts either a root Drizzle `,c.jsx(t.code,{children:`CmsDb`}),` instance or a transaction executor inside `,c.jsx(t.code,{children:`database.transaction(...)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — Required primary identifier column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — Required system record status column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — Optional creation timestamp column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — Optional last update timestamp column.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`error-handling-architecture`,children:`Error Handling Architecture`}),`
`,c.jsxs(t.p,{children:[`Every database operation in `,c.jsx(t.code,{children:`CmsDbQuery`}),` is routed through `,c.jsx(t.code,{children:`CmsDbQuery.execute()`}),` (or `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` in `,c.jsx(t.code,{children:`create()`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default Group`}),`: `,c.jsx(t.code,{children:`CMS_DB_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-db'`}),`), overridable via the `,c.jsx(t.code,{children:`errorGroup`}),` parameter on entity-specific calls (e.g. `,c.jsx(t.code,{children:`'cms-permission'`}),`, `,c.jsx(t.code,{children:`'cms-role'`}),`, `,c.jsx(t.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standard Error Codes`}),`: `,c.jsx(t.code,{children:`'connection'`}),` (`,c.jsx(t.code,{children:`create`}),`), `,c.jsx(t.code,{children:`'query'`}),` (`,c.jsx(t.code,{children:`execute`}),` default), `,c.jsx(t.code,{children:`'read'`}),` (`,c.jsx(t.code,{children:`has`}),`, `,c.jsx(t.code,{children:`findOne`}),`, `,c.jsx(t.code,{children:`find`}),`, `,c.jsx(t.code,{children:`findByRelation`}),`), `,c.jsx(t.code,{children:`'count'`}),` (`,c.jsx(t.code,{children:`count`}),`), `,c.jsx(t.code,{children:`'create'`}),` (`,c.jsx(t.code,{children:`insert`}),`), `,c.jsx(t.code,{children:`'update'`}),` (`,c.jsx(t.code,{children:`update`}),`), `,c.jsx(t.code,{children:`'delete'`}),` (`,c.jsx(t.code,{children:`delete`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Original Cause Preservation`}),`: Raw database driver errors are attached via the standard `,c.jsx(t.code,{children:`Error.cause`}),` chain while existing `,c.jsx(t.code,{children:`ErrorCenterError`}),` instances pass through without duplicate reporting.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};