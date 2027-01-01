import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsCreatedOriginColumn - Created Origin Foreign Key Column`}),`
`,c.jsx(n.h1,{id:`getcmscreatedorigincolumn`,children:c.jsx(n.code,{children:`getCmsCreatedOriginColumn`})}),`
`,c.jsxs(n.p,{children:[`Returns the standard nullable `,c.jsx(n.code,{children:`createdOrigin`}),` foreign-key text column definition referencing `,c.jsx(n.code,{children:`createdOrigins.code`}),` (`,c.jsx(n.code,{children:`onUpdate: 'cascade'`}),`, `,c.jsx(n.code,{children:`onDelete: 'set null'`}),`) for CMS PostgreSQL tables implementing `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),`. Uses a deferred thunk reference (`,c.jsx(n.code,{children:`() => createdOrigins.code`}),`) so schemas initialize safely regardless of module evaluation order.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin`}),` — Nullable `,c.jsx(n.code,{children:`text('created_origin')`}),` referencing `,c.jsx(n.code,{children:`created_origins.code`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsCreatedOriginColumn } from '@dxtmisha/cms-api'

export const posts = pgTable('posts', {
  ...getCmsBaseColumns(),
  ...getCmsCreatedOriginColumn()
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};