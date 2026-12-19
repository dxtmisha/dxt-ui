import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/getCmsCreatedOriginColumn - Cột khóa ngoại nguồn tạo bản ghi`}),`
`,c.jsx(n.h1,{id:`getcmscreatedorigincolumn`,children:c.jsx(n.code,{children:`getCmsCreatedOriginColumn`})}),`
`,c.jsxs(n.p,{children:[`Trả về định nghĩa cột khóa ngoại văn bản cho phép null `,c.jsx(n.code,{children:`createdOrigin`}),` tham chiếu tới `,c.jsx(n.code,{children:`createdOrigins.code`}),` (`,c.jsx(n.code,{children:`onUpdate: 'cascade'`}),`, `,c.jsx(n.code,{children:`onDelete: 'set null'`}),`) cho các bảng PostgreSQL hỗ trợ `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),`. Sử dụng tham chiếu trì hoãn (`,c.jsx(n.code,{children:`() => createdOrigins.code`}),`) giúp khởi tạo schema an toàn bất kể thứ tự nạp module.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin`}),` — Cột `,c.jsx(n.code,{children:`text('created_origin')`}),` cho phép null tham chiếu tới `,c.jsx(n.code,{children:`created_origins.code`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsCreatedOriginColumn } from '@dxtmisha/cms-api'

export const posts = pgTable('posts', {
  ...getCmsBaseColumns(),
  ...getCmsCreatedOriginColumn()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};