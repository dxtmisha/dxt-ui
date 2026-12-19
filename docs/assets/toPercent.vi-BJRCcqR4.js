import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toPercent - Tính tỷ lệ phần trăm từ một giá trị`}),`
`,c.jsx(n.h1,{id:`topercent`,children:c.jsx(n.code,{children:`toPercent`})}),`
`,c.jsx(n.p,{children:`Tính toán tỷ lệ của giá trị hiện tại so với giá trị tối đa. Trả về một số trong phạm vi từ 0 đến 1.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxValue: number`}),` — Giá trị tối đa có thể (100%).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — Giá trị hiện tại.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Kết quả dưới dạng phân số thập phân (ví dụ: `,c.jsx(n.code,{children:`0.5`}),` cho 50%).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toPercent } from '@dxtmisha/functional-basic'

console.log(toPercent(200, 100)) // 0.5
console.log(toPercent(100, 25)) // 0.25
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};