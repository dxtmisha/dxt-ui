import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsBaseColumns - Base Entity Table Columns`}),`
`,c.jsx(t.h1,{id:`getcmsbasecolumns`,children:c.jsx(t.code,{children:`getCmsBaseColumns`})}),`
`,c.jsxs(t.p,{children:[`Composes and returns the standard base column definitions shared by CMS entity PostgreSQL tables (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, and `,c.jsx(t.code,{children:`updatedAt`}),`) by combining `,c.jsx(t.code,{children:`getCmsIdColumn()`}),`, `,c.jsx(t.code,{children:`getCmsSystemStatusColumn()`}),`, and `,c.jsx(t.code,{children:`getCmsTimestampColumns()`}),`. Guarantees schema consistency with `,c.jsx(t.code,{children:`CmsIdTable`}),` across entity tables while returning fresh column builders on each call.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id`}),` — Primary key `,c.jsx(t.code,{children:`serial('id').primaryKey()`}),` via `,c.jsx(t.code,{children:`getCmsIdColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus`}),` — `,c.jsx(t.code,{children:`text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)`}),` via `,c.jsx(t.code,{children:`getCmsSystemStatusColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt`}),` — `,c.jsx(t.code,{children:`timestamp('created_at').defaultNow().notNull()`}),` via `,c.jsx(t.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt`}),` — `,c.jsx(t.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),` via `,c.jsx(t.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns } from '@dxtmisha/cms-api'

export const articles = pgTable('articles', {
  ...getCmsBaseColumns(),
  slug: text('slug').notNull()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};