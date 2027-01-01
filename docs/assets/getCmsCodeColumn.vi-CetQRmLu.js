import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsCodeColumn - Cột mã định danh duy nhất`}),`
`,c.jsx(r.h1,{id:`getcmscodecolumn`,children:c.jsx(r.code,{children:`getCmsCodeColumn`})}),`
`,c.jsxs(r.p,{children:[`Trả về định nghĩa cột văn bản mã duy nhất `,c.jsx(r.code,{children:`code`}),` tiêu chuẩn (`,c.jsx(r.code,{children:`text('code').notNull().unique()`}),`) cho bảng PostgreSQL trong CMS, tương thích với lớp `,c.jsx(r.code,{children:`CmsDbCodeAbstract`}),`.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`code`}),` — Cột văn bản bắt buộc và duy nhất `,c.jsx(r.code,{children:`text('code').notNull().unique()`}),`.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsCodeColumn } from '@dxtmisha/cms-api'

export const roles = pgTable('roles', {
  ...getCmsBaseColumns(),
  ...getCmsCodeColumn()
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};