import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/removeCommonPrefix - Xóa tiền tố chung`}),`
`,c.jsx(t.h1,{id:`removecommonprefix`,children:c.jsx(t.code,{children:`removeCommonPrefix`})}),`
`,c.jsxs(t.p,{children:[`Xóa tiền tố chung khỏi phần đầu của chuỗi chính. Nếu `,c.jsx(t.code,{children:`mainString`}),` bắt đầu bằng toàn bộ `,c.jsx(t.code,{children:`prefix`}),` hoặc có chuỗi ký tự đầu trùng khớp một phần với `,c.jsx(t.code,{children:`prefix`}),`, các ký tự trùng khớp ở đầu sẽ bị loại bỏ và kết quả được tùy chọn cắt bỏ khoảng trắng ở hai đầu.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mainString?: string | null`}),` — Chuỗi chính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string | null`}),` — Chuỗi tiền tố cần xóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trim?: boolean = true`}),` — Nếu `,c.jsx(t.code,{children:`true`}),`, loại bỏ khoảng trắng ở đầu và cuối chuỗi kết quả (mặc định là `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Một chuỗi mới không có tiền tố chung.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { removeCommonPrefix } from '@dxtmisha/functional-basic'

console.log(removeCommonPrefix('Xin chào, thế giới!', 'Xin chào, ')) // 'thế giới!'
console.log(removeCommonPrefix('user_name', 'user_')) // 'name'
console.log(removeCommonPrefix('prefix   suffix   ', 'prefix', false)) // '   suffix   '
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};