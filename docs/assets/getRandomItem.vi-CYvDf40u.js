import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getRandomItem - Lấy một phần tử ngẫu nhiên`}),`
`,c.jsx(t.h1,{id:`getrandomitem`,children:c.jsx(t.code,{children:`getRandomItem`})}),`
`,c.jsxs(t.p,{children:[`Trả về một phần tử ngẫu nhiên từ một mảng hoặc một đối tượng. Nếu mảng hoặc đối tượng rỗng hoặc không có giá trị, trả về `,c.jsx(t.code,{children:`undefined`}),`. Đối với các giá trị nguyên thủy, trả về chính giá trị đó.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | readonly T[] | Record<string, T> | null`}),` — (Tùy chọn) mảng, đối tượng hoặc giá trị đầu vào.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`T | undefined`}),` — phần tử ngẫu nhiên từ mảng hoặc đối tượng, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getRandomItem } from '@dxtmisha/functional-basic'

console.log(getRandomItem([1, 2, 3, 4, 5])) // Ví dụ: 3
console.log(getRandomItem({ a: 10, b: 20 })) // Ví dụ: 20
console.log(getRandomItem([])) // undefined
console.log(getRandomItem({})) // undefined
console.log(getRandomItem('text')) // 'text'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};