import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbQuery - Database Query Execution (Static)`}),`
`,c.jsx(n.h1,{id:`cmsdbquery-class`,children:`CmsDbQuery Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbQuery`}),` class is a `,c.jsx(n.strong,{children:`Primary Static Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for creating Drizzle PostgreSQL database instances and executing typed CRUD and aggregation queries with centralized `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` error handling.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Static Interface`}),` — executes `,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`execute`}),`, `,c.jsx(n.code,{children:`has`}),`, `,c.jsx(n.code,{children:`findOne`}),`, `,c.jsx(n.code,{children:`find`}),`, `,c.jsx(n.code,{children:`findByRelation`}),`, `,c.jsx(n.code,{children:`count`}),`, `,c.jsx(n.code,{children:`insert`}),`, `,c.jsx(n.code,{children:`update`}),`, and `,c.jsx(n.code,{children:`delete`}),` operations without manual class instantiation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Transaction-Ready Executor Support`}),` — accepts either a root `,c.jsx(n.code,{children:`CmsDb`}),` instance or a Drizzle transaction executor (`,c.jsx(n.code,{children:`CmsDbExecutor`}),`) across all query methods.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — wraps database and driver exceptions through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` using domain error codes (`,c.jsx(n.code,{children:`connection`}),`, `,c.jsx(n.code,{children:`query`}),`, `,c.jsx(n.code,{children:`read`}),`, `,c.jsx(n.code,{children:`count`}),`, `,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`update`}),`, `,c.jsx(n.code,{children:`delete`}),`) and a configurable `,c.jsx(n.code,{children:`errorGroup`}),` (defaulting to `,c.jsx(n.code,{children:`CMS_DB_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Empty-Condition Guards`}),` — `,c.jsx(n.code,{children:`has()`}),`, `,c.jsx(n.code,{children:`findOne()`}),`, `,c.jsx(n.code,{children:`update()`}),`, and `,c.jsx(n.code,{children:`delete()`}),` short-circuit safely without touching the database when `,c.jsx(n.code,{children:`whereCondition`}),` is `,c.jsx(n.code,{children:`undefined`}),`, preventing accidental full-table mutations or scans.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Update Payload Validation`}),` — `,c.jsx(n.code,{children:`update()`}),` skips execution and returns `,c.jsx(n.code,{children:`undefined`}),` when `,c.jsx(n.code,{children:`values`}),` is not a plain object or contains no defined own property values, while preserving valid falsy values (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deterministic Ordering & Pagination`}),` — `,c.jsx(n.code,{children:`find()`}),` normalizes `,c.jsx(n.code,{children:`orderBy`}),` via `,c.jsx(n.code,{children:`toOrderBy(table, options.orderBy)`}),` (defaulting to ascending `,c.jsx(n.code,{children:`table.id`}),`) and supports explicit `,c.jsx(n.code,{children:`limit`}),` and `,c.jsx(n.code,{children:`offset`}),` clauses, including `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`connection--execution`,children:`Connection & Execution`}),`
`,c.jsx(n.h4,{id:`cmsdbquerycreate`,children:c.jsx(n.code,{children:`CmsDbQuery.create`})}),`
`,c.jsxs(n.p,{children:[`Creates a `,c.jsx(n.code,{children:`postgres`}),` client from the provided PostgreSQL connection string and wraps it with Drizzle ORM bound to `,c.jsx(n.code,{children:`cmsSchema`}),`. Routes synchronous initialization errors through `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` with `,c.jsx(n.code,{children:`group: 'cms-db'`}),` and `,c.jsx(n.code,{children:`code: 'connection'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString: string`}),` — PostgreSQL connection URI.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsDb`}),` — Typed Drizzle PostgreSQL database instance with schema bindings.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const database = CmsDbQuery.create('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(n.h4,{id:`cmsdbqueryexecute`,children:c.jsx(n.code,{children:`CmsDbQuery.execute`})}),`
`,c.jsxs(n.p,{children:[`Executes an asynchronous database callback (or `,c.jsx(n.code,{children:`PromiseLike`}),` thenable) and routes any thrown exception through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),`. Existing `,c.jsx(n.code,{children:`ErrorCenterError`}),` instances are rethrown without double-wrapping.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => PromiseLike<TResult>`}),` — Async database operation callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = 'query'`}),` — ErrorCenter error code reported on failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string = CMS_DB_ERROR_GROUP`}),` — ErrorCenter error group reported on failure (defaults to `,c.jsx(n.code,{children:`'cms-db'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TResult>`}),` — The resolved callback result.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const result = await CmsDbQuery.execute(
  () => database.select().from(permissions),
  'read',
  'cms-permission'
)
`})}),`
`,c.jsx(n.h3,{id:`read--aggregation-queries`,children:`Read & Aggregation Queries`}),`
`,c.jsx(n.h4,{id:`cmsdbqueryhas`,children:c.jsx(n.code,{children:`CmsDbQuery.has`})}),`
`,c.jsxs(n.p,{children:[`Checks whether at least one record matching a SQL predicate exists in the specified table. Projects only `,c.jsx(n.code,{children:`{ id: table.id }`}),` via `,c.jsx(n.code,{children:`findOne()`}),` and returns `,c.jsx(n.code,{children:`false`}),` without querying when `,c.jsx(n.code,{children:`whereCondition`}),` is `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema with a required `,c.jsx(n.code,{children:`id`}),` column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition: SQL | undefined`}),` — SQL filter predicate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(n.code,{children:`'cms-db'`}),`, error code `,c.jsx(n.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if a matching record exists, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const exists = await CmsDbQuery.has(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(n.h4,{id:`cmsdbqueryfindone`,children:c.jsx(n.code,{children:`CmsDbQuery.findOne`})}),`
`,c.jsxs(n.p,{children:[`Finds a single record matching a SQL predicate in the specified table using `,c.jsx(n.code,{children:`.limit(1)`}),`. Returns `,c.jsx(n.code,{children:`undefined`}),` without querying when `,c.jsx(n.code,{children:`whereCondition`}),` is `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition: SQL | undefined`}),` — SQL filter predicate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`select?: SelectedFields`}),` — Optional Drizzle column projection map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(n.code,{children:`'cms-db'`}),`, error code `,c.jsx(n.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TRecord | undefined>`}),` — Found record or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const record = await CmsDbQuery.findOne<CmsPermission>(
  database,
  permissions,
  eq(permissions.id, 10)
)
`})}),`
`,c.jsx(n.h4,{id:`cmsdbqueryfind`,children:c.jsx(n.code,{children:`CmsDbQuery.find`})}),`
`,c.jsxs(n.p,{children:[`Queries multiple records matching an optional SQL predicate with optional column selection, ordering (`,c.jsx(n.code,{children:`toOrderBy`}),`), and `,c.jsx(n.code,{children:`limit`}),`/`,c.jsx(n.code,{children:`offset`}),` pagination.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition?: SQL`}),` — Optional SQL filter predicate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbFindOptions = {}`}),` — Projection (`,c.jsx(n.code,{children:`select`}),`), sorting (`,c.jsx(n.code,{children:`orderBy`}),`), and pagination (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`) options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(n.code,{children:`'cms-db'`}),`, error code `,c.jsx(n.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TRecord[]>`}),` — List of matching records.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { desc, eq } from 'drizzle-orm'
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
`,c.jsx(n.h4,{id:`cmsdbqueryfindbyrelation`,children:c.jsx(n.code,{children:`CmsDbQuery.findByRelation`})}),`
`,c.jsxs(n.p,{children:[`Queries target table records linked to a source entity through a junction relation table (`,c.jsx(n.code,{children:`INNER JOIN`}),`), normalizing ordering via `,c.jsx(n.code,{children:`toOrderBy(options.targetTable, options.orderBy)`}),`. Returns an empty array without hitting the database when `,c.jsx(n.code,{children:`options.sourceId`}),` is not a valid positive integer.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbRelationFindOptions<TTargetTable>`}),` — Junction relation table, source/target join columns, `,c.jsx(n.code,{children:`sourceId`}),`, `,c.jsx(n.code,{children:`targetTable`}),`, and optional `,c.jsx(n.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(n.code,{children:`'cms-db'`}),`, error code `,c.jsx(n.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TRecord[]>`}),` — List of related target table records (defaults to `,c.jsx(n.code,{children:`TTargetTable['$inferSelect']`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h4,{id:`cmsdbquerycount`,children:c.jsx(n.code,{children:`CmsDbQuery.count`})}),`
`,c.jsxs(n.p,{children:[`Counts records matching an optional SQL predicate in the specified table. Returns `,c.jsx(n.code,{children:`0`}),` when the result set is empty.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition?: SQL`}),` — Optional SQL filter predicate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(n.code,{children:`'cms-db'`}),`, error code `,c.jsx(n.code,{children:`'count'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — Number of matching records.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, CmsSystemStatus } from '@dxtmisha/cms-api'

const total = await CmsDbQuery.count(
  database,
  permissions,
  eq(permissions.systemStatus, CmsSystemStatus.active)
)
`})}),`
`,c.jsx(n.h3,{id:`write-queries`,children:`Write Queries`}),`
`,c.jsx(n.h4,{id:`cmsdbqueryinsert`,children:c.jsx(n.code,{children:`CmsDbQuery.insert`})}),`
`,c.jsxs(n.p,{children:[`Inserts a new record into the specified table and returns the first inserted row via `,c.jsx(n.code,{children:`.returning()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — Drizzle PostgreSQL table schema (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Column values to insert.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(n.code,{children:`'cms-db'`}),`, error code `,c.jsx(n.code,{children:`'create'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TRecord | undefined>`}),` — Inserted record or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h4,{id:`cmsdbqueryupdate`,children:c.jsx(n.code,{children:`CmsDbQuery.update`})}),`
`,c.jsxs(n.p,{children:[`Updates records matching a SQL predicate and returns the first updated row via `,c.jsx(n.code,{children:`.returning()`}),`. Returns `,c.jsx(n.code,{children:`undefined`}),` without executing a query if `,c.jsx(n.code,{children:`whereCondition`}),` is `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`values`}),` is not a plain object, or `,c.jsx(n.code,{children:`values`}),` contains no defined property values.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — Drizzle PostgreSQL table schema (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition: SQL | undefined`}),` — SQL filter predicate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Partial column values to set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(n.code,{children:`'cms-db'`}),`, error code `,c.jsx(n.code,{children:`'update'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TRecord | undefined>`}),` — Updated record or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const updated = await CmsDbQuery.update<CmsPermission, typeof permissions>(
  database,
  permissions,
  eq(permissions.id, 10),
  { name: 'Updated Permission Name' },
  'cms-permission'
)
`})}),`
`,c.jsx(n.h4,{id:`cmsdbquerydelete`,children:c.jsx(n.code,{children:`CmsDbQuery.delete`})}),`
`,c.jsxs(n.p,{children:[`Deletes records matching a SQL predicate in the specified table and returns whether at least one row was removed. Returns `,c.jsx(n.code,{children:`false`}),` without querying when `,c.jsx(n.code,{children:`whereCondition`}),` is `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — Database or transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition: SQL | undefined`}),` — SQL filter predicate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — Optional ErrorCenter error group override (defaults to `,c.jsx(n.code,{children:`'cms-db'`}),`, error code `,c.jsx(n.code,{children:`'delete'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if at least one record was deleted, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const deleted = await CmsDbQuery.delete(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsdbfindoptions`,children:`CmsDbFindOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`select?: SelectedFields`}),` — Optional selected columns projection map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — SQL order-by expression or list; defaults to ascending table `,c.jsx(n.code,{children:`id`}),` when omitted or empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — Maximum number of records to return.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`offset?: number`}),` — Number of records to skip.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbrelationfindoptions`,children:`CmsDbRelationFindOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relationTable: PgTable`}),` — Junction relation table schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceColumn: PgColumn`}),` — Source identifier column on the junction table.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceId: number`}),` — Source entity identifier value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — Target identifier column on the junction table.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetTable: TTargetTable`}),` — Target table schema (`,c.jsx(n.code,{children:`TTargetTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Optional SQL order-by expression or list; defaults to ascending target table `,c.jsx(n.code,{children:`id`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbexecutor`,children:`CmsDbExecutor`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDb | Parameters<Parameters<CmsDb['transaction']>[0]>[0]`}),` — Accepts either a root Drizzle `,c.jsx(n.code,{children:`CmsDb`}),` instance or a transaction executor inside `,c.jsx(n.code,{children:`database.transaction(...)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — Required primary identifier column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — Required system record status column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — Optional creation timestamp column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — Optional last update timestamp column.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`error-handling-architecture`,children:`Error Handling Architecture`}),`
`,c.jsxs(n.p,{children:[`Every database operation in `,c.jsx(n.code,{children:`CmsDbQuery`}),` is routed through `,c.jsx(n.code,{children:`CmsDbQuery.execute()`}),` (or `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` in `,c.jsx(n.code,{children:`create()`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default Group`}),`: `,c.jsx(n.code,{children:`CMS_DB_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-db'`}),`), overridable via the `,c.jsx(n.code,{children:`errorGroup`}),` parameter on entity-specific calls (e.g. `,c.jsx(n.code,{children:`'cms-permission'`}),`, `,c.jsx(n.code,{children:`'cms-role'`}),`, `,c.jsx(n.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standard Error Codes`}),`: `,c.jsx(n.code,{children:`'connection'`}),` (`,c.jsx(n.code,{children:`create`}),`), `,c.jsx(n.code,{children:`'query'`}),` (`,c.jsx(n.code,{children:`execute`}),` default), `,c.jsx(n.code,{children:`'read'`}),` (`,c.jsx(n.code,{children:`has`}),`, `,c.jsx(n.code,{children:`findOne`}),`, `,c.jsx(n.code,{children:`find`}),`, `,c.jsx(n.code,{children:`findByRelation`}),`), `,c.jsx(n.code,{children:`'count'`}),` (`,c.jsx(n.code,{children:`count`}),`), `,c.jsx(n.code,{children:`'create'`}),` (`,c.jsx(n.code,{children:`insert`}),`), `,c.jsx(n.code,{children:`'update'`}),` (`,c.jsx(n.code,{children:`update`}),`), `,c.jsx(n.code,{children:`'delete'`}),` (`,c.jsx(n.code,{children:`delete`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Original Cause Preservation`}),`: Raw database driver errors are attached via the standard `,c.jsx(n.code,{children:`Error.cause`}),` chain while existing `,c.jsx(n.code,{children:`ErrorCenterError`}),` instances pass through without duplicate reporting.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};