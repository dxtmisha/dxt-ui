import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/figma/Functions/sendFrameSelection - Yêu cầu chọn frame`}),`
`,l.jsx(n.h1,{id:`sendframeselection`,children:l.jsx(n.code,{children:`sendFrameSelection`})}),`
`,l.jsx(n.p,{children:`Một tiện ích để yêu cầu plugin Figma chọn một frame cụ thể trong tài liệu.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — ID của frame cần chọn. Nếu không được cung cấp, lựa chọn có thể bị xóa bỏ.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { sendFrameSelection } from '@dxtmisha/figma'

// Chọn một frame bằng ID của nó
sendFrameSelection('12:34')

// Xóa hoặc đặt lại lựa chọn
sendFrameSelection()
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};