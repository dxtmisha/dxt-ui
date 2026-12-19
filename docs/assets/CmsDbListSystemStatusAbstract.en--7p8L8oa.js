import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListSystemStatusAbstract - System Status List Filter (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdblistsystemstatusabstract-class`,children:`CmsDbListSystemStatusAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(n.code,{children:`systemStatus`}),` filtering for CMS entity list managers whose items extend `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Independent Status Filter State`}),` — stores `,c.jsx(n.code,{children:`systemStatus`}),` separately from `,c.jsx(n.code,{children:`whereConditions`}),`, so replacing or clearing custom `,c.jsx(n.code,{children:`WHERE`}),` conditions never drops the active status filter, and switching statuses never leaves stale predicates behind.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Query Integration`}),` — overrides `,c.jsx(n.code,{children:`getWhereCondition()`}),` by combining `,c.jsx(n.code,{children:`super.getWhereCondition()`}),` with `,c.jsx(n.code,{children:`getSystemStatusCondition()`}),` via `,c.jsx(n.code,{children:`and(...)`}),`, automatically applying the status filter to `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, and `,c.jsx(n.code,{children:`hasMore()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Zero-Allocation Status Validation (`,c.jsx(n.code,{children:`isSystemStatus`}),`)`]}),` — validates status values in `,c.jsx(n.code,{children:`O(1)`}),` against a precomputed `,c.jsx(n.code,{children:`Set`}),` of `,c.jsx(n.code,{children:`CmsSystemStatus`}),` enum values (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, `,c.jsx(n.code,{children:`'deleted'`}),`), clearing invalid or `,c.jsx(n.code,{children:`undefined`}),` inputs safely.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`getsystemstatus`,children:c.jsx(n.code,{children:`getSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Returns the active `,c.jsx(n.code,{children:`systemStatus`}),` filter for list queries, or `,c.jsx(n.code,{children:`undefined`}),` when all statuses are included.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsSystemStatus | undefined`}),` — Active system status filter or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const status = list.getSystemStatus()
`})}),`
`,c.jsx(n.h4,{id:`getwherecondition`,children:c.jsx(n.code,{children:`getWhereCondition`})}),`
`,c.jsxs(n.p,{children:[`Overrides `,c.jsx(n.code,{children:`CmsDbListAbstract.getWhereCondition()`}),` to combine base `,c.jsx(n.code,{children:`whereConditions`}),` with `,c.jsx(n.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` when a status filter is active.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Combined SQL predicate or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const where = list.setSystemStatus(CmsSystemStatus.active).getWhereCondition()
`})}),`
`,c.jsx(n.h4,{id:`setsystemstatus`,children:c.jsx(n.code,{children:`setSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Sets the active `,c.jsx(n.code,{children:`systemStatus`}),` filter for list queries when the value is a valid `,c.jsx(n.code,{children:`CmsSystemStatus`}),`, or clears it to `,c.jsx(n.code,{children:`undefined`}),` when omitted or invalid.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — Target system status filter.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const activeItems = await list
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .getList()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Resets the active `,c.jsx(n.code,{children:`systemStatus`}),` filter to `,c.jsx(n.code,{children:`undefined`}),` and calls `,c.jsx(n.code,{children:`super.reset()`}),` to clear search terms, custom `,c.jsx(n.code,{children:`WHERE`}),` filters, sorting, pagination, and column projection.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(n.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(n.h4,{id:`issystemstatus`,children:c.jsx(n.code,{children:`isSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Checks whether a value is a valid `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, or `,c.jsx(n.code,{children:`'deleted'`}),`). Acts as a TypeScript type guard.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Value to validate.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(n.code,{children:`true`}),` if valid, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus is narrowed to CmsSystemStatus
}
`})}),`
`,c.jsx(n.h4,{id:`getsystemstatuscondition`,children:c.jsx(n.code,{children:`getSystemStatusCondition`})}),`
`,c.jsxs(n.p,{children:[`Builds a Drizzle `,c.jsx(n.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` predicate for the active status filter, or returns `,c.jsx(n.code,{children:`undefined`}),` when unfiltered.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — SQL equality predicate or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const statusPredicate = this.getSystemStatusCondition()
`})}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), `,c.jsx(n.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Column projection (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Offset/page pagination (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Composable SQL `,c.jsx(n.code,{children:`ORDER BY`}),` sorting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Composable SQL `,c.jsx(n.code,{children:`WHERE`}),` filtering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Case-insensitive SQL `,c.jsx(n.code,{children:`ILIKE`}),` text search (`,c.jsx(n.code,{children:`search`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — Query execution, wrapping, `,c.jsx(n.code,{children:`toJSONList()`}),` envelopes, and `,c.jsx(n.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(n.code,{children:`systemStatus`}),` filter state (`,c.jsx(n.code,{children:`getSystemStatus`}),`, `,c.jsx(n.code,{children:`setSystemStatus`}),`, `,c.jsx(n.code,{children:`reset`}),`), validation (`,c.jsx(n.code,{children:`isSystemStatus`}),`), and automatic `,c.jsx(n.code,{children:`WHERE`}),` composition.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};