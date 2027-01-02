import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFloat - Kiểm tra xem giá trị có phải là số hoặc số thực không`}),`
`,c.jsx(t.h1,{id:`isfloat`,children:c.jsx(t.code,{children:`isFloat`})}),`
`,c.jsxs(t.p,{children:[`Chấp nhận số JavaScript hữu hạn (kể cả số nguyên) và chuỗi thập phân sau khi loại bỏ khoảng trắng ở hai đầu. Chuỗi có thể bắt đầu bằng dấu `,c.jsx(t.code,{children:`+`}),` hoặc `,c.jsx(t.code,{children:`-`}),`, phải có chữ số trước dấu chấm và phải có chữ số sau dấu chấm nếu có.`]}),`
`,c.jsxs(t.p,{children:[`Các chuỗi `,c.jsx(t.code,{children:`'1e3'`}),`, `,c.jsx(t.code,{children:`'0x10'`}),`, `,c.jsx(t.code,{children:`'.5'`}),` và `,c.jsx(t.code,{children:`'1.'`}),` bị từ chối, cũng như `,c.jsx(t.code,{children:`NaN`}),`, vô cực và bigint. Chuỗi được kiểm tra cú pháp thập phân mà không chuyển thành số.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` với số hữu hạn hoặc chuỗi thập phân theo định dạng trên; ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFloat } from '@dxtmisha/functional-basic'

console.log(isFloat(123)) // true
console.log(isFloat('123.45')) // true
console.log(isFloat('abc')) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};