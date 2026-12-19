import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/removeCommonPrefix - Xóa tiền tố chung`}),`
`,c.jsx(n.h1,{id:`removecommonprefix`,children:c.jsx(n.code,{children:`removeCommonPrefix`})}),`
`,c.jsxs(n.p,{children:[`Xóa tiền tố chung khỏi phần đầu của chuỗi chính. Nếu `,c.jsx(n.code,{children:`mainString`}),` bắt đầu bằng toàn bộ `,c.jsx(n.code,{children:`prefix`}),` hoặc có chuỗi ký tự đầu trùng khớp một phần với `,c.jsx(n.code,{children:`prefix`}),`, các ký tự trùng khớp ở đầu sẽ bị loại bỏ và kết quả được tùy chọn cắt bỏ khoảng trắng ở hai đầu.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mainString?: string | null`}),` — Chuỗi chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string | null`}),` — Chuỗi tiền tố cần xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trim?: boolean = true`}),` — Nếu `,c.jsx(n.code,{children:`true`}),`, loại bỏ khoảng trắng ở đầu và cuối chuỗi kết quả (mặc định là `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Một chuỗi mới không có tiền tố chung.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { removeCommonPrefix } from '@dxtmisha/functional-basic'

console.log(removeCommonPrefix('Xin chào, thế giới!', 'Xin chào, ')) // 'thế giới!'
console.log(removeCommonPrefix('user_name', 'user_')) // 'name'
console.log(removeCommonPrefix('prefix   suffix   ', 'prefix', false)) // '   suffix   '
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};