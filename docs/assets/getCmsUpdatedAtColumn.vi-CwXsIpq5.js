import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsUpdatedAtColumn - Cột thời gian cập nhật`}),`
`,c.jsx(t.h1,{id:`getcmsupdatedatcolumn`,children:c.jsx(t.code,{children:`getCmsUpdatedAtColumn`})}),`
`,c.jsxs(t.p,{children:[`Trả về định nghĩa cột dấu thời gian cập nhật gần nhất `,c.jsx(t.code,{children:`updatedAt`}),` tiêu chuẩn (`,c.jsx(t.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),`) cho bảng PostgreSQL trong CMS.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt`}),` — Cột dấu thời gian bắt buộc `,c.jsx(t.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsIdColumn, getCmsUpdatedAtColumn } from '@dxtmisha/cms-api'

export const cacheEntries = pgTable('cache_entries', {
  ...getCmsIdColumn(),
  ...getCmsUpdatedAtColumn()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};