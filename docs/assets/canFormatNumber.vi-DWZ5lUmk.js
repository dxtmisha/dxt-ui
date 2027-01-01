import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/canFormatNumber - Kiểm tra trước khi định dạng số`}),`
`,c.jsx(t.h1,{id:`canformatnumber`,children:c.jsx(t.code,{children:`canFormatNumber`})}),`
`,c.jsxs(t.p,{children:[`Chấp nhận `,c.jsx(t.strong,{children:`số hữu hạn`}),` và kiểm tra chuỗi bằng `,c.jsx(t.code,{children:`isFilled(value.trim(), true)`}),`. Chuỗi có thể chứa văn bản.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Số hoặc chuỗi cần hiển thị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formatting?: boolean`}),` — Chỉ `,c.jsx(t.code,{children:`false`}),` mới tắt định dạng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về`}),` `,c.jsx(t.code,{children:`boolean`})]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { canFormatNumber } from '@dxtmisha/functional-basic'

canFormatNumber(0) // true
canFormatNumber(' 0 ') // true
canFormatNumber('abc') // true
canFormatNumber('   ') // false
canFormatNumber(Infinity) // false
canFormatNumber(42, false) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};