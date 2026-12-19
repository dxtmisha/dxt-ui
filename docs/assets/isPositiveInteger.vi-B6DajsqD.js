import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isPositiveInteger - Kiểm tra số nguyên dương an toàn`}),`
`,c.jsx(n.h1,{id:`ispositiveinteger`,children:c.jsx(n.code,{children:`isPositiveInteger`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem một giá trị có phải là số nguyên dương an toàn lớn hơn `,c.jsx(n.code,{children:`0`}),` hay không.`]}),`
`,c.jsxs(n.p,{children:[`Hàm kiểm tra `,c.jsx(n.code,{children:`typeof value === 'number'`}),`, gọi `,c.jsx(n.code,{children:`Number.isSafeInteger(value)`}),` và đảm bảo `,c.jsx(n.code,{children:`value > 0`}),`. Các giá trị như `,c.jsx(n.code,{children:`0`}),`, số âm, số thập phân, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, số nguyên vượt ngưỡng an toàn (`,c.jsx(n.code,{children:`Number.MAX_SAFE_INTEGER`}),`), chuỗi, `,c.jsx(n.code,{children:`bigint`}),`, `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),` đều trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị bất kỳ cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is number`}),`) — `,c.jsx(n.code,{children:`true`}),` nếu giá trị là số nguyên dương an toàn, ngược lại là `,c.jsx(n.code,{children:`false`}),`. Đóng vai trò là type guard trong TypeScript giúp thu hẹp kiểu về `,c.jsx(n.code,{children:`number`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isPositiveInteger } from '@dxtmisha/functional-basic'

console.log(isPositiveInteger(1)) // true
console.log(isPositiveInteger(42)) // true
console.log(isPositiveInteger(0)) // false
console.log(isPositiveInteger(-5)) // false
console.log(isPositiveInteger(1.5)) // false
console.log(isPositiveInteger('1')) // false
console.log(isPositiveInteger(null)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};