import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/toIds - Chuẩn hóa danh sách định danh`}),`
`,c.jsx(n.h1,{id:`toids`,children:c.jsx(n.code,{children:`toIds`})}),`
`,c.jsxs(n.p,{children:[`Lọc và loại bỏ trùng lặp khỏi danh sách ID bản ghi đầu vào, chỉ giữ lại các số nguyên dương an toàn hợp lệ (`,c.jsx(n.code,{children:`> 0`}),` và `,c.jsx(n.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`). Sử dụng `,c.jsx(n.code,{children:`isArray()`}),`, `,c.jsx(n.code,{children:`uniqueArray()`}),` và `,c.jsx(n.code,{children:`isPositiveInteger()`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`, bảo toàn thứ tự xuất hiện đầu tiên mà không làm biến đổi mảng đầu vào.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ids?: readonly unknown[]`}),` — Danh sách ID bản ghi đầu vào tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`number[]`}),` — Mảng duy nhất các số nguyên dương an toàn hợp lệ (trả về `,c.jsx(n.code,{children:`[]`}),` khi đầu vào bị bỏ qua, rỗng hoặc không phải mảng).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toIds } from '@dxtmisha/cms-api'

toIds([3, 1, 3, -5, 0, 1.5, '2', null, 2])
// [3, 1, 2]

toIds([])
// []
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};