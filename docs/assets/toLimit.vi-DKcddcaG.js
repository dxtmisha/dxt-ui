import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toLimit - Giới hạn kích thước danh sách`}),`
`,c.jsx(t.h1,{id:`tolimit`,children:c.jsx(t.code,{children:`toLimit`})}),`
`,c.jsxs(t.p,{children:[`Giới hạn và chuyển đổi tham số số lượng bản ghi thành số nguyên dương trong khoảng `,c.jsx(t.code,{children:`[1, maxLimit]`}),`. Nếu `,c.jsx(t.code,{children:`limit`}),` bị bỏ qua hoặc không phải là số hữu hạn (`,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, `,c.jsx(t.code,{children:`-Infinity`}),`), hàm trả về `,c.jsx(t.code,{children:`defaultLimit`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — Số lượng bản ghi được yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultLimit: number = 20`}),` — Giới hạn mặc định khi bị bỏ qua hoặc không hữu hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxLimit: number = 200`}),` — Giới hạn tối đa cho phép.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number`}),` — Giới hạn số nguyên đã được chuẩn hóa.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toLimit } from '@dxtmisha/functional-basic'

console.log(toLimit()) // 20
console.log(toLimit(0)) // 1
console.log(toLimit(15.9)) // 15
console.log(toLimit(500)) // 200
console.log(toLimit(500, 10, 50)) // 50
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};