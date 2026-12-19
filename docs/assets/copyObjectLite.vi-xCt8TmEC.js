import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/copyObjectLite - Sao chép nông đối tượng`}),`
`,c.jsx(n.h1,{id:`copyobjectlite`,children:c.jsx(n.code,{children:`copyObjectLite`})}),`
`,c.jsxs(n.p,{children:[`Tạo một bản sao nông (shallow copy) của một đối tượng đơn giản bằng cú pháp object spread. Nó có thể tùy chọn hợp nhất các thuộc tính bổ sung từ đối số thứ hai `,c.jsx(n.code,{children:`source`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Các thuộc tính riêng có thể liệt kê, bao gồm symbol và `,c.jsx(n.code,{children:`__proto__`}),`, được sao chép dưới dạng dữ liệu mà không thay đổi prototype chuẩn `,c.jsx(n.code,{children:`Object.prototype`}),` của kết quả.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsx(n.p,{children:`Vì đây là sao chép nông, các đối tượng và mảng lồng nhau sẽ được sao chép theo tham chiếu (reference), chứ không phải theo giá trị.`}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | null`}),` — Đối tượng cần sao chép.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`source?: Record<PropertyKey, unknown> | null`}),` — Các thuộc tính bổ sung để hợp nhất với đối tượng `,c.jsx(n.code,{children:`value`}),`. Các thuộc tính từ `,c.jsx(n.code,{children:`source`}),` sẽ ghi đè các thuộc tính từ `,c.jsx(n.code,{children:`value`}),` nếu chúng có cùng khóa (key).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`R`}),` (mặc định là `,c.jsx(n.code,{children:`T`}),`) — Bản sao nông mới của đối tượng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { copyObjectLite } from '@dxtmisha/functional-basic'

const original = { a: 1, b: { c: 2 } }

// Sao chép nông đơn giản
const copy = copyObjectLite(original)
console.log(copy.b === original.b) // true (tham chiếu đến cùng một đối tượng lồng nhau)

// Sao chép với các thuộc tính hợp nhất bổ sung
const merged = copyObjectLite(original, { a: 10, d: 4 })
console.log(merged) // { a: 10, b: { c: 2 }, d: 4 }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};