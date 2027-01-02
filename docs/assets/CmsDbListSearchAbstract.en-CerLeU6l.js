import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListSearchAbstract - Text Search Filter (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdblistsearchabstract-class`,children:`CmsDbListSearchAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbListSearchAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that adds case-insensitive SQL `,c.jsx(t.code,{children:`ILIKE`}),` text search (`,c.jsx(t.code,{children:`search`}),`) across subclass-defined table columns.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trimmed Search State`}),` — stores `,c.jsx(t.code,{children:`search`}),` separately from explicit `,c.jsx(t.code,{children:`whereConditions`}),`, automatically trimming strings and resetting empty, whitespace-only, or non-string values to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Wildcard Escaping`}),` — escapes SQL `,c.jsx(t.code,{children:`LIKE`}),` wildcards (`,c.jsx(t.code,{children:`%`}),`, `,c.jsx(t.code,{children:`_`}),`, `,c.jsx(t.code,{children:`\\`}),`) via `,c.jsx(t.code,{children:`escapeCmsSearchPattern()`}),` before building `,c.jsx(t.code,{children:`OR (col ILIKE '%pattern%')`}),` predicates across `,c.jsx(t.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Composable WHERE & Reset`}),` — overrides `,c.jsx(t.code,{children:`getWhereCondition()`}),` via `,c.jsx(t.code,{children:`combineWhereConditions()`}),` and `,c.jsx(t.code,{children:`reset()`}),` to clear `,c.jsx(t.code,{children:`search`}),` together with all inherited query state.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`getsearch`,children:c.jsx(t.code,{children:`getSearch`})}),`
`,c.jsxs(t.p,{children:[`Returns the active trimmed search term, or `,c.jsx(t.code,{children:`undefined`}),` when unset.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Active search term or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const query = list.getSearch()
`})}),`
`,c.jsx(t.h4,{id:`getwherecondition`,children:c.jsx(t.code,{children:`getWhereCondition`})}),`
`,c.jsxs(t.p,{children:[`Overrides `,c.jsx(t.code,{children:`CmsDbListWhereAbstract.getWhereCondition()`}),` to combine base `,c.jsx(t.code,{children:`whereConditions`}),` with the SQL `,c.jsx(t.code,{children:`ILIKE`}),` search predicate when `,c.jsx(t.code,{children:`search`}),` and `,c.jsx(t.code,{children:`getSearchColumns()`}),` are non-empty.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Combined SQL predicate or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const where = list.setSearch('admin').getWhereCondition()
`})}),`
`,c.jsx(t.h4,{id:`setsearch`,children:c.jsx(t.code,{children:`setSearch`})}),`
`,c.jsxs(t.p,{children:[`Sets the search term for list queries (trimmed), or resets it to `,c.jsx(t.code,{children:`undefined`}),` when empty, whitespace-only, or non-string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Search query string.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const matches = await list
  .setSearch('operator')
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Resets the active search term to `,c.jsx(t.code,{children:`undefined`}),` and delegates to `,c.jsx(t.code,{children:`super.reset()`}),` to clear inherited filters, ordering, pagination, and column projection.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(t.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(t.h4,{id:`getsearchcolumns`,children:c.jsx(t.code,{children:`getSearchColumns`})}),`
`,c.jsxs(t.p,{children:[`Returns the list of Drizzle text columns searched via `,c.jsx(t.code,{children:`ILIKE`}),` when `,c.jsx(t.code,{children:`search`}),` is active. Defaults to `,c.jsx(t.code,{children:`[]`}),` and is overridden by concrete managers.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`readonly PgColumn[]`}),` — List of searchable Drizzle columns.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getSearchColumns(): readonly PgColumn[] {
  return [roles.code, roles.name, roles.description]
}
`})}),`
`,c.jsx(t.h4,{id:`getsearchcondition`,children:c.jsx(t.code,{children:`getSearchCondition`})}),`
`,c.jsxs(t.p,{children:[`Builds a case-insensitive SQL `,c.jsx(t.code,{children:`OR (col ILIKE '%pattern%')`}),` predicate for the active `,c.jsx(t.code,{children:`search`}),` term across `,c.jsx(t.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Search SQL predicate or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const searchPredicate = this.getSearchCondition()
`})}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding, `,c.jsx(t.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Column projection (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Offset/page pagination (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Composable SQL `,c.jsx(t.code,{children:`ORDER BY`}),` sorting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Composable SQL `,c.jsx(t.code,{children:`WHERE`}),` filtering.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Case-insensitive SQL `,c.jsx(t.code,{children:`ILIKE`}),` text search (`,c.jsx(t.code,{children:`search`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};