import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsIdColumn - Cột khóa chính ID`}),`
`,c.jsx(r.h1,{id:`getcmsidcolumn`,children:c.jsx(r.code,{children:`getCmsIdColumn`})}),`
`,c.jsxs(r.p,{children:[`Trả về định nghĩa cột khóa chính tự tăng `,c.jsx(r.code,{children:`id`}),` tiêu chuẩn (`,c.jsx(r.code,{children:`serial('id').primaryKey()`}),`) cho bảng PostgreSQL trong CMS.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`id`}),` — Khóa chính `,c.jsx(r.code,{children:`serial('id').primaryKey()`}),`.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsIdColumn } from '@dxtmisha/cms-api'

export const logs = pgTable('logs', {
  ...getCmsIdColumn(),
  message: text('message').notNull()
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};