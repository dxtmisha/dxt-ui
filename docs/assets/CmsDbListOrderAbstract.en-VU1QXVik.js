import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListOrderAbstract - List Sorting (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdblistorderabstract-class`,children:`CmsDbListOrderAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbListOrderAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It manages composable SQL `,c.jsx(n.code,{children:`ORDER BY`}),` expressions (`,c.jsx(n.code,{children:`orderBy`}),`) and provides the protected `,c.jsx(n.code,{children:`toSqlList()`}),` helper for filtering optional SQL arrays cleanly.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — Returns a shallow-cloned array of active SQL `,c.jsx(n.code,{children:`ORDER BY`}),` expressions, or `,c.jsx(n.code,{children:`undefined`}),` when default table ordering is used.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — Replaces active `,c.jsx(n.code,{children:`ORDER BY`}),` expressions (ignoring `,c.jsx(n.code,{children:`undefined`}),` entries) or clears them when `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — Appends a defined SQL `,c.jsx(n.code,{children:`ORDER BY`}),` expression to active sorting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears active sorting and resets pagination and column projection via `,c.jsx(n.code,{children:`super.reset()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSqlList(value?: SQL | readonly (SQL | undefined)[]): SQL[]`}),` — Normalizes a single SQL expression or array of optional expressions into a dense `,c.jsx(n.code,{children:`SQL[]`}),` list without mutating caller arrays.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` -> `,c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` -> `,c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Base binding, `,c.jsx(n.code,{children:`select`}),`, and pagination.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Adds composable SQL `,c.jsx(n.code,{children:`ORDER BY`}),` sorting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Extends `,c.jsx(n.code,{children:`CmsDbListOrderAbstract`}),` with composable SQL `,c.jsx(n.code,{children:`WHERE`}),` filtering.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};