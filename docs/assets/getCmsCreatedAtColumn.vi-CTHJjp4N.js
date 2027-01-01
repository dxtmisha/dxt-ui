import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsCreatedAtColumn - Cột thời gian tạo`}),`
`,c.jsx(t.h1,{id:`getcmscreatedatcolumn`,children:c.jsx(t.code,{children:`getCmsCreatedAtColumn`})}),`
`,c.jsxs(t.p,{children:[`Trả về định nghĩa cột dấu thời gian tạo bản ghi `,c.jsx(t.code,{children:`createdAt`}),` tiêu chuẩn (`,c.jsx(t.code,{children:`timestamp('created_at').defaultNow().notNull()`}),`) cho bảng thực thể và bảng liên kết CMS trong PostgreSQL.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt`}),` — Cột dấu thời gian bắt buộc `,c.jsx(t.code,{children:`timestamp('created_at').defaultNow().notNull()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { integer, pgTable } from 'drizzle-orm/pg-core'
import { getCmsCreatedAtColumn } from '@dxtmisha/cms-api'

export const userTags = pgTable('user_tags', {
  userId: integer('user_id').notNull(),
  ...getCmsCreatedAtColumn()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};