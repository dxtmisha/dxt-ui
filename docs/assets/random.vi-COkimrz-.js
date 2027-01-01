import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/random - Tạo số ngẫu nhiên`}),`
`,c.jsx(r.h1,{id:`random`,children:c.jsx(r.code,{children:`random`})}),`
`,c.jsxs(r.p,{children:[`Tạo và trả về một số nguyên ngẫu nhiên trong phạm vi được chỉ định từ `,c.jsx(r.code,{children:`min`}),` đến `,c.jsx(r.code,{children:`max`}),` (bao gồm cả hai giá trị).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`min: number`}),` — Giá trị nhỏ nhất có thể.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`max: number`}),` — Giá trị lớn nhất có thể.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`number`}),` — Một số nguyên ngẫu nhiên trong phạm vi `,c.jsx(r.code,{children:`[min, max]`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { random } from '@dxtmisha/functional-basic'

// Số nguyên ngẫu nhiên từ 1 đến 10 (bao gồm cả hai giá trị)
console.log(random(1, 10)) // ví dụ: 7

// Phạm vi số âm hoặc qua số 0
console.log(random(-5, 5)) // ví dụ: -2

// Phạm vi với min và max giống nhau
console.log(random(42, 42)) // 42
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};