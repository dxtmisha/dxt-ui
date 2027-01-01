import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isDifferent - Kiểm tra sự khác biệt của đối tượng`}),`
`,c.jsx(t.h1,{id:`isdifferent`,children:c.jsx(t.code,{children:`isDifferent`})}),`
`,c.jsx(t.p,{children:`So sánh nông các đối tượng hoặc mảng có thể thay đổi/readonly.`}),`
`,c.jsxs(t.p,{children:[`Hàm kiểm tra nhanh tính đồng nhất tham chiếu $O(1)$ trước. Nếu các tham chiếu khác nhau, hàm so sánh các khóa chuỗi riêng có thể liệt kê. Symbol và thuộc tính không thể liệt kê bị bỏ qua. Giá trị của các khóa khớp nhau được so sánh bằng `,c.jsx(t.code,{children:`Object.is`}),`: `,c.jsx(t.code,{children:`NaN`}),` bằng `,c.jsx(t.code,{children:`NaN`}),`, còn `,c.jsx(t.code,{children:`+0`}),` khác `,c.jsx(t.code,{children:`-0`}),`. Đối tượng lồng nhau và hàm được so sánh theo tham chiếu. Khóa bị thiếu khác với khóa tồn tại có giá trị `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Hai đầu vào nullish giống nhau trả về `,c.jsx(t.code,{children:`false`}),`; `,c.jsx(t.code,{children:`null`}),` khác `,c.jsx(t.code,{children:`undefined`}),`, đối tượng và mảng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: ObjectItem<T> | readonly T[] | null`}),` — Đối tượng hoặc mảng hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`old?: ObjectItem<T> | readonly T[] | null`}),` — Đối tượng hoặc mảng trước đó.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu tìm thấy sự khác biệt giữa hai đối tượng (về số lượng khóa, sự hiện diện của khóa hoặc giá trị của thuộc tính), hoặc `,c.jsx(t.code,{children:`false`}),` nếu chúng giống nhau.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isDifferent } from '@dxtmisha/functional-basic'

const oldState = { id: 1, active: false }
const newState = { id: 1, active: true }

// Đối tượng khác biệt tại trường phân tích \`active\`
console.log(isDifferent(newState, oldState)) // true

const sameState = { id: 1, active: false }

// Các khóa riêng có thể liệt kê và giá trị tương ứng khớp nhau
console.log(isDifferent(sameState, oldState)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};