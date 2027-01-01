import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsTimestampColumns - Timestamp Columns`}),`
`,c.jsx(t.h1,{id:`getcmstimestampcolumns`,children:c.jsx(t.code,{children:`getCmsTimestampColumns`})}),`
`,c.jsxs(t.p,{children:[`Composes and returns the standard `,c.jsx(t.code,{children:`createdAt`}),` and `,c.jsx(t.code,{children:`updatedAt`}),` timestamp column definitions for CMS PostgreSQL tables by combining `,c.jsx(t.code,{children:`getCmsCreatedAtColumn()`}),` and `,c.jsx(t.code,{children:`getCmsUpdatedAtColumn()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt`}),` — `,c.jsx(t.code,{children:`timestamp('created_at').defaultNow().notNull()`}),` via `,c.jsx(t.code,{children:`getCmsCreatedAtColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt`}),` — `,c.jsx(t.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),` via `,c.jsx(t.code,{children:`getCmsUpdatedAtColumn()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsIdColumn, getCmsTimestampColumns } from '@dxtmisha/cms-api'

export const sessions = pgTable('sessions', {
  ...getCmsIdColumn(),
  ...getCmsTimestampColumns()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};