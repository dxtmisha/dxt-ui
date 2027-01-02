import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/uniqueArray - Loại bỏ các phần tử trùng lặp khỏi mảng`}),`
`,c.jsx(t.h1,{id:`uniquearray`,children:c.jsx(t.code,{children:`uniqueArray`})}),`
`,c.jsx(t.p,{children:`Tạo một mảng mới chỉ chứa các phần tử duy nhất từ mảng gốc và giữ nguyên thứ tự xuất hiện đầu tiên của chúng.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: readonly T[] | null`}),` — Mảng đầu vào hoặc tập hợp chỉ đọc để loại bỏ trùng lặp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<T = unknown>`}),` — Kiểu phần tử của mảng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`T[]`}),` — Một mảng mới không chứa dữ liệu trùng lặp. Nếu đầu vào rỗng, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` hoặc không phải là mảng, trả về mảng rỗng `,c.jsx(t.code,{children:`[]`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uniqueArray } from '@dxtmisha/functional-basic'

const list = [1, 2, 2, 3, 1]
console.log(uniqueArray(list)) // [1, 2, 3]

// Hoạt động với mảng chỉ đọc (as const)
const readonlyList = ['a', 'b', 'a'] as const
console.log(uniqueArray(readonlyList)) // ['a', 'b']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};