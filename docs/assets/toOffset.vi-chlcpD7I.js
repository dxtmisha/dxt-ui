import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toOffset - Chuyển đổi độ lệch thành số nguyên không âm`}),`
`,c.jsx(r.h1,{id:`tooffset`,children:c.jsx(r.code,{children:`toOffset`})}),`
`,c.jsxs(r.p,{children:[`Chuyển đổi tham số độ lệch (offset) thành số nguyên không âm. Nếu `,c.jsx(r.code,{children:`offset`}),` bị bỏ qua, không hữu hạn (`,c.jsx(r.code,{children:`NaN`}),`, `,c.jsx(r.code,{children:`Infinity`}),`, `,c.jsx(r.code,{children:`-Infinity`}),`) hoặc âm, hàm trả về `,c.jsx(r.code,{children:`0`}),`. Số thực dương sẽ được cắt bỏ phần thập phân.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`offset?: number`}),` — Độ lệch được yêu cầu.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`number`}),` — Độ lệch số nguyên không âm.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toOffset } from '@dxtmisha/functional-basic'

console.log(toOffset()) // 0
console.log(toOffset(-10)) // 0
console.log(toOffset(12.9)) // 12
console.log(toOffset(40)) // 40
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};