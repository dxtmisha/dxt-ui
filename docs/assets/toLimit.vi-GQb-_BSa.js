import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toLimit - Giới hạn kích thước danh sách`}),`
`,c.jsx(n.h1,{id:`tolimit`,children:c.jsx(n.code,{children:`toLimit`})}),`
`,c.jsxs(n.p,{children:[`Giới hạn và chuyển đổi tham số số lượng bản ghi thành số nguyên dương trong khoảng `,c.jsx(n.code,{children:`[1, maxLimit]`}),`. Nếu `,c.jsx(n.code,{children:`limit`}),` bị bỏ qua hoặc không phải là số hữu hạn (`,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, `,c.jsx(n.code,{children:`-Infinity`}),`), hàm trả về `,c.jsx(n.code,{children:`defaultLimit`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — Số lượng bản ghi được yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultLimit: number = 20`}),` — Giới hạn mặc định khi bị bỏ qua hoặc không hữu hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxLimit: number = 200`}),` — Giới hạn tối đa cho phép.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Giới hạn số nguyên đã được chuẩn hóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toLimit } from '@dxtmisha/functional-basic'

console.log(toLimit()) // 20
console.log(toLimit(0)) // 1
console.log(toLimit(15.9)) // 15
console.log(toLimit(500)) // 200
console.log(toLimit(500, 10, 50)) // 50
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};