import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbAbstract - Base Database Handler (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbabstract-class`,children:`CmsDbAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbAbstract`}),` class is the `,c.jsx(n.strong,{children:`Foundational Abstract Base Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for all table-bound CMS database classes (`,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`, and derived entity classes). It unifies Drizzle PostgreSQL table binding, `,c.jsx(n.code,{children:`CmsDbInstance`}),` injection with a shared `,c.jsx(n.code,{children:`useCmsDb()`}),` default, safe table column introspection, and centralized `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` error routing.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Generic Table Binding`}),` — binds any Drizzle PostgreSQL table satisfying `,c.jsx(n.code,{children:`CmsIdTable`}),` (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`) as a `,c.jsx(n.code,{children:`protected readonly table`}),` property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Database Injection`}),` — accepts a custom `,c.jsx(n.code,{children:`CmsDbInstance`}),` for isolated connections/tests or defaults automatically to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Safe Column Introspection (`,c.jsx(n.code,{children:`hasColumn`}),` / `,c.jsx(n.code,{children:`getTableColumns`}),`)`]}),` — reads Drizzle table columns via `,c.jsx(n.code,{children:`getTableColumns()`}),` and `,c.jsx(n.code,{children:`hasKey()`}),`, safely returning `,c.jsx(n.code,{children:`false`}),` for Drizzle table methods (`,c.jsx(n.code,{children:`enableRLS`}),`, `,c.jsx(n.code,{children:`getSQL`}),`, `,c.jsx(n.code,{children:`$inferSelect`}),`) and `,c.jsx(n.code,{children:`Object.prototype`}),` keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`toString`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Centralized Domain Error Routing (`,c.jsx(n.code,{children:`handleError`}),`)`]}),` — enforces an abstract `,c.jsx(n.code,{children:`errorGroup`}),` per subclass and routes caught exceptions through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` without double-wrapping existing `,c.jsx(n.code,{children:`ErrorCenterError`}),` instances.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties--constructor`,children:`Properties & Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly errorGroup: string`}),` — ErrorCenter error group identifier defined by each concrete entity subclass (e.g., `,c.jsx(n.code,{children:`'cms-permission'`}),`, `,c.jsx(n.code,{children:`'cms-role'`}),`, `,c.jsx(n.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly table: TTable`}),` — Bound Drizzle PostgreSQL table schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly databaseInstance: CmsDbInstance`}),` — Injected or shared CMS database instance manager.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsdbabstract`,children:c.jsx(n.code,{children:`new CmsDbAbstract`})}),`
`,c.jsxs(n.p,{children:[`Initializes the base CMS database handler with its Drizzle table schema and optional `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — Drizzle PostgreSQL table schema with a required `,c.jsx(n.code,{children:`id`}),` column (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Base database handler instance (invoked via `,c.jsx(n.code,{children:`super(...)`}),` in subclasses).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbAbstract, type CmsDbInstance, type CmsIdTable } from '@dxtmisha/cms-api'

export class CustomEntityHandler<TTable extends CmsIdTable> extends CmsDbAbstract<TTable> {
  protected readonly errorGroup = 'cms-custom'

  constructor(table: TTable, databaseInstance?: CmsDbInstance) {
    super(table, databaseInstance)
  }
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsx(n.h4,{id:`hascolumn`,children:c.jsx(n.code,{children:`hasColumn`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the bound Drizzle table defines a column with the specified property name. Uses `,c.jsx(n.code,{children:`hasKey(this.getTableColumns(), name)`}),` so non-column table internals and prototype keys always evaluate to `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Column property name on the Drizzle table schema.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the column exists on the bound table, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.hasColumn('updatedAt')) {
  // Safe to include updatedAt in the payload
}
`})}),`
`,c.jsx(n.h4,{id:`getbasetable`,children:c.jsx(n.code,{children:`getBaseTable`})}),`
`,c.jsxs(n.p,{children:[`Returns the bound table typed as `,c.jsx(n.code,{children:`TTable`}),` for shared and entity-specific query helpers (`,c.jsx(n.code,{children:`CmsDbQuery.findOne`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.has`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.insert`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.update`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.delete`}),`, etc.).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TTable`}),` — Bound CMS table schema reference.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const baseTable = this.getBaseTable()
`})}),`
`,c.jsx(n.h4,{id:`gettablecolumns`,children:c.jsx(n.code,{children:`getTableColumns`})}),`
`,c.jsxs(n.p,{children:[`Returns the Drizzle column definitions map for the bound table via `,c.jsx(n.code,{children:`getTableColumns(this.getBaseTable())`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TTable['_']['columns']`}),` — Map of Drizzle column definitions for the bound table.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const columns = this.getTableColumns()
`})}),`
`,c.jsx(n.h4,{id:`handleerror`,children:c.jsx(n.code,{children:`handleError`})}),`
`,c.jsxs(n.p,{children:[`Wraps and throws an operational error through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` using the subclass's `,c.jsx(n.code,{children:`this.errorGroup`}),` and the provided `,c.jsx(n.code,{children:`code`}),`. Existing `,c.jsx(n.code,{children:`ErrorCenterError`}),` instances are rethrown without duplicate reporting, while raw errors are preserved in `,c.jsx(n.code,{children:`Error.cause`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Domain error code within `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error: unknown`}),` — Caught exception or failure value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`never`}),` — Always throws an `,c.jsx(n.code,{children:`ErrorCenterError`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`try {
  // perform database operation
} catch (error) {
  return this.handleError('read', error)
}
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — Required primary identifier column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — Required system record status column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — Optional creation timestamp column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — Optional last update timestamp column.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` sits at the root of the CMS database class hierarchy:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding, `,c.jsx(n.code,{children:`CmsDbInstance`}),` injection, `,c.jsx(n.code,{children:`hasColumn()`}),`, `,c.jsx(n.code,{children:`getBaseTable()`}),`, and `,c.jsx(n.code,{children:`handleError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Extends `,c.jsx(n.code,{children:`CmsDbAbstract`}),` with validated create/update payload builders and column whitelisting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Extends `,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),` with entity snapshot management, dirty tracking, and CRUD lifecycle methods.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};