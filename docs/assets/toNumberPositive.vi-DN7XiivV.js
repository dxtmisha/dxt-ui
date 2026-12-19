import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toNumberPositive - Chuyển đổi sang số dương hữu hạn`}),`
`,c.jsx(n.h1,{id:`tonumberpositive`,children:c.jsx(n.code,{children:`toNumberPositive`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi giá trị đầu vào thành một số dương hữu hạn (`,c.jsx(n.code,{children:`> 0`}),`). Nếu giá trị không phải là một số dương hợp lệ, hàm sẽ trả về giá trị mặc định được chỉ định (mặc định là `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần chuyển đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue: number = 0`}),` — Giá trị mặc định nếu chuyển đổi thất bại hoặc số không phải là số dương.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Một số dương (`,c.jsx(n.code,{children:`> 0`}),`) hoặc giá trị mặc định.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberPositive } from '@dxtmisha/functional-basic'

console.log(toNumberPositive(15)) // 15
console.log(toNumberPositive('10')) // 10
console.log(toNumberPositive(-5)) // 0
console.log(toNumberPositive('invalid', 1)) // 1
console.log(toNumberPositive(undefined, 1)) // 1
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};