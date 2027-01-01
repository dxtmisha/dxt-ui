import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/toOrderBy - SQL Order-By Normalization`}),`
`,c.jsx(n.h1,{id:`toorderby`,children:c.jsx(n.code,{children:`toOrderBy`})}),`
`,c.jsxs(n.p,{children:[`Normalizes a single Drizzle `,c.jsx(n.code,{children:`SQL`}),` order-by expression or a readonly array of `,c.jsx(n.code,{children:`SQL`}),` expressions into a non-empty array for PostgreSQL queries, automatically falling back to ascending table primary key ordering (`,c.jsx(n.code,{children:`[asc(table.id)]`}),`) when `,c.jsx(n.code,{children:`orderBy`}),` is omitted or empty.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — Drizzle table schema exposing at least an `,c.jsx(n.code,{children:`id`}),` primary key column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Optional SQL order-by expression or list of expressions.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`readonly SQL[]`}),` — Non-empty array of Drizzle SQL order-by expressions (`,c.jsx(n.code,{children:`[asc(table.id)]`}),` by default).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { asc, desc } from 'drizzle-orm'
import { permissions, toOrderBy } from '@dxtmisha/cms-api'

toOrderBy(permissions)
// [asc(permissions.id)]

toOrderBy(permissions, desc(permissions.createdAt))
// [desc(permissions.createdAt)]

toOrderBy(permissions, [desc(permissions.createdAt), asc(permissions.code)])
// [desc(permissions.createdAt), asc(permissions.code)]
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};