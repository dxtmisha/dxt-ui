import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getLast - Lấy phần tử cuối cùng`}),`
`,c.jsx(r.h1,{id:`getlast`,children:c.jsx(r.code,{children:`getLast`})}),`
`,c.jsx(r.p,{children:`Trả về phần tử cuối cùng của một mảng hoặc một đối tượng. Nếu giá trị là kiểu nguyên thủy, trả về chính giá trị đó.`}),`
`,c.jsxs(r.p,{children:[`Mảng và đối tượng rỗng, cũng như ô cuối cùng bị khuyết trong mảng, trả về `,c.jsx(r.code,{children:`undefined`}),`. Giá trị đối tượng tuân theo thứ tự `,c.jsx(r.code,{children:`Object.values`}),`: chỉ gồm thuộc tính riêng có thể liệt kê với khóa chuỗi; bỏ qua thuộc tính kế thừa và symbol.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: T | readonly T[] | Record<PropertyKey, T>`}),` — giá trị đầu vào.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`T`}),` — kiểu trả về được khai báo trong TypeScript cho phần tử cuối cùng hoặc giá trị đầu vào giữ nguyên. Khi chạy, tập hợp rỗng cũng có thể trả về `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getLast } from '@dxtmisha/functional-basic'

console.log(getLast([1, 2, 3])) // 3
console.log(getLast({ a: 1, b: 2 })) // 2
console.log(getLast('string')) // 'string'
console.log(getLast([])) // undefined
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};