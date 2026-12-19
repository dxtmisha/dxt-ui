import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFloat - Kiểm tra xem giá trị có phải là số hoặc số thực không`}),`
`,c.jsx(n.h1,{id:`isfloat`,children:c.jsx(n.code,{children:`isFloat`})}),`
`,c.jsxs(n.p,{children:[`Chấp nhận số JavaScript hữu hạn (kể cả số nguyên) và chuỗi thập phân sau khi loại bỏ khoảng trắng ở hai đầu. Chuỗi có thể bắt đầu bằng dấu `,c.jsx(n.code,{children:`+`}),` hoặc `,c.jsx(n.code,{children:`-`}),`, phải có chữ số trước dấu chấm và phải có chữ số sau dấu chấm nếu có.`]}),`
`,c.jsxs(n.p,{children:[`Các chuỗi `,c.jsx(n.code,{children:`'1e3'`}),`, `,c.jsx(n.code,{children:`'0x10'`}),`, `,c.jsx(n.code,{children:`'.5'`}),` và `,c.jsx(n.code,{children:`'1.'`}),` bị từ chối, cũng như `,c.jsx(n.code,{children:`NaN`}),`, vô cực và bigint. Chuỗi được kiểm tra cú pháp thập phân mà không chuyển thành số.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` với số hữu hạn hoặc chuỗi thập phân theo định dạng trên; ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFloat } from '@dxtmisha/functional-basic'

console.log(isFloat(123)) // true
console.log(isFloat('123.45')) // true
console.log(isFloat('abc')) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};