import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/getCmsCreatedAtColumn - Cột thời gian tạo`}),`
`,c.jsx(n.h1,{id:`getcmscreatedatcolumn`,children:c.jsx(n.code,{children:`getCmsCreatedAtColumn`})}),`
`,c.jsxs(n.p,{children:[`Trả về định nghĩa cột dấu thời gian tạo bản ghi `,c.jsx(n.code,{children:`createdAt`}),` tiêu chuẩn (`,c.jsx(n.code,{children:`timestamp('created_at').defaultNow().notNull()`}),`) cho bảng thực thể và bảng liên kết CMS trong PostgreSQL.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt`}),` — Cột dấu thời gian bắt buộc `,c.jsx(n.code,{children:`timestamp('created_at').defaultNow().notNull()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { integer, pgTable } from 'drizzle-orm/pg-core'
import { getCmsCreatedAtColumn } from '@dxtmisha/cms-api'

export const userTags = pgTable('user_tags', {
  userId: integer('user_id').notNull(),
  ...getCmsCreatedAtColumn()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};