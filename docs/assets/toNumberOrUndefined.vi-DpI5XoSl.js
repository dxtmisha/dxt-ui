import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toNumberOrUndefined - Chuyển đổi sang số hữu hạn hoặc undefined`}),`
`,c.jsx(t.h1,{id:`tonumberorundefined`,children:c.jsx(t.code,{children:`toNumberOrUndefined`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi giá trị đầu vào thành một số hữu hạn (`,c.jsx(t.code,{children:`number`}),`) hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` nếu giá trị rỗng, chỉ chứa khoảng trắng, sai định dạng, không phải số, là `,c.jsx(t.code,{children:`NaN`}),` hoặc vô cực (bao gồm chuỗi và `,c.jsx(t.code,{children:`bigint`}),` tràn giới hạn). Khác với `,c.jsx(t.code,{children:`toNumber()`}),`, hàm này giữ nguyên sự phân biệt giữa số `,c.jsx(t.code,{children:`0`}),` và giá trị bị thiếu/không hợp lệ (`,c.jsx(t.code,{children:`undefined`}),`), rất phù hợp cho các biên số tùy chọn như `,c.jsx(t.code,{children:`min`}),` và `,c.jsx(t.code,{children:`max`}),`. An toàn cho môi trường SSR.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần chuyển đổi (số, chuỗi số/định dạng số hoặc `,c.jsx(t.code,{children:`bigint`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number | undefined`}),` — Một số hữu hạn (chuẩn hóa `,c.jsx(t.code,{children:`-0`}),` thành `,c.jsx(t.code,{children:`0`}),`) hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không thể chuyển đổi.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

toNumberOrUndefined(0) // 0
toNumberOrUndefined('0') // 0
toNumberOrUndefined('-5.5') // -5.5
toNumberOrUndefined('1 234,56') // 1234.56
toNumberOrUndefined('') // undefined
toNumberOrUndefined('   ') // undefined
toNumberOrUndefined('abc') // undefined
toNumberOrUndefined(NaN) // undefined
toNumberOrUndefined(undefined) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};