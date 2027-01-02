import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getLast - Lấy phần tử cuối cùng`}),`
`,c.jsx(t.h1,{id:`getlast`,children:c.jsx(t.code,{children:`getLast`})}),`
`,c.jsx(t.p,{children:`Trả về phần tử cuối cùng của một mảng hoặc một đối tượng. Nếu giá trị là kiểu nguyên thủy, trả về chính giá trị đó.`}),`
`,c.jsxs(t.p,{children:[`Mảng và đối tượng rỗng, cũng như ô cuối cùng bị khuyết trong mảng, trả về `,c.jsx(t.code,{children:`undefined`}),`. Giá trị đối tượng tuân theo thứ tự `,c.jsx(t.code,{children:`Object.values`}),`: chỉ gồm thuộc tính riêng có thể liệt kê với khóa chuỗi; bỏ qua thuộc tính kế thừa và symbol.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | readonly T[] | Record<PropertyKey, T>`}),` — giá trị đầu vào.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`T`}),` — kiểu trả về được khai báo trong TypeScript cho phần tử cuối cùng hoặc giá trị đầu vào giữ nguyên. Khi chạy, tập hợp rỗng cũng có thể trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getLast } from '@dxtmisha/functional-basic'

console.log(getLast([1, 2, 3])) // 3
console.log(getLast({ a: 1, b: 2 })) // 2
console.log(getLast('string')) // 'string'
console.log(getLast([])) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};