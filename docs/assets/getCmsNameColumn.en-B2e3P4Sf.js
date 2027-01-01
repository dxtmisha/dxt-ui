import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsNameColumn - Required Name Column`}),`
`,c.jsx(t.h1,{id:`getcmsnamecolumn`,children:c.jsx(t.code,{children:`getCmsNameColumn`})}),`
`,c.jsxs(t.p,{children:[`Returns the standard required `,c.jsx(t.code,{children:`name`}),` text column definition (`,c.jsx(t.code,{children:`text('name').notNull()`}),`) for CMS PostgreSQL tables.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name`}),` — Required non-null `,c.jsx(t.code,{children:`text('name').notNull()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsNameColumn } from '@dxtmisha/cms-api'

export const groups = pgTable('groups', {
  ...getCmsBaseColumns(),
  ...getCmsNameColumn()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};