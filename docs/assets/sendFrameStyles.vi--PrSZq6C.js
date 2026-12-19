import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/figma/Functions/sendFrameStyles - Gửi yêu cầu lấy style của frame`}),`
`,l.jsx(n.h1,{id:`sendframestyles`,children:l.jsx(n.code,{children:`sendFrameStyles`})}),`
`,l.jsx(n.p,{children:`Một tiện ích để gửi yêu cầu đến Figma plugin để lấy thông tin style của các frame được chỉ định.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`attributes: UiFigmaFrameStylesMessengerAttributes`}),` — Các thuộc tính cho yêu cầu, bao gồm ID của frame và các tùy chọn.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { sendFrameStyles } from '@dxtmisha/figma'

// Yêu cầu style cho một frame cụ thể
sendFrameStyles({
ids: '12:34'
})

// Yêu cầu style cho nhiều frame bao gồm cả các phần tử con
sendFrameStyles({
ids: ['12:34', '56:78'],
children: true
})
`}),`
`,l.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesmessengerattributes`,children:`UiFigmaFrameStylesMessengerAttributes`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`ids: string | string[]`}),` — ID duy nhất của frame hoặc mảng các ID.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`children?: boolean`}),` — (Tùy chọn) Có bao gồm style của các phần tử con hay không.`]}),`
`]})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};