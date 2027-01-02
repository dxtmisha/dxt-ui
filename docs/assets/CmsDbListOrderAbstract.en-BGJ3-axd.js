import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListOrderAbstract - List Sorting (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdblistorderabstract-class`,children:`CmsDbListOrderAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbListOrderAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It manages composable SQL `,c.jsx(t.code,{children:`ORDER BY`}),` expressions (`,c.jsx(t.code,{children:`orderBy`}),`) and provides the protected `,c.jsx(t.code,{children:`toSqlList()`}),` helper for filtering optional SQL arrays cleanly.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — Returns a shallow-cloned array of active SQL `,c.jsx(t.code,{children:`ORDER BY`}),` expressions, or `,c.jsx(t.code,{children:`undefined`}),` when default table ordering is used.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — Replaces active `,c.jsx(t.code,{children:`ORDER BY`}),` expressions (ignoring `,c.jsx(t.code,{children:`undefined`}),` entries) or clears them when `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — Appends a defined SQL `,c.jsx(t.code,{children:`ORDER BY`}),` expression to active sorting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears active sorting and resets pagination and column projection via `,c.jsx(t.code,{children:`super.reset()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSqlList(value?: SQL | readonly (SQL | undefined)[]): SQL[]`}),` — Normalizes a single SQL expression or array of optional expressions into a dense `,c.jsx(t.code,{children:`SQL[]`}),` list without mutating caller arrays.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` -> `,c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` -> `,c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Base binding, `,c.jsx(t.code,{children:`select`}),`, and pagination.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Adds composable SQL `,c.jsx(t.code,{children:`ORDER BY`}),` sorting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Extends `,c.jsx(t.code,{children:`CmsDbListOrderAbstract`}),` with composable SQL `,c.jsx(t.code,{children:`WHERE`}),` filtering.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};