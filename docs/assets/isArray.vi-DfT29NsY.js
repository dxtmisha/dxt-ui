import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isArray - Kiểm tra xem giá trị có phải là mảng không`}),`
`,c.jsx(t.h1,{id:`isarray`,children:c.jsx(t.code,{children:`isArray`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem các giá trị có phải là mảng hay không.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — giá trị đầu vào cần kiểm tra thuộc bất kỳ kiểu nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<T = unknown>`}),` — generic tùy chọn để chỉ định kiểu của phần tử trong mảng kết quả `,c.jsx(t.code,{children:`T[]`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`value is T[]`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — `,c.jsx(t.code,{children:`true`}),` nếu giá trị là mảng (`,c.jsx(t.code,{children:`Array.isArray(value)`}),`), ngược lại là `,c.jsx(t.code,{children:`false`}),`. Đóng vai trò là type guard trong TypeScript giúp thu hẹp kiểu của giá trị về `,c.jsx(t.code,{children:`T[]`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isArray } from '@dxtmisha/functional-basic'

console.log(isArray([1, 2, 3])) // true
console.log(isArray({})) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};