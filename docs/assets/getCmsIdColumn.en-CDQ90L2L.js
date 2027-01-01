import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsIdColumn - Primary Key ID Column`}),`
`,c.jsx(t.h1,{id:`getcmsidcolumn`,children:c.jsx(t.code,{children:`getCmsIdColumn`})}),`
`,c.jsxs(t.p,{children:[`Returns the standard `,c.jsx(t.code,{children:`id`}),` auto-incrementing primary key column definition (`,c.jsx(t.code,{children:`serial('id').primaryKey()`}),`) for CMS PostgreSQL tables.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id`}),` — Primary key `,c.jsx(t.code,{children:`serial('id').primaryKey()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsIdColumn } from '@dxtmisha/cms-api'

export const logs = pgTable('logs', {
  ...getCmsIdColumn(),
  message: text('message').notNull()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};