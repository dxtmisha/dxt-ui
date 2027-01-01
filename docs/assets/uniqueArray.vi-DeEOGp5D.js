import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/uniqueArray - Loại bỏ các phần tử trùng lặp khỏi mảng`}),`
`,c.jsx(r.h1,{id:`uniquearray`,children:c.jsx(r.code,{children:`uniqueArray`})}),`
`,c.jsx(r.p,{children:`Tạo một mảng mới chỉ chứa các phần tử duy nhất từ mảng gốc và giữ nguyên thứ tự xuất hiện đầu tiên của chúng.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: readonly T[] | null`}),` — Mảng đầu vào hoặc tập hợp chỉ đọc để loại bỏ trùng lặp.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`<T = unknown>`}),` — Kiểu phần tử của mảng.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`T[]`}),` — Một mảng mới không chứa dữ liệu trùng lặp. Nếu đầu vào rỗng, `,c.jsx(r.code,{children:`null`}),`, `,c.jsx(r.code,{children:`undefined`}),` hoặc không phải là mảng, trả về mảng rỗng `,c.jsx(r.code,{children:`[]`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { uniqueArray } from '@dxtmisha/functional-basic'

const list = [1, 2, 2, 3, 1]
console.log(uniqueArray(list)) // [1, 2, 3]

// Hoạt động với mảng chỉ đọc (as const)
const readonlyList = ['a', 'b', 'a'] as const
console.log(uniqueArray(readonlyList)) // ['a', 'b']
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};