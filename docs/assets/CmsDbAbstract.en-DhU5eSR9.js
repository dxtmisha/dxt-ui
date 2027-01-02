import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbAbstract - Base Database Handler (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbabstract-class`,children:`CmsDbAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbAbstract`}),` class is the `,c.jsx(t.strong,{children:`Foundational Abstract Base Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for all table-bound CMS database classes (`,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`, and derived entity classes). It unifies Drizzle PostgreSQL table binding, `,c.jsx(t.code,{children:`CmsDbInstance`}),` injection with a shared `,c.jsx(t.code,{children:`useCmsDb()`}),` default, safe table column introspection, and centralized `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` error routing.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Generic Table Binding`}),` — binds any Drizzle PostgreSQL table satisfying `,c.jsx(t.code,{children:`CmsIdTable`}),` (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`) as a `,c.jsx(t.code,{children:`protected readonly table`}),` property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Database Injection`}),` — accepts a custom `,c.jsx(t.code,{children:`CmsDbInstance`}),` for isolated connections/tests or defaults automatically to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Safe Column Introspection (`,c.jsx(t.code,{children:`hasColumn`}),` / `,c.jsx(t.code,{children:`getTableColumns`}),`)`]}),` — reads Drizzle table columns via `,c.jsx(t.code,{children:`getTableColumns()`}),` and `,c.jsx(t.code,{children:`hasKey()`}),`, safely returning `,c.jsx(t.code,{children:`false`}),` for Drizzle table methods (`,c.jsx(t.code,{children:`enableRLS`}),`, `,c.jsx(t.code,{children:`getSQL`}),`, `,c.jsx(t.code,{children:`$inferSelect`}),`) and `,c.jsx(t.code,{children:`Object.prototype`}),` keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`toString`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Centralized Domain Error Routing (`,c.jsx(t.code,{children:`handleError`}),`)`]}),` — enforces an abstract `,c.jsx(t.code,{children:`errorGroup`}),` per subclass and routes caught exceptions through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` without double-wrapping existing `,c.jsx(t.code,{children:`ErrorCenterError`}),` instances.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties--constructor`,children:`Properties & Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly errorGroup: string`}),` — ErrorCenter error group identifier defined by each concrete entity subclass (e.g., `,c.jsx(t.code,{children:`'cms-permission'`}),`, `,c.jsx(t.code,{children:`'cms-role'`}),`, `,c.jsx(t.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly table: TTable`}),` — Bound Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly databaseInstance: CmsDbInstance`}),` — Injected or shared CMS database instance manager.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsdbabstract`,children:c.jsx(t.code,{children:`new CmsDbAbstract`})}),`
`,c.jsxs(t.p,{children:[`Initializes the base CMS database handler with its Drizzle table schema and optional `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Drizzle PostgreSQL table schema with a required `,c.jsx(t.code,{children:`id`}),` column (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Base database handler instance (invoked via `,c.jsx(t.code,{children:`super(...)`}),` in subclasses).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbAbstract, type CmsDbInstance, type CmsIdTable } from '@dxtmisha/cms-api'

export class CustomEntityHandler<TTable extends CmsIdTable> extends CmsDbAbstract<TTable> {
  protected readonly errorGroup = 'cms-custom'

  constructor(table: TTable, databaseInstance?: CmsDbInstance) {
    super(table, databaseInstance)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsx(t.h4,{id:`hascolumn`,children:c.jsx(t.code,{children:`hasColumn`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the bound Drizzle table defines a column with the specified property name. Uses `,c.jsx(t.code,{children:`hasKey(this.getTableColumns(), name)`}),` so non-column table internals and prototype keys always evaluate to `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Column property name on the Drizzle table schema.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the column exists on the bound table, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.hasColumn('updatedAt')) {
  // Safe to include updatedAt in the payload
}
`})}),`
`,c.jsx(t.h4,{id:`getbasetable`,children:c.jsx(t.code,{children:`getBaseTable`})}),`
`,c.jsxs(t.p,{children:[`Returns the bound table typed as `,c.jsx(t.code,{children:`TTable`}),` for shared and entity-specific query helpers (`,c.jsx(t.code,{children:`CmsDbQuery.findOne`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.has`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.insert`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.update`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.delete`}),`, etc.).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`TTable`}),` — Bound CMS table schema reference.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const baseTable = this.getBaseTable()
`})}),`
`,c.jsx(t.h4,{id:`gettablecolumns`,children:c.jsx(t.code,{children:`getTableColumns`})}),`
`,c.jsxs(t.p,{children:[`Returns the Drizzle column definitions map for the bound table via `,c.jsx(t.code,{children:`getTableColumns(this.getBaseTable())`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`TTable['_']['columns']`}),` — Map of Drizzle column definitions for the bound table.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const columns = this.getTableColumns()
`})}),`
`,c.jsx(t.h4,{id:`handleerror`,children:c.jsx(t.code,{children:`handleError`})}),`
`,c.jsxs(t.p,{children:[`Wraps and throws an operational error through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` using the subclass's `,c.jsx(t.code,{children:`this.errorGroup`}),` and the provided `,c.jsx(t.code,{children:`code`}),`. Existing `,c.jsx(t.code,{children:`ErrorCenterError`}),` instances are rethrown without duplicate reporting, while raw errors are preserved in `,c.jsx(t.code,{children:`Error.cause`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Domain error code within `,c.jsx(t.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error: unknown`}),` — Caught exception or failure value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`never`}),` — Always throws an `,c.jsx(t.code,{children:`ErrorCenterError`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`try {
  // perform database operation
} catch (error) {
  return this.handleError('read', error)
}
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — Required primary identifier column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — Required system record status column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — Optional creation timestamp column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — Optional last update timestamp column.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` sits at the root of the CMS database class hierarchy:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding, `,c.jsx(t.code,{children:`CmsDbInstance`}),` injection, `,c.jsx(t.code,{children:`hasColumn()`}),`, `,c.jsx(t.code,{children:`getBaseTable()`}),`, and `,c.jsx(t.code,{children:`handleError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Extends `,c.jsx(t.code,{children:`CmsDbAbstract`}),` with validated create/update payload builders and column whitelisting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Extends `,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),` with entity snapshot management, dirty tracking, and CRUD lifecycle methods.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};