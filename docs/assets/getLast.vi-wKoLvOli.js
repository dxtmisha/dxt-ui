import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getLast - Lấy phần tử cuối cùng`}),`
`,c.jsx(n.h1,{id:`getlast`,children:c.jsx(n.code,{children:`getLast`})}),`
`,c.jsx(n.p,{children:`Trả về phần tử cuối cùng của một mảng hoặc một đối tượng. Nếu giá trị là kiểu nguyên thủy, trả về chính giá trị đó.`}),`
`,c.jsxs(n.p,{children:[`Mảng và đối tượng rỗng, cũng như ô cuối cùng bị khuyết trong mảng, trả về `,c.jsx(n.code,{children:`undefined`}),`. Giá trị đối tượng tuân theo thứ tự `,c.jsx(n.code,{children:`Object.values`}),`: chỉ gồm thuộc tính riêng có thể liệt kê với khóa chuỗi; bỏ qua thuộc tính kế thừa và symbol.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | readonly T[] | Record<PropertyKey, T>`}),` — giá trị đầu vào.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`T`}),` — kiểu trả về được khai báo trong TypeScript cho phần tử cuối cùng hoặc giá trị đầu vào giữ nguyên. Khi chạy, tập hợp rỗng cũng có thể trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getLast } from '@dxtmisha/functional-basic'

console.log(getLast([1, 2, 3])) // 3
console.log(getLast({ a: 1, b: 2 })) // 2
console.log(getLast('string')) // 'string'
console.log(getLast([])) // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};