import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListSystemStatusAbstract - System Status List Filter (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdblistsystemstatusabstract-class`,children:`CmsDbListSystemStatusAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(t.code,{children:`systemStatus`}),` filtering for CMS entity list managers whose items extend `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Independent Status Filter State`}),` — stores `,c.jsx(t.code,{children:`systemStatus`}),` separately from `,c.jsx(t.code,{children:`whereConditions`}),`, so replacing or clearing custom `,c.jsx(t.code,{children:`WHERE`}),` conditions never drops the active status filter, and switching statuses never leaves stale predicates behind.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Query Integration`}),` — overrides `,c.jsx(t.code,{children:`getWhereCondition()`}),` by combining `,c.jsx(t.code,{children:`super.getWhereCondition()`}),` with `,c.jsx(t.code,{children:`getSystemStatusCondition()`}),` via `,c.jsx(t.code,{children:`and(...)`}),`, automatically applying the status filter to `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, and `,c.jsx(t.code,{children:`hasMore()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Zero-Allocation Status Validation (`,c.jsx(t.code,{children:`isSystemStatus`}),`)`]}),` — validates status values in `,c.jsx(t.code,{children:`O(1)`}),` against a precomputed `,c.jsx(t.code,{children:`Set`}),` of `,c.jsx(t.code,{children:`CmsSystemStatus`}),` enum values (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, `,c.jsx(t.code,{children:`'deleted'`}),`), clearing invalid or `,c.jsx(t.code,{children:`undefined`}),` inputs safely.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`getsystemstatus`,children:c.jsx(t.code,{children:`getSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Returns the active `,c.jsx(t.code,{children:`systemStatus`}),` filter for list queries, or `,c.jsx(t.code,{children:`undefined`}),` when all statuses are included.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsSystemStatus | undefined`}),` — Active system status filter or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const status = list.getSystemStatus()
`})}),`
`,c.jsx(t.h4,{id:`getwherecondition`,children:c.jsx(t.code,{children:`getWhereCondition`})}),`
`,c.jsxs(t.p,{children:[`Overrides `,c.jsx(t.code,{children:`CmsDbListAbstract.getWhereCondition()`}),` to combine base `,c.jsx(t.code,{children:`whereConditions`}),` with `,c.jsx(t.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` when a status filter is active.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Combined SQL predicate or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const where = list.setSystemStatus(CmsSystemStatus.active).getWhereCondition()
`})}),`
`,c.jsx(t.h4,{id:`setsystemstatus`,children:c.jsx(t.code,{children:`setSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Sets the active `,c.jsx(t.code,{children:`systemStatus`}),` filter for list queries when the value is a valid `,c.jsx(t.code,{children:`CmsSystemStatus`}),`, or clears it to `,c.jsx(t.code,{children:`undefined`}),` when omitted or invalid.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — Target system status filter.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const activeItems = await list
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .getList()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Resets the active `,c.jsx(t.code,{children:`systemStatus`}),` filter to `,c.jsx(t.code,{children:`undefined`}),` and calls `,c.jsx(t.code,{children:`super.reset()`}),` to clear search terms, custom `,c.jsx(t.code,{children:`WHERE`}),` filters, sorting, pagination, and column projection.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(t.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(t.h4,{id:`issystemstatus`,children:c.jsx(t.code,{children:`isSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Checks whether a value is a valid `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, or `,c.jsx(t.code,{children:`'deleted'`}),`). Acts as a TypeScript type guard.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Value to validate.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(t.code,{children:`true`}),` if valid, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus is narrowed to CmsSystemStatus
}
`})}),`
`,c.jsx(t.h4,{id:`getsystemstatuscondition`,children:c.jsx(t.code,{children:`getSystemStatusCondition`})}),`
`,c.jsxs(t.p,{children:[`Builds a Drizzle `,c.jsx(t.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` predicate for the active status filter, or returns `,c.jsx(t.code,{children:`undefined`}),` when unfiltered.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — SQL equality predicate or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const statusPredicate = this.getSystemStatusCondition()
`})}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), `,c.jsx(t.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Column projection (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Offset/page pagination (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Composable SQL `,c.jsx(t.code,{children:`ORDER BY`}),` sorting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Composable SQL `,c.jsx(t.code,{children:`WHERE`}),` filtering.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Case-insensitive SQL `,c.jsx(t.code,{children:`ILIKE`}),` text search (`,c.jsx(t.code,{children:`search`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — Query execution, wrapping, `,c.jsx(t.code,{children:`toJSONList()`}),` envelopes, and `,c.jsx(t.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(t.code,{children:`systemStatus`}),` filter state (`,c.jsx(t.code,{children:`getSystemStatus`}),`, `,c.jsx(t.code,{children:`setSystemStatus`}),`, `,c.jsx(t.code,{children:`reset`}),`), validation (`,c.jsx(t.code,{children:`isSystemStatus`}),`), and automatic `,c.jsx(t.code,{children:`WHERE`}),` composition.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};