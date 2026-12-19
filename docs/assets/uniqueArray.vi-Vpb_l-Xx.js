import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/uniqueArray - Loại bỏ các phần tử trùng lặp khỏi mảng`}),`
`,c.jsx(n.h1,{id:`uniquearray`,children:c.jsx(n.code,{children:`uniqueArray`})}),`
`,c.jsx(n.p,{children:`Tạo một mảng mới chỉ chứa các phần tử duy nhất từ mảng gốc và giữ nguyên thứ tự xuất hiện đầu tiên của chúng.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: readonly T[] | null`}),` — Mảng đầu vào hoặc tập hợp chỉ đọc để loại bỏ trùng lặp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<T = unknown>`}),` — Kiểu phần tử của mảng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`T[]`}),` — Một mảng mới không chứa dữ liệu trùng lặp. Nếu đầu vào rỗng, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc không phải là mảng, trả về mảng rỗng `,c.jsx(n.code,{children:`[]`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uniqueArray } from '@dxtmisha/functional-basic'

const list = [1, 2, 2, 3, 1]
console.log(uniqueArray(list)) // [1, 2, 3]

// Hoạt động với mảng chỉ đọc (as const)
const readonlyList = ['a', 'b', 'a'] as const
console.log(uniqueArray(readonlyList)) // ['a', 'b']
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};