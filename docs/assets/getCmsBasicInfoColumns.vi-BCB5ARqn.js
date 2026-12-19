import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/getCmsBasicInfoColumns - Các cột tên và mô tả`}),`
`,c.jsx(n.h1,{id:`getcmsbasicinfocolumns`,children:c.jsx(n.code,{children:`getCmsBasicInfoColumns`})}),`
`,c.jsxs(n.p,{children:[`Tổng hợp và trả về định nghĩa hai cột tiêu chuẩn `,c.jsx(n.code,{children:`name`}),` và `,c.jsx(n.code,{children:`description`}),` cho bảng PostgreSQL trong CMS bằng cách kết hợp `,c.jsx(n.code,{children:`getCmsNameColumn()`}),` và `,c.jsx(n.code,{children:`getCmsDescriptionColumn()`}),`. Khớp với hợp đồng dữ liệu của `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract`}),` (`,c.jsx(n.code,{children:`name: string`}),`, `,c.jsx(n.code,{children:`description: string | null`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name`}),` — Cột bắt buộc `,c.jsx(n.code,{children:`text('name').notNull()`}),` từ `,c.jsx(n.code,{children:`getCmsNameColumn()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description`}),` — Cột tùy chọn cho phép null `,c.jsx(n.code,{children:`text('description')`}),` từ `,c.jsx(n.code,{children:`getCmsDescriptionColumn()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsBasicInfoColumns } from '@dxtmisha/cms-api'

export const categories = pgTable('categories', {
  ...getCmsBaseColumns(),
  ...getCmsBasicInfoColumns()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};