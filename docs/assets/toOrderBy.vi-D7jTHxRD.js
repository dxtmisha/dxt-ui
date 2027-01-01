import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/toOrderBy - Chuẩn hóa sắp xếp SQL`}),`
`,c.jsx(t.h1,{id:`toorderby`,children:c.jsx(t.code,{children:`toOrderBy`})}),`
`,c.jsxs(t.p,{children:[`Chuẩn hóa một biểu thức Drizzle `,c.jsx(t.code,{children:`SQL`}),` đơn lẻ hoặc mảng biểu thức `,c.jsx(t.code,{children:`readonly SQL[]`}),` thành mảng không rỗng cho truy vấn PostgreSQL, tự động dùng sắp xếp tăng dần theo khóa chính bảng (`,c.jsx(t.code,{children:`[asc(table.id)]`}),`) khi `,c.jsx(t.code,{children:`orderBy`}),` bị bỏ qua hoặc là mảng rỗng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Schema bảng Drizzle có cột khóa chính `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Biểu thức sắp xếp SQL đơn lẻ hoặc mảng biểu thức tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly SQL[]`}),` — Mảng không rỗng các biểu thức sắp xếp SQL (mặc định là `,c.jsx(t.code,{children:`[asc(table.id)]`}),`).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { asc, desc } from 'drizzle-orm'
import { permissions, toOrderBy } from '@dxtmisha/cms-api'

toOrderBy(permissions)
// [asc(permissions.id)]

toOrderBy(permissions, desc(permissions.createdAt))
// [desc(permissions.createdAt)]

toOrderBy(permissions, [desc(permissions.createdAt), asc(permissions.code)])
// [desc(permissions.createdAt), asc(permissions.code)]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};