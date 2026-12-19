import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isString - Kiểm tra dữ liệu chuỗi ký tự`}),`
`,c.jsx(n.h1,{id:`isstring`,children:c.jsx(n.code,{children:`isString`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem giá trị được cung cấp có thuộc kiểu chuỗi (`,c.jsx(n.code,{children:`string`}),`) hay không.`]}),`
`,c.jsxs(n.p,{children:[`Sử dụng phép kiểm tra tiêu chuẩn `,c.jsx(n.code,{children:`typeof value === 'string'`}),` để xác nhận giá trị là kiểu chuỗi nguyên thủy, loại trừ các kiểu số, boolean, đối tượng, mảng, `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`value is string`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Trả về `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`value`}),` là một chuỗi, ngược lại là `,c.jsx(n.code,{children:`false`}),`. Đóng vai trò là bộ bảo vệ kiểu (type guard) trong TypeScript, thu hẹp kiểu của `,c.jsx(n.code,{children:`value`}),` thành `,c.jsx(n.code,{children:`string`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isString } from '@dxtmisha/functional-basic'

console.log(isString('Chào thế giới!')) // true
console.log(isString('')) // true (chuỗi rỗng vẫn là chuỗi hợp lệ)
console.log(isString()) // false

// Các kiểu dữ liệu không phải chuỗi
console.log(isString(123)) // false
console.log(isString(null)) // false
console.log(isString({})) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};