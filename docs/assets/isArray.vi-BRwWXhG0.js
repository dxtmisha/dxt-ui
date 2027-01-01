import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isArray - Kiểm tra xem giá trị có phải là mảng không`}),`
`,c.jsx(n.h1,{id:`isarray`,children:c.jsx(n.code,{children:`isArray`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem các giá trị có phải là mảng hay không.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — giá trị đầu vào cần kiểm tra thuộc bất kỳ kiểu nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<T = unknown>`}),` — generic tùy chọn để chỉ định kiểu của phần tử trong mảng kết quả `,c.jsx(n.code,{children:`T[]`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`value is T[]`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — `,c.jsx(n.code,{children:`true`}),` nếu giá trị là mảng (`,c.jsx(n.code,{children:`Array.isArray(value)`}),`), ngược lại là `,c.jsx(n.code,{children:`false`}),`. Đóng vai trò là type guard trong TypeScript giúp thu hẹp kiểu của giá trị về `,c.jsx(n.code,{children:`T[]`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isArray } from '@dxtmisha/functional-basic'

console.log(isArray([1, 2, 3])) // true
console.log(isArray({})) // false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};