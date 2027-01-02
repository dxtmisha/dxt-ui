import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsCreatedOriginColumn - Cột khóa ngoại nguồn tạo bản ghi`}),`
`,c.jsx(t.h1,{id:`getcmscreatedorigincolumn`,children:c.jsx(t.code,{children:`getCmsCreatedOriginColumn`})}),`
`,c.jsxs(t.p,{children:[`Trả về định nghĩa cột khóa ngoại văn bản cho phép null `,c.jsx(t.code,{children:`createdOrigin`}),` tham chiếu tới `,c.jsx(t.code,{children:`createdOrigins.code`}),` (`,c.jsx(t.code,{children:`onUpdate: 'cascade'`}),`, `,c.jsx(t.code,{children:`onDelete: 'set null'`}),`) cho các bảng PostgreSQL hỗ trợ `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),`. Sử dụng tham chiếu trì hoãn (`,c.jsx(t.code,{children:`() => createdOrigins.code`}),`) giúp khởi tạo schema an toàn bất kể thứ tự nạp module.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin`}),` — Cột `,c.jsx(t.code,{children:`text('created_origin')`}),` cho phép null tham chiếu tới `,c.jsx(t.code,{children:`created_origins.code`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsCreatedOriginColumn } from '@dxtmisha/cms-api'

export const posts = pgTable('posts', {
  ...getCmsBaseColumns(),
  ...getCmsCreatedOriginColumn()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};