import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/toCodes - Chuẩn hóa danh sách mã`}),`
`,c.jsx(n.h1,{id:`tocodes`,children:c.jsx(n.code,{children:`toCodes`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa và loại bỏ trùng lặp khỏi danh sách mã thực thể CMS, chỉ giữ lại các chuỗi hợp lệ không rỗng và không chứa khoảng trắng. Bên trong hàm sử dụng `,c.jsx(n.code,{children:`CmsVerification.normalizeCodes(codes, false, true)`}),` (tự động lọc bỏ các giá trị rỗng, không phải chuỗi hoặc có khoảng trắng mà không ném lỗi) và giữ thứ tự duy nhất qua `,c.jsx(n.code,{children:`uniqueArray()`}),` mà không làm biến đổi mảng đầu vào.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`codes?: readonly unknown[]`}),` — Danh sách mã thực thể đầu vào tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string[]`}),` — Mảng các mã thực thể hợp lệ đã được cắt khoảng trắng và loại trùng (trả về `,c.jsx(n.code,{children:`[]`}),` khi đầu vào bị bỏ qua, rỗng hoặc không phải mảng).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toCodes } from '@dxtmisha/cms-api'

toCodes(['  admin  ', 'users:read', 'admin', 'bad code', '', null])
// ['admin', 'users:read']

toCodes(undefined)
// []
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};