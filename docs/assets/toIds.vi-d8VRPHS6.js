import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/toIds - Chuẩn hóa danh sách định danh`}),`
`,c.jsx(t.h1,{id:`toids`,children:c.jsx(t.code,{children:`toIds`})}),`
`,c.jsxs(t.p,{children:[`Lọc và loại bỏ trùng lặp khỏi danh sách ID bản ghi đầu vào, chỉ giữ lại các số nguyên dương an toàn hợp lệ (`,c.jsx(t.code,{children:`> 0`}),` và `,c.jsx(t.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`). Sử dụng `,c.jsx(t.code,{children:`isArray()`}),`, `,c.jsx(t.code,{children:`uniqueArray()`}),` và `,c.jsx(t.code,{children:`isPositiveInteger()`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`, bảo toàn thứ tự xuất hiện đầu tiên mà không làm biến đổi mảng đầu vào.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ids?: readonly unknown[]`}),` — Danh sách ID bản ghi đầu vào tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`number[]`}),` — Mảng duy nhất các số nguyên dương an toàn hợp lệ (trả về `,c.jsx(t.code,{children:`[]`}),` khi đầu vào bị bỏ qua, rỗng hoặc không phải mảng).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toIds } from '@dxtmisha/cms-api'

toIds([3, 1, 3, -5, 0, 1.5, '2', null, 2])
// [3, 1, 2]

toIds([])
// []
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};