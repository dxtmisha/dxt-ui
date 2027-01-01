import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma/Functions/sendStorage - Lưu dữ liệu vào bộ nhớ chung`}),`
`,l.jsx(r.h1,{id:`sendstorage`,children:l.jsx(r.code,{children:`sendStorage`})}),`
`,l.jsx(r.p,{children:`Một tiện ích để lưu dữ liệu vào bộ nhớ chung của Figma. Khác với bộ nhớ client, dữ liệu này có thể được chia sẻ và liên kết với các định danh cụ thể (ví dụ: ID của node).`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Tham số:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`name: string`}),` — Tên của bộ nhớ.`]}),`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`value: T`}),` — Giá trị dữ liệu cần lưu trữ.`]}),`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`id?: string`}),` — (Tùy chọn) Định danh để liên kết dữ liệu với một đối tượng cụ thể (ví dụ: ID của node).`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Trả về:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendStorage } from '@dxtmisha/figma'

// 1. Lưu dữ liệu toàn cục
sendStorage('app-config', { version: '1.0.0' })

// 2. Lưu dữ liệu cho một node cụ thể
sendStorage('node-custom-data', { label: 'Header' }, '12:34')
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};