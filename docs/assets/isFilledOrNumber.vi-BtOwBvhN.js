import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFilledOrNumber - Giá trị có dữ liệu hoặc số, kể cả số 0`}),`
`,c.jsx(t.h1,{id:`isfilledornumber`,children:c.jsx(t.code,{children:`isFilledOrNumber`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra giá trị có dữ liệu `,c.jsx(t.strong,{children:`hoặc`}),` là số, vì vậy `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`'0'`}),` vẫn đạt. Hàm đồng thời là type guard của TypeScript.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` với giá trị có dữ liệu, `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`'0'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFilledOrNumber } from '@dxtmisha/functional-basic'

isFilledOrNumber(0) // true
isFilledOrNumber('0') // true
isFilledOrNumber('') // false
isFilledOrNumber(undefined) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};