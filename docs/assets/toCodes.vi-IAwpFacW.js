import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/toCodes - Chuẩn hóa danh sách mã`}),`
`,c.jsx(r.h1,{id:`tocodes`,children:c.jsx(r.code,{children:`toCodes`})}),`
`,c.jsxs(r.p,{children:[`Chuẩn hóa và loại bỏ trùng lặp khỏi danh sách mã thực thể CMS, chỉ giữ lại các chuỗi hợp lệ không rỗng và không chứa khoảng trắng. Bên trong hàm sử dụng `,c.jsx(r.code,{children:`CmsVerification.normalizeCodes(codes, false, true)`}),` (tự động lọc bỏ các giá trị rỗng, không phải chuỗi hoặc có khoảng trắng mà không ném lỗi) và giữ thứ tự duy nhất qua `,c.jsx(r.code,{children:`uniqueArray()`}),` mà không làm biến đổi mảng đầu vào.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`codes?: readonly unknown[]`}),` — Danh sách mã thực thể đầu vào tùy chọn.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),` `,c.jsx(r.code,{children:`string[]`}),` — Mảng các mã thực thể hợp lệ đã được cắt khoảng trắng và loại trùng (trả về `,c.jsx(r.code,{children:`[]`}),` khi đầu vào bị bỏ qua, rỗng hoặc không phải mảng).`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toCodes } from '@dxtmisha/cms-api'

toCodes(['  admin  ', 'users:read', 'admin', 'bad code', '', null])
// ['admin', 'users:read']

toCodes(undefined)
// []
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};