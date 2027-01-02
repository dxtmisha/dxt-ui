import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma/Functions/sendStorage - Lưu dữ liệu vào bộ nhớ chung`}),`
`,l.jsx(t.h1,{id:`sendstorage`,children:l.jsx(t.code,{children:`sendStorage`})}),`
`,l.jsx(t.p,{children:`Một tiện ích để lưu dữ liệu vào bộ nhớ chung của Figma. Khác với bộ nhớ client, dữ liệu này có thể được chia sẻ và liên kết với các định danh cụ thể (ví dụ: ID của node).`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Tên của bộ nhớ.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Giá trị dữ liệu cần lưu trữ.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — (Tùy chọn) Định danh để liên kết dữ liệu với một đối tượng cụ thể (ví dụ: ID của node).`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendStorage } from '@dxtmisha/figma'

// 1. Lưu dữ liệu toàn cục
sendStorage('app-config', { version: '1.0.0' })

// 2. Lưu dữ liệu cho một node cụ thể
sendStorage('node-custom-data', { label: 'Header' }, '12:34')
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};