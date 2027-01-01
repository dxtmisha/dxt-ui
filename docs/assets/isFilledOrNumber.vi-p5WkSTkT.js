import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFilledOrNumber - Giá trị có dữ liệu hoặc số, kể cả số 0`}),`
`,c.jsx(n.h1,{id:`isfilledornumber`,children:c.jsx(n.code,{children:`isFilledOrNumber`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra giá trị có dữ liệu `,c.jsx(n.strong,{children:`hoặc`}),` là số, vì vậy `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`'0'`}),` vẫn đạt. Hàm đồng thời là type guard của TypeScript.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` với giá trị có dữ liệu, `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`'0'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFilledOrNumber } from '@dxtmisha/functional-basic'

isFilledOrNumber(0) // true
isFilledOrNumber('0') // true
isFilledOrNumber('') // false
isFilledOrNumber(undefined) // false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};