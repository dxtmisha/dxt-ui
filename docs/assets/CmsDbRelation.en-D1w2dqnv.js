import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbRelation - Junction Relation Loader & Cache`}),`
`,c.jsx(n.h1,{id:`cmsdbrelation-class`,children:`CmsDbRelation Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbRelation`}),` class manages `,c.jsx(n.strong,{children:`lazy loading, item wrapping, and per-entity caching`}),` of related CMS entity lists queried through PostgreSQL junction tables via `,c.jsx(n.code,{children:`CmsDbQuery.findByRelation()`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Source-Scoped Cache Invalidation`}),` — tracks the source entity ID for each cached relation key and automatically reloads when `,c.jsx(n.code,{children:`getSourceId()`}),` changes or evicts the key when `,c.jsx(n.code,{children:`getSourceId()`}),` becomes invalid.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Async Race-Condition Protection`}),` — skips caching stale in-flight query results if `,c.jsx(n.code,{children:`getSourceId()`}),` changes while the database query is pending.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Immutable Returned Lists`}),` — returns shallow copies (`,c.jsx(n.code,{children:`[...items]`}),`) on every `,c.jsx(n.code,{children:`getItems()`}),` call so external array mutations cannot corrupt the internal cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Granular & Full Cache Reset`}),` — supports resetting a single relation key via `,c.jsx(n.code,{children:`reset(key)`}),` (including falsy empty-string keys) or clearing all cached relations via `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-Safe Default Database Resolution`}),` — defaults `,c.jsx(n.code,{children:`databaseInstance`}),` to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` (request-isolated via `,c.jsx(n.code,{children:`ServerStorage`}),`) when omitted.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmsdbrelation`,children:c.jsx(n.code,{children:`new CmsDbRelation`})}),`
`,c.jsxs(n.p,{children:[`Initializes a relation loader and cache helper bound to a dynamic source ID callback, database instance manager, and optional `,c.jsx(n.code,{children:`ErrorCenter`}),` error group.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSourceId: () => number | undefined`}),` — Callback returning the current source entity identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — Optional `,c.jsx(n.code,{children:`ErrorCenter`}),` error group forwarded to `,c.jsx(n.code,{children:`CmsDbQuery.findByRelation()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsDbRelation`}),` — Relation loader and cache helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbRelation } from '@dxtmisha/cms-api'

const relation = new CmsDbRelation(
  () => role.getId(),
  databaseInstance,
  'cms-role'
)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`cache-inspection--loading`,children:`Cache Inspection & Loading`}),`
`,c.jsx(n.h4,{id:`has`,children:c.jsx(n.code,{children:`has`})}),`
`,c.jsx(n.p,{children:`Checks whether a cached entry exists for the specified relation key.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Relation cache key.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the relation key is currently cached, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (relation.has('permissions')) {
  // Relation list is already cached
}
`})}),`
`,c.jsx(n.h4,{id:`getitems`,children:c.jsx(n.code,{children:`getItems`})}),`
`,c.jsxs(n.p,{children:[`Loads (or returns from cache) related entity items linked to the current source entity through a junction table. Returns an empty array without querying the database and evicts `,c.jsx(n.code,{children:`options.key`}),` when `,c.jsx(n.code,{children:`getSourceId()`}),` is not a valid positive integer.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbRelationItemsOptions<TTargetTable, TItem>`}),` — Relation key, junction table, source/target join columns, target table, `,c.jsx(n.code,{children:`ItemClass`}),` constructor, and optional `,c.jsx(n.code,{children:`orderBy`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — Shallow-copied list of wrapped related entity item instances.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem } from '@dxtmisha/cms-api'

const permissionItems = await relation.getItems({
  key: 'permissions',
  relationTable: rolePermissions,
  sourceColumn: rolePermissions.roleId,
  targetColumn: rolePermissions.permissionId,
  targetTable: permissions,
  ItemClass: CmsPermissionItem
})
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Clears cached relation items for a specific relation key when `,c.jsx(n.code,{children:`key !== undefined`}),`, or clears the entire relation cache when `,c.jsx(n.code,{children:`key`}),` is omitted.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Optional relation cache key to clear.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current relation helper instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`relation.reset('permissions')
relation.reset()
`})}),`
`,c.jsx(n.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(n.h4,{id:`getrecords`,children:c.jsx(n.code,{children:`getRecords`})}),`
`,c.jsxs(n.p,{children:[`Queries raw target table records from PostgreSQL for the given `,c.jsx(n.code,{children:`sourceId`}),` via `,c.jsx(n.code,{children:`CmsDbQuery.findByRelation()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceId: number`}),` — Validated positive integer source entity identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbRelationItemsOptions<TTargetTable, TItem>`}),` — Junction relation query options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TTargetTable['$inferSelect'][]>`}),` — Raw related target table records.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const records = await this.getRecords(2, options)
`})}),`
`,c.jsx(n.h4,{id:`wrapitems`,children:c.jsx(n.code,{children:`wrapItems`})}),`
`,c.jsxs(n.p,{children:[`Wraps raw target table records into entity item instances using `,c.jsx(n.code,{children:`options.ItemClass`}),` and the helper's `,c.jsx(n.code,{children:`databaseInstance`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`records: readonly TTargetTable['$inferSelect'][]`}),` — List of target table records.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbRelationItemsOptions<TTargetTable, TItem>`}),` — Junction relation options providing `,c.jsx(n.code,{children:`ItemClass`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TItem[]`}),` — List of wrapped entity item instances.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = this.wrapItems(records, options)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsdbrelationitemsoptions`,children:`CmsDbRelationItemsOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Cache key identifying the relation on this helper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relationTable: PgTable`}),` — Junction relation table schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceColumn: PgColumn`}),` — Source identifier column on the junction table.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — Target identifier column on the junction table.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetTable: TTargetTable`}),` — Target table schema (`,c.jsx(n.code,{children:`TTargetTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ItemClass: CmsDbItemConstructor<TTargetTable['$inferSelect'] & CmsDbIdData, TItem>`}),` — Entity item constructor used to wrap each target record.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Optional SQL order-by expression or list; defaults to ascending target table `,c.jsx(n.code,{children:`id`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbrelationcacheentry`,children:`CmsDbRelationCacheEntry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Source entity identifier for which the relation was loaded.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: TItem[]`}),` — Cached list of related item instances.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};