import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getFirst - Lấy phần tử đầu tiên`}),`
`,c.jsx(t.h1,{id:`getfirst`,children:c.jsx(t.code,{children:`getFirst`})}),`
`,c.jsx(t.p,{children:`Trả về phần tử đầu tiên của mảng hoặc giá trị thuộc tính riêng có thể liệt kê với khóa chuỗi đầu tiên của đối tượng. Đầu vào không phải đối tượng được trả về nguyên vẹn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | readonly T[] | Record<PropertyKey, T>`}),` — giá trị đầu vào.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`T`}),` — kiểu kết quả được khai báo: phần tử đầu tiên hoặc đầu vào gốc không phải đối tượng. Khi chạy, mảng và đối tượng rỗng, cũng như đầu vào bị bỏ qua, trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getFirst } from '@dxtmisha/functional-basic'

console.log(getFirst([1, 2, 3])) // 1
console.log(getFirst({ a: 1, b: 2 })) // 1
console.log(getFirst('string')) // 'string'
console.log(getFirst([])) // undefined
console.log(getFirst({})) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};