import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/copyObjectLite - Sao chép nông đối tượng`}),`
`,c.jsx(t.h1,{id:`copyobjectlite`,children:c.jsx(t.code,{children:`copyObjectLite`})}),`
`,c.jsxs(t.p,{children:[`Tạo một bản sao nông (shallow copy) của một đối tượng đơn giản bằng cú pháp object spread. Nó có thể tùy chọn hợp nhất các thuộc tính bổ sung từ đối số thứ hai `,c.jsx(t.code,{children:`source`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Các thuộc tính riêng có thể liệt kê, bao gồm symbol và `,c.jsx(t.code,{children:`__proto__`}),`, được sao chép dưới dạng dữ liệu mà không thay đổi prototype chuẩn `,c.jsx(t.code,{children:`Object.prototype`}),` của kết quả.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:`Vì đây là sao chép nông, các đối tượng và mảng lồng nhau sẽ được sao chép theo tham chiếu (reference), chứ không phải theo giá trị.`}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | null`}),` — Đối tượng cần sao chép.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`source?: Record<PropertyKey, unknown> | null`}),` — Các thuộc tính bổ sung để hợp nhất với đối tượng `,c.jsx(t.code,{children:`value`}),`. Các thuộc tính từ `,c.jsx(t.code,{children:`source`}),` sẽ ghi đè các thuộc tính từ `,c.jsx(t.code,{children:`value`}),` nếu chúng có cùng khóa (key).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`R`}),` (mặc định là `,c.jsx(t.code,{children:`T`}),`) — Bản sao nông mới của đối tượng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { copyObjectLite } from '@dxtmisha/functional-basic'

const original = { a: 1, b: { c: 2 } }

// Sao chép nông đơn giản
const copy = copyObjectLite(original)
console.log(copy.b === original.b) // true (tham chiếu đến cùng một đối tượng lồng nhau)

// Sao chép với các thuộc tính hợp nhất bổ sung
const merged = copyObjectLite(original, { a: 10, d: 4 })
console.log(merged) // { a: 10, b: { c: 2 }, d: 4 }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};