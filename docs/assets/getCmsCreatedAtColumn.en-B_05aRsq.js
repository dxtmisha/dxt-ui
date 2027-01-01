import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsCreatedAtColumn - Creation Timestamp Column`}),`
`,c.jsx(r.h1,{id:`getcmscreatedatcolumn`,children:c.jsx(r.code,{children:`getCmsCreatedAtColumn`})}),`
`,c.jsxs(r.p,{children:[`Returns the standard `,c.jsx(r.code,{children:`createdAt`}),` timestamp column definition (`,c.jsx(r.code,{children:`timestamp('created_at').defaultNow().notNull()`}),`) for CMS entity and relation tables in PostgreSQL.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`createdAt`}),` — Required timestamp column `,c.jsx(r.code,{children:`timestamp('created_at').defaultNow().notNull()`}),`.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { integer, pgTable } from 'drizzle-orm/pg-core'
import { getCmsCreatedAtColumn } from '@dxtmisha/cms-api'

export const userTags = pgTable('user_tags', {
  userId: integer('user_id').notNull(),
  ...getCmsCreatedAtColumn()
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};