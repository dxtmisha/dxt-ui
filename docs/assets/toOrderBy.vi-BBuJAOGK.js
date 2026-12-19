import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/toOrderBy - Chuẩn hóa sắp xếp SQL`}),`
`,c.jsx(n.h1,{id:`toorderby`,children:c.jsx(n.code,{children:`toOrderBy`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa một biểu thức Drizzle `,c.jsx(n.code,{children:`SQL`}),` đơn lẻ hoặc mảng biểu thức `,c.jsx(n.code,{children:`readonly SQL[]`}),` thành mảng không rỗng cho truy vấn PostgreSQL, tự động dùng sắp xếp tăng dần theo khóa chính bảng (`,c.jsx(n.code,{children:`[asc(table.id)]`}),`) khi `,c.jsx(n.code,{children:`orderBy`}),` bị bỏ qua hoặc là mảng rỗng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — Schema bảng Drizzle có cột khóa chính `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Biểu thức sắp xếp SQL đơn lẻ hoặc mảng biểu thức tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`readonly SQL[]`}),` — Mảng không rỗng các biểu thức sắp xếp SQL (mặc định là `,c.jsx(n.code,{children:`[asc(table.id)]`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { asc, desc } from 'drizzle-orm'
import { permissions, toOrderBy } from '@dxtmisha/cms-api'

toOrderBy(permissions)
// [asc(permissions.id)]

toOrderBy(permissions, desc(permissions.createdAt))
// [desc(permissions.createdAt)]

toOrderBy(permissions, [desc(permissions.createdAt), asc(permissions.code)])
// [desc(permissions.createdAt), asc(permissions.code)]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};