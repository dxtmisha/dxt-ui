import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getRandomItem - Lấy một phần tử ngẫu nhiên`}),`
`,c.jsx(r.h1,{id:`getrandomitem`,children:c.jsx(r.code,{children:`getRandomItem`})}),`
`,c.jsxs(r.p,{children:[`Trả về một phần tử ngẫu nhiên từ một mảng hoặc một đối tượng. Nếu mảng hoặc đối tượng rỗng hoặc không có giá trị, trả về `,c.jsx(r.code,{children:`undefined`}),`. Đối với các giá trị nguyên thủy, trả về chính giá trị đó.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: T | readonly T[] | Record<string, T> | null`}),` — (Tùy chọn) mảng, đối tượng hoặc giá trị đầu vào.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`T | undefined`}),` — phần tử ngẫu nhiên từ mảng hoặc đối tượng, hoặc `,c.jsx(r.code,{children:`undefined`}),` nếu rỗng.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getRandomItem } from '@dxtmisha/functional-basic'

console.log(getRandomItem([1, 2, 3, 4, 5])) // Ví dụ: 3
console.log(getRandomItem({ a: 10, b: 20 })) // Ví dụ: 20
console.log(getRandomItem([])) // undefined
console.log(getRandomItem({})) // undefined
console.log(getRandomItem('text')) // 'text'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};