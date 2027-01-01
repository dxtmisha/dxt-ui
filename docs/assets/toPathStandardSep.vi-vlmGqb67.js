import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/toPathStandardSep - Chuyển đổi dấu phân cách đường dẫn`}),`
`,c.jsx(n.h1,{id:`topathstandardsep`,children:c.jsx(n.code,{children:`toPathStandardSep`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`toPathStandardSep`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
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
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Trên Windows:
toPathStandardSep('src/components/button') // 'src\\\\components\\\\button'

// Trên Unix:
toPathStandardSep('src/components/button') // 'src/components/button'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};