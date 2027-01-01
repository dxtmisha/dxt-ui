import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/resolveCmsConnection - Chuẩn hóa chuỗi kết nối`}),`
`,c.jsx(n.h1,{id:`resolvecmsconnection`,children:c.jsx(n.code,{children:`resolveCmsConnection`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa chuỗi kết nối PostgreSQL thành đối tượng để truyền qua spread vào `,c.jsx(n.code,{children:`CmsApiInitOptions`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cắt khoảng trắng`}),`: Loại bỏ khoảng trắng đầu/cuối cho chuỗi không rỗng và trả về `,c.jsx(n.code,{children:`{ connectionString }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trả về an toàn`}),`: Trả về `,c.jsx(n.code,{children:`{}`}),` khi `,c.jsx(n.code,{children:`connectionString`}),` không được truyền, là `,c.jsx(n.code,{children:`null`}),`, rỗng hoặc chỉ chứa khoảng trắng để tránh ghi đè cấu hình CSDL mặc định.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string | null`}),` — Chuỗi kết nối PostgreSQL gốc.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Pick<CmsApiInitOptions, 'connectionString'>`}),` — Đối tượng `,c.jsx(n.code,{children:`{ connectionString }`}),` hoặc `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resolveCmsConnection } from '@dxtmisha/cms-nitro'

resolveCmsConnection('  postgres://localhost:5432/cms  ') // { connectionString: 'postgres://localhost:5432/cms' }
resolveCmsConnection('   ') // {}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};