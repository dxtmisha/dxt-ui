import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/getCmsIdColumn - Primary Key ID Column`}),`
`,c.jsx(n.h1,{id:`getcmsidcolumn`,children:c.jsx(n.code,{children:`getCmsIdColumn`})}),`
`,c.jsxs(n.p,{children:[`Returns the standard `,c.jsx(n.code,{children:`id`}),` auto-incrementing primary key column definition (`,c.jsx(n.code,{children:`serial('id').primaryKey()`}),`) for CMS PostgreSQL tables.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id`}),` — Primary key `,c.jsx(n.code,{children:`serial('id').primaryKey()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsIdColumn } from '@dxtmisha/cms-api'

export const logs = pgTable('logs', {
  ...getCmsIdColumn(),
  message: text('message').notNull()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};