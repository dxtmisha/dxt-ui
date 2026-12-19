import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/random - Tạo số ngẫu nhiên`}),`
`,c.jsx(n.h1,{id:`random`,children:c.jsx(n.code,{children:`random`})}),`
`,c.jsxs(n.p,{children:[`Tạo và trả về một số nguyên ngẫu nhiên trong phạm vi được chỉ định từ `,c.jsx(n.code,{children:`min`}),` đến `,c.jsx(n.code,{children:`max`}),` (bao gồm cả hai giá trị).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min: number`}),` — Giá trị nhỏ nhất có thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max: number`}),` — Giá trị lớn nhất có thể.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Một số nguyên ngẫu nhiên trong phạm vi `,c.jsx(n.code,{children:`[min, max]`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { random } from '@dxtmisha/functional-basic'

// Số nguyên ngẫu nhiên từ 1 đến 10 (bao gồm cả hai giá trị)
console.log(random(1, 10)) // ví dụ: 7

// Phạm vi số âm hoặc qua số 0
console.log(random(-5, 5)) // ví dụ: -2

// Phạm vi với min và max giống nhau
console.log(random(42, 42)) // 42
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};