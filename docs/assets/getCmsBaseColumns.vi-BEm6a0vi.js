import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsBaseColumns - Các cột cơ sở cho bảng CMS`}),`
`,c.jsx(t.h1,{id:`getcmsbasecolumns`,children:c.jsx(t.code,{children:`getCmsBaseColumns`})}),`
`,c.jsxs(t.p,{children:[`Tổng hợp và trả về tập định nghĩa cột cơ sở tiêu chuẩn dùng chung cho các bảng PostgreSQL thực thể CMS (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),` và `,c.jsx(t.code,{children:`updatedAt`}),`) bằng cách kết hợp `,c.jsx(t.code,{children:`getCmsIdColumn()`}),`, `,c.jsx(t.code,{children:`getCmsSystemStatusColumn()`}),` và `,c.jsx(t.code,{children:`getCmsTimestampColumns()`}),`. Đảm bảo schema khớp với `,c.jsx(t.code,{children:`CmsIdTable`}),` và luôn tạo các builder cột Drizzle mới cho mỗi lần gọi.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id`}),` — Khóa chính `,c.jsx(t.code,{children:`serial('id').primaryKey()`}),` từ `,c.jsx(t.code,{children:`getCmsIdColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus`}),` — `,c.jsx(t.code,{children:`text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)`}),` từ `,c.jsx(t.code,{children:`getCmsSystemStatusColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt`}),` — `,c.jsx(t.code,{children:`timestamp('created_at').defaultNow().notNull()`}),` từ `,c.jsx(t.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt`}),` — `,c.jsx(t.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),` từ `,c.jsx(t.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns } from '@dxtmisha/cms-api'

export const articles = pgTable('articles', {
  ...getCmsBaseColumns(),
  slug: text('slug').notNull()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};