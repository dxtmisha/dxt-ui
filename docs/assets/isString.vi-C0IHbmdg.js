import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isString - Kiểm tra dữ liệu chuỗi ký tự`}),`
`,c.jsx(t.h1,{id:`isstring`,children:c.jsx(t.code,{children:`isString`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem giá trị được cung cấp có thuộc kiểu chuỗi (`,c.jsx(t.code,{children:`string`}),`) hay không.`]}),`
`,c.jsxs(t.p,{children:[`Sử dụng phép kiểm tra tiêu chuẩn `,c.jsx(t.code,{children:`typeof value === 'string'`}),` để xác nhận giá trị là kiểu chuỗi nguyên thủy, loại trừ các kiểu số, boolean, đối tượng, mảng, `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`value is string`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Trả về `,c.jsx(t.code,{children:`true`}),` nếu `,c.jsx(t.code,{children:`value`}),` là một chuỗi, ngược lại là `,c.jsx(t.code,{children:`false`}),`. Đóng vai trò là bộ bảo vệ kiểu (type guard) trong TypeScript, thu hẹp kiểu của `,c.jsx(t.code,{children:`value`}),` thành `,c.jsx(t.code,{children:`string`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isString } from '@dxtmisha/functional-basic'

console.log(isString('Chào thế giới!')) // true
console.log(isString('')) // true (chuỗi rỗng vẫn là chuỗi hợp lệ)
console.log(isString()) // false

// Các kiểu dữ liệu không phải chuỗi
console.log(isString(123)) // false
console.log(isString(null)) // false
console.log(isString({})) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};