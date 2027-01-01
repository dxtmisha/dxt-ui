import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/toCodes - Chuẩn hóa danh sách mã`}),`
`,c.jsx(t.h1,{id:`tocodes`,children:c.jsx(t.code,{children:`toCodes`})}),`
`,c.jsxs(t.p,{children:[`Chuẩn hóa và loại bỏ trùng lặp khỏi danh sách mã thực thể CMS, chỉ giữ lại các chuỗi hợp lệ không rỗng và không chứa khoảng trắng. Bên trong hàm sử dụng `,c.jsx(t.code,{children:`CmsVerification.normalizeCodes(codes, false, true)`}),` (tự động lọc bỏ các giá trị rỗng, không phải chuỗi hoặc có khoảng trắng mà không ném lỗi) và giữ thứ tự duy nhất qua `,c.jsx(t.code,{children:`uniqueArray()`}),` mà không làm biến đổi mảng đầu vào.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`codes?: readonly unknown[]`}),` — Danh sách mã thực thể đầu vào tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string[]`}),` — Mảng các mã thực thể hợp lệ đã được cắt khoảng trắng và loại trùng (trả về `,c.jsx(t.code,{children:`[]`}),` khi đầu vào bị bỏ qua, rỗng hoặc không phải mảng).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toCodes } from '@dxtmisha/cms-api'

toCodes(['  admin  ', 'users:read', 'admin', 'bad code', '', null])
// ['admin', 'users:read']

toCodes(undefined)
// []
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};