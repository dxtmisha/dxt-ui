import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isDifferent - Kiểm tra sự khác biệt của đối tượng`}),`
`,c.jsx(n.h1,{id:`isdifferent`,children:c.jsx(n.code,{children:`isDifferent`})}),`
`,c.jsx(n.p,{children:`So sánh nông các đối tượng hoặc mảng có thể thay đổi/readonly.`}),`
`,c.jsxs(n.p,{children:[`Hàm kiểm tra nhanh tính đồng nhất tham chiếu $O(1)$ trước. Nếu các tham chiếu khác nhau, hàm so sánh các khóa chuỗi riêng có thể liệt kê. Symbol và thuộc tính không thể liệt kê bị bỏ qua. Giá trị của các khóa khớp nhau được so sánh bằng `,c.jsx(n.code,{children:`Object.is`}),`: `,c.jsx(n.code,{children:`NaN`}),` bằng `,c.jsx(n.code,{children:`NaN`}),`, còn `,c.jsx(n.code,{children:`+0`}),` khác `,c.jsx(n.code,{children:`-0`}),`. Đối tượng lồng nhau và hàm được so sánh theo tham chiếu. Khóa bị thiếu khác với khóa tồn tại có giá trị `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Hai đầu vào nullish giống nhau trả về `,c.jsx(n.code,{children:`false`}),`; `,c.jsx(n.code,{children:`null`}),` khác `,c.jsx(n.code,{children:`undefined`}),`, đối tượng và mảng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: ObjectItem<T> | readonly T[] | null`}),` — Đối tượng hoặc mảng hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`old?: ObjectItem<T> | readonly T[] | null`}),` — Đối tượng hoặc mảng trước đó.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu tìm thấy sự khác biệt giữa hai đối tượng (về số lượng khóa, sự hiện diện của khóa hoặc giá trị của thuộc tính), hoặc `,c.jsx(n.code,{children:`false`}),` nếu chúng giống nhau.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isDifferent } from '@dxtmisha/functional-basic'

const oldState = { id: 1, active: false }
const newState = { id: 1, active: true }

// Đối tượng khác biệt tại trường phân tích \`active\`
console.log(isDifferent(newState, oldState)) // true

const sameState = { id: 1, active: false }

// Các khóa riêng có thể liệt kê và giá trị tương ứng khớp nhau
console.log(isDifferent(sameState, oldState)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};