import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/getCmsBaseColumns - Base Entity Table Columns`}),`
`,c.jsx(n.h1,{id:`getcmsbasecolumns`,children:c.jsx(n.code,{children:`getCmsBaseColumns`})}),`
`,c.jsxs(n.p,{children:[`Composes and returns the standard base column definitions shared by CMS entity PostgreSQL tables (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, and `,c.jsx(n.code,{children:`updatedAt`}),`) by combining `,c.jsx(n.code,{children:`getCmsIdColumn()`}),`, `,c.jsx(n.code,{children:`getCmsSystemStatusColumn()`}),`, and `,c.jsx(n.code,{children:`getCmsTimestampColumns()`}),`. Guarantees schema consistency with `,c.jsx(n.code,{children:`CmsIdTable`}),` across entity tables while returning fresh column builders on each call.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id`}),` — Primary key `,c.jsx(n.code,{children:`serial('id').primaryKey()`}),` via `,c.jsx(n.code,{children:`getCmsIdColumn()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus`}),` — `,c.jsx(n.code,{children:`text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)`}),` via `,c.jsx(n.code,{children:`getCmsSystemStatusColumn()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt`}),` — `,c.jsx(n.code,{children:`timestamp('created_at').defaultNow().notNull()`}),` via `,c.jsx(n.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt`}),` — `,c.jsx(n.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),` via `,c.jsx(n.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns } from '@dxtmisha/cms-api'

export const articles = pgTable('articles', {
  ...getCmsBaseColumns(),
  slug: text('slug').notNull()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};