import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsCreatedOriginColumn - Created Origin Foreign Key Column`}),`
`,c.jsx(t.h1,{id:`getcmscreatedorigincolumn`,children:c.jsx(t.code,{children:`getCmsCreatedOriginColumn`})}),`
`,c.jsxs(t.p,{children:[`Returns the standard nullable `,c.jsx(t.code,{children:`createdOrigin`}),` foreign-key text column definition referencing `,c.jsx(t.code,{children:`createdOrigins.code`}),` (`,c.jsx(t.code,{children:`onUpdate: 'cascade'`}),`, `,c.jsx(t.code,{children:`onDelete: 'set null'`}),`) for CMS PostgreSQL tables implementing `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),`. Uses a deferred thunk reference (`,c.jsx(t.code,{children:`() => createdOrigins.code`}),`) so schemas initialize safely regardless of module evaluation order.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin`}),` — Nullable `,c.jsx(t.code,{children:`text('created_origin')`}),` referencing `,c.jsx(t.code,{children:`created_origins.code`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsCreatedOriginColumn } from '@dxtmisha/cms-api'

export const posts = pgTable('posts', {
  ...getCmsBaseColumns(),
  ...getCmsCreatedOriginColumn()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};