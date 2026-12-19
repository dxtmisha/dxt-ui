import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getRandomItem - Lấy một phần tử ngẫu nhiên`}),`
`,c.jsx(n.h1,{id:`getrandomitem`,children:c.jsx(n.code,{children:`getRandomItem`})}),`
`,c.jsxs(n.p,{children:[`Trả về một phần tử ngẫu nhiên từ một mảng hoặc một đối tượng. Nếu mảng hoặc đối tượng rỗng hoặc không có giá trị, trả về `,c.jsx(n.code,{children:`undefined`}),`. Đối với các giá trị nguyên thủy, trả về chính giá trị đó.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | readonly T[] | Record<string, T> | null`}),` — (Tùy chọn) mảng, đối tượng hoặc giá trị đầu vào.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`T | undefined`}),` — phần tử ngẫu nhiên từ mảng hoặc đối tượng, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getRandomItem } from '@dxtmisha/functional-basic'

console.log(getRandomItem([1, 2, 3, 4, 5])) // Ví dụ: 3
console.log(getRandomItem({ a: 10, b: 20 })) // Ví dụ: 20
console.log(getRandomItem([])) // undefined
console.log(getRandomItem({})) // undefined
console.log(getRandomItem('text')) // 'text'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};