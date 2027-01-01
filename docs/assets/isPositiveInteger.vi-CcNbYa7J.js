import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isPositiveInteger - Kiểm tra số nguyên dương an toàn`}),`
`,c.jsx(t.h1,{id:`ispositiveinteger`,children:c.jsx(t.code,{children:`isPositiveInteger`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem một giá trị có phải là số nguyên dương an toàn lớn hơn `,c.jsx(t.code,{children:`0`}),` hay không.`]}),`
`,c.jsxs(t.p,{children:[`Hàm kiểm tra `,c.jsx(t.code,{children:`typeof value === 'number'`}),`, gọi `,c.jsx(t.code,{children:`Number.isSafeInteger(value)`}),` và đảm bảo `,c.jsx(t.code,{children:`value > 0`}),`. Các giá trị như `,c.jsx(t.code,{children:`0`}),`, số âm, số thập phân, `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, số nguyên vượt ngưỡng an toàn (`,c.jsx(t.code,{children:`Number.MAX_SAFE_INTEGER`}),`), chuỗi, `,c.jsx(t.code,{children:`bigint`}),`, `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),` đều trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị bất kỳ cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is number`}),`) — `,c.jsx(t.code,{children:`true`}),` nếu giá trị là số nguyên dương an toàn, ngược lại là `,c.jsx(t.code,{children:`false`}),`. Đóng vai trò là type guard trong TypeScript giúp thu hẹp kiểu về `,c.jsx(t.code,{children:`number`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isPositiveInteger } from '@dxtmisha/functional-basic'

console.log(isPositiveInteger(1)) // true
console.log(isPositiveInteger(42)) // true
console.log(isPositiveInteger(0)) // false
console.log(isPositiveInteger(-5)) // false
console.log(isPositiveInteger(1.5)) // false
console.log(isPositiveInteger('1')) // false
console.log(isPositiveInteger(null)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};