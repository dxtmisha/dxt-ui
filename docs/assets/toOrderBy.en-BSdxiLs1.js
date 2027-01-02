import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/toOrderBy - SQL Order-By Normalization`}),`
`,c.jsx(t.h1,{id:`toorderby`,children:c.jsx(t.code,{children:`toOrderBy`})}),`
`,c.jsxs(t.p,{children:[`Normalizes a single Drizzle `,c.jsx(t.code,{children:`SQL`}),` order-by expression or a readonly array of `,c.jsx(t.code,{children:`SQL`}),` expressions into a non-empty array for PostgreSQL queries, automatically falling back to ascending table primary key ordering (`,c.jsx(t.code,{children:`[asc(table.id)]`}),`) when `,c.jsx(t.code,{children:`orderBy`}),` is omitted or empty.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Drizzle table schema exposing at least an `,c.jsx(t.code,{children:`id`}),` primary key column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Optional SQL order-by expression or list of expressions.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`readonly SQL[]`}),` — Non-empty array of Drizzle SQL order-by expressions (`,c.jsx(t.code,{children:`[asc(table.id)]`}),` by default).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { asc, desc } from 'drizzle-orm'
import { permissions, toOrderBy } from '@dxtmisha/cms-api'

toOrderBy(permissions)
// [asc(permissions.id)]

toOrderBy(permissions, desc(permissions.createdAt))
// [desc(permissions.createdAt)]

toOrderBy(permissions, [desc(permissions.createdAt), asc(permissions.code)])
// [desc(permissions.createdAt), asc(permissions.code)]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};