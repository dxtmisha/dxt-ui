import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toNumberOrUndefined - Chuyển đổi sang số hữu hạn hoặc undefined`}),`
`,c.jsx(n.h1,{id:`tonumberorundefined`,children:c.jsx(n.code,{children:`toNumberOrUndefined`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi giá trị đầu vào thành một số hữu hạn (`,c.jsx(n.code,{children:`number`}),`) hoặc trả về `,c.jsx(n.code,{children:`undefined`}),` nếu giá trị rỗng, chỉ chứa khoảng trắng, sai định dạng, không phải số, là `,c.jsx(n.code,{children:`NaN`}),` hoặc vô cực (bao gồm chuỗi và `,c.jsx(n.code,{children:`bigint`}),` tràn giới hạn). Khác với `,c.jsx(n.code,{children:`toNumber()`}),`, hàm này giữ nguyên sự phân biệt giữa số `,c.jsx(n.code,{children:`0`}),` và giá trị bị thiếu/không hợp lệ (`,c.jsx(n.code,{children:`undefined`}),`), rất phù hợp cho các biên số tùy chọn như `,c.jsx(n.code,{children:`min`}),` và `,c.jsx(n.code,{children:`max`}),`. An toàn cho môi trường SSR.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần chuyển đổi (số, chuỗi số/định dạng số hoặc `,c.jsx(n.code,{children:`bigint`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number | undefined`}),` — Một số hữu hạn (chuẩn hóa `,c.jsx(n.code,{children:`-0`}),` thành `,c.jsx(n.code,{children:`0`}),`) hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không thể chuyển đổi.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

toNumberOrUndefined(0) // 0
toNumberOrUndefined('0') // 0
toNumberOrUndefined('-5.5') // -5.5
toNumberOrUndefined('1 234,56') // 1234.56
toNumberOrUndefined('') // undefined
toNumberOrUndefined('   ') // undefined
toNumberOrUndefined('abc') // undefined
toNumberOrUndefined(NaN) // undefined
toNumberOrUndefined(undefined) // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};