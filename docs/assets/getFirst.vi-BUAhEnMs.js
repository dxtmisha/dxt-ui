import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getFirst - Lấy phần tử đầu tiên`}),`
`,c.jsx(r.h1,{id:`getfirst`,children:c.jsx(r.code,{children:`getFirst`})}),`
`,c.jsx(r.p,{children:`Trả về phần tử đầu tiên của mảng hoặc giá trị thuộc tính riêng có thể liệt kê với khóa chuỗi đầu tiên của đối tượng. Đầu vào không phải đối tượng được trả về nguyên vẹn.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: T | readonly T[] | Record<PropertyKey, T>`}),` — giá trị đầu vào.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`T`}),` — kiểu kết quả được khai báo: phần tử đầu tiên hoặc đầu vào gốc không phải đối tượng. Khi chạy, mảng và đối tượng rỗng, cũng như đầu vào bị bỏ qua, trả về `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getFirst } from '@dxtmisha/functional-basic'

console.log(getFirst([1, 2, 3])) // 1
console.log(getFirst({ a: 1, b: 2 })) // 1
console.log(getFirst('string')) // 'string'
console.log(getFirst([])) // undefined
console.log(getFirst({})) // undefined
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};