import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/getCmsBaseColumns - Các cột cơ sở cho bảng CMS`}),`
`,c.jsx(n.h1,{id:`getcmsbasecolumns`,children:c.jsx(n.code,{children:`getCmsBaseColumns`})}),`
`,c.jsxs(n.p,{children:[`Tổng hợp và trả về tập định nghĩa cột cơ sở tiêu chuẩn dùng chung cho các bảng PostgreSQL thực thể CMS (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),` và `,c.jsx(n.code,{children:`updatedAt`}),`) bằng cách kết hợp `,c.jsx(n.code,{children:`getCmsIdColumn()`}),`, `,c.jsx(n.code,{children:`getCmsSystemStatusColumn()`}),` và `,c.jsx(n.code,{children:`getCmsTimestampColumns()`}),`. Đảm bảo schema khớp với `,c.jsx(n.code,{children:`CmsIdTable`}),` và luôn tạo các builder cột Drizzle mới cho mỗi lần gọi.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id`}),` — Khóa chính `,c.jsx(n.code,{children:`serial('id').primaryKey()`}),` từ `,c.jsx(n.code,{children:`getCmsIdColumn()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus`}),` — `,c.jsx(n.code,{children:`text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)`}),` từ `,c.jsx(n.code,{children:`getCmsSystemStatusColumn()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt`}),` — `,c.jsx(n.code,{children:`timestamp('created_at').defaultNow().notNull()`}),` từ `,c.jsx(n.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt`}),` — `,c.jsx(n.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),` từ `,c.jsx(n.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns } from '@dxtmisha/cms-api'

export const articles = pgTable('articles', {
  ...getCmsBaseColumns(),
  slug: text('slug').notNull()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};