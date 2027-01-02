import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/resolveCmsConnection - Chuẩn hóa chuỗi kết nối`}),`
`,c.jsx(t.h1,{id:`resolvecmsconnection`,children:c.jsx(t.code,{children:`resolveCmsConnection`})}),`
`,c.jsxs(t.p,{children:[`Chuẩn hóa chuỗi kết nối PostgreSQL thành đối tượng để truyền qua spread vào `,c.jsx(t.code,{children:`CmsApiInitOptions`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cắt khoảng trắng`}),`: Loại bỏ khoảng trắng đầu/cuối cho chuỗi không rỗng và trả về `,c.jsx(t.code,{children:`{ connectionString }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trả về an toàn`}),`: Trả về `,c.jsx(t.code,{children:`{}`}),` khi `,c.jsx(t.code,{children:`connectionString`}),` không được truyền, là `,c.jsx(t.code,{children:`null`}),`, rỗng hoặc chỉ chứa khoảng trắng để tránh ghi đè cấu hình CSDL mặc định.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string | null`}),` — Chuỗi kết nối PostgreSQL gốc.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Pick<CmsApiInitOptions, 'connectionString'>`}),` — Đối tượng `,c.jsx(t.code,{children:`{ connectionString }`}),` hoặc `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resolveCmsConnection } from '@dxtmisha/cms-nitro'

resolveCmsConnection('  postgres://localhost:5432/cms  ') // { connectionString: 'postgres://localhost:5432/cms' }
resolveCmsConnection('   ') // {}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};