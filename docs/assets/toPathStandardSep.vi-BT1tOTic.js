import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Functions/toPathStandardSep - Chuyển đổi dấu phân cách đường dẫn`}),`
`,c.jsx(n.h1,{id:`topathstandardsep`,children:c.jsx(n.code,{children:`toPathStandardSep`})}),`
`,c.jsx(n.p,{children:`Hàm chuyển đổi các dấu gạch chéo xuôi trong một chuỗi đường dẫn thành dấu phân cách đường dẫn tiêu chuẩn của hệ điều hành hiện tại.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — chuỗi đường dẫn đầu vào.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — đường dẫn với các dấu phân cách tiêu chuẩn.`]}),`
`,c.jsx(n.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm sử dụng biểu thức chính quy để tìm tất cả các dấu gạch chéo xuôi (`,c.jsx(n.code,{children:`/`}),`) trong chuỗi đầu vào và thay thế chúng bằng dấu phân cách dành riêng cho nền tảng (`,c.jsx(n.code,{children:`path.sep`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toPathStandardSep } from '@dxtmisha/scripts'

// Trên Windows:
toPathStandardSep('src/components/button') // 'src\\\\components\\\\button'

// Trên Unix:
toPathStandardSep('src/components/button') // 'src/components/button'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};