import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/canFormatNumber - Kiểm tra trước khi định dạng số`}),`
`,c.jsx(n.h1,{id:`canformatnumber`,children:c.jsx(n.code,{children:`canFormatNumber`})}),`
`,c.jsxs(n.p,{children:[`Chấp nhận `,c.jsx(n.strong,{children:`số hữu hạn`}),` và kiểm tra chuỗi bằng `,c.jsx(n.code,{children:`isFilled(value.trim(), true)`}),`. Chuỗi có thể chứa văn bản.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — Số hoặc chuỗi cần hiển thị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formatting?: boolean`}),` — Chỉ `,c.jsx(n.code,{children:`false`}),` mới tắt định dạng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về`}),` `,c.jsx(n.code,{children:`boolean`})]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { canFormatNumber } from '@dxtmisha/functional-basic'

canFormatNumber(0) // true
canFormatNumber(' 0 ') // true
canFormatNumber('abc') // true
canFormatNumber('   ') // false
canFormatNumber(Infinity) // false
canFormatNumber(42, false) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};