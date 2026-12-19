import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListSearchAbstract - Text Search Filter (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdblistsearchabstract-class`,children:`CmsDbListSearchAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbListSearchAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that adds case-insensitive SQL `,c.jsx(n.code,{children:`ILIKE`}),` text search (`,c.jsx(n.code,{children:`search`}),`) across subclass-defined table columns.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trimmed Search State`}),` — stores `,c.jsx(n.code,{children:`search`}),` separately from explicit `,c.jsx(n.code,{children:`whereConditions`}),`, automatically trimming strings and resetting empty, whitespace-only, or non-string values to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Wildcard Escaping`}),` — escapes SQL `,c.jsx(n.code,{children:`LIKE`}),` wildcards (`,c.jsx(n.code,{children:`%`}),`, `,c.jsx(n.code,{children:`_`}),`, `,c.jsx(n.code,{children:`\\`}),`) via `,c.jsx(n.code,{children:`escapeCmsSearchPattern()`}),` before building `,c.jsx(n.code,{children:`OR (col ILIKE '%pattern%')`}),` predicates across `,c.jsx(n.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Composable WHERE & Reset`}),` — overrides `,c.jsx(n.code,{children:`getWhereCondition()`}),` via `,c.jsx(n.code,{children:`combineWhereConditions()`}),` and `,c.jsx(n.code,{children:`reset()`}),` to clear `,c.jsx(n.code,{children:`search`}),` together with all inherited query state.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`getsearch`,children:c.jsx(n.code,{children:`getSearch`})}),`
`,c.jsxs(n.p,{children:[`Returns the active trimmed search term, or `,c.jsx(n.code,{children:`undefined`}),` when unset.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Active search term or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const query = list.getSearch()
`})}),`
`,c.jsx(n.h4,{id:`getwherecondition`,children:c.jsx(n.code,{children:`getWhereCondition`})}),`
`,c.jsxs(n.p,{children:[`Overrides `,c.jsx(n.code,{children:`CmsDbListWhereAbstract.getWhereCondition()`}),` to combine base `,c.jsx(n.code,{children:`whereConditions`}),` with the SQL `,c.jsx(n.code,{children:`ILIKE`}),` search predicate when `,c.jsx(n.code,{children:`search`}),` and `,c.jsx(n.code,{children:`getSearchColumns()`}),` are non-empty.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Combined SQL predicate or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const where = list.setSearch('admin').getWhereCondition()
`})}),`
`,c.jsx(n.h4,{id:`setsearch`,children:c.jsx(n.code,{children:`setSearch`})}),`
`,c.jsxs(n.p,{children:[`Sets the search term for list queries (trimmed), or resets it to `,c.jsx(n.code,{children:`undefined`}),` when empty, whitespace-only, or non-string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Search query string.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const matches = await list
  .setSearch('operator')
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Resets the active search term to `,c.jsx(n.code,{children:`undefined`}),` and delegates to `,c.jsx(n.code,{children:`super.reset()`}),` to clear inherited filters, ordering, pagination, and column projection.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(n.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(n.h4,{id:`getsearchcolumns`,children:c.jsx(n.code,{children:`getSearchColumns`})}),`
`,c.jsxs(n.p,{children:[`Returns the list of Drizzle text columns searched via `,c.jsx(n.code,{children:`ILIKE`}),` when `,c.jsx(n.code,{children:`search`}),` is active. Defaults to `,c.jsx(n.code,{children:`[]`}),` and is overridden by concrete managers.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`readonly PgColumn[]`}),` — List of searchable Drizzle columns.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getSearchColumns(): readonly PgColumn[] {
  return [roles.code, roles.name, roles.description]
}
`})}),`
`,c.jsx(n.h4,{id:`getsearchcondition`,children:c.jsx(n.code,{children:`getSearchCondition`})}),`
`,c.jsxs(n.p,{children:[`Builds a case-insensitive SQL `,c.jsx(n.code,{children:`OR (col ILIKE '%pattern%')`}),` predicate for the active `,c.jsx(n.code,{children:`search`}),` term across `,c.jsx(n.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Search SQL predicate or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const searchPredicate = this.getSearchCondition()
`})}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding, `,c.jsx(n.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Column projection (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Offset/page pagination (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Composable SQL `,c.jsx(n.code,{children:`ORDER BY`}),` sorting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Composable SQL `,c.jsx(n.code,{children:`WHERE`}),` filtering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Case-insensitive SQL `,c.jsx(n.code,{children:`ILIKE`}),` text search (`,c.jsx(n.code,{children:`search`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};