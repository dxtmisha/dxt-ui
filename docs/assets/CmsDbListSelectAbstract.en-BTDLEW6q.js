import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListSelectAbstract - Column Selection (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdblistselectabstract-class`,children:`CmsDbListSelectAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbListSelectAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It manages the Drizzle `,c.jsx(t.code,{children:`SelectedFields`}),` column projection (`,c.jsx(t.code,{children:`select`}),`) for database list queries.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSelect(): SelectedFields | undefined`}),` — Returns the active column projection map, or `,c.jsx(t.code,{children:`undefined`}),` when all table columns are selected.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelect(select?: SelectedFields): this`}),` — Sets a custom column projection map, or resets to `,c.jsx(t.code,{children:`undefined`}),` to select all columns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Resets column selection by delegating to `,c.jsx(t.code,{children:`this.setSelect(undefined)`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), `,c.jsx(t.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Column projection (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Extends `,c.jsx(t.code,{children:`CmsDbListSelectAbstract`}),` with pagination (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};