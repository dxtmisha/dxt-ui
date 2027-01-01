import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma/Functions/sendClientStorage - Lưu dữ liệu vào bộ nhớ client`}),`
`,l.jsx(t.h1,{id:`sendclientstorage`,children:l.jsx(t.code,{children:`sendClientStorage`})}),`
`,l.jsxs(t.p,{children:[`Một tiện ích để lưu dữ liệu vào bộ nhớ client (`,l.jsx(t.code,{children:`clientStorage`}),`) của Figma. Nó gửi một tin nhắn từ giao diện người dùng (UI) đến phía plugin để lưu trữ giá trị được cung cấp dưới một tên cụ thể.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Tên khóa trong bộ nhớ client.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Giá trị dữ liệu cần lưu trữ.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendClientStorage } from '@dxtmisha/figma'

// 1. Lưu một chuỗi đơn giản
sendClientStorage('user-theme', 'dark')

// 2. Lưu một đối tượng (object)
sendClientStorage('settings', { notifications: true, zoom: 100 })
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};