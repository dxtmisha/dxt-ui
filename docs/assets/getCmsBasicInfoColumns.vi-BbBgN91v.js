import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsBasicInfoColumns - Các cột tên và mô tả`}),`
`,c.jsx(t.h1,{id:`getcmsbasicinfocolumns`,children:c.jsx(t.code,{children:`getCmsBasicInfoColumns`})}),`
`,c.jsxs(t.p,{children:[`Tổng hợp và trả về định nghĩa hai cột tiêu chuẩn `,c.jsx(t.code,{children:`name`}),` và `,c.jsx(t.code,{children:`description`}),` cho bảng PostgreSQL trong CMS bằng cách kết hợp `,c.jsx(t.code,{children:`getCmsNameColumn()`}),` và `,c.jsx(t.code,{children:`getCmsDescriptionColumn()`}),`. Khớp với hợp đồng dữ liệu của `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract`}),` (`,c.jsx(t.code,{children:`name: string`}),`, `,c.jsx(t.code,{children:`description: string | null`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name`}),` — Cột bắt buộc `,c.jsx(t.code,{children:`text('name').notNull()`}),` từ `,c.jsx(t.code,{children:`getCmsNameColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description`}),` — Cột tùy chọn cho phép null `,c.jsx(t.code,{children:`text('description')`}),` từ `,c.jsx(t.code,{children:`getCmsDescriptionColumn()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsBasicInfoColumns } from '@dxtmisha/cms-api'

export const categories = pgTable('categories', {
  ...getCmsBaseColumns(),
  ...getCmsBasicInfoColumns()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};