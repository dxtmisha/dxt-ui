import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma/Functions/sendFrameSelection - Yêu cầu chọn frame`}),`
`,l.jsx(r.h1,{id:`sendframeselection`,children:l.jsx(r.code,{children:`sendFrameSelection`})}),`
`,l.jsx(r.p,{children:`Một tiện ích để yêu cầu plugin Figma chọn một frame cụ thể trong tài liệu.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Tham số:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`id?: string`}),` — ID của frame cần chọn. Nếu không được cung cấp, lựa chọn có thể bị xóa bỏ.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Trả về:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFrameSelection } from '@dxtmisha/figma'

// Chọn một frame bằng ID của nó
sendFrameSelection('12:34')

// Xóa hoặc đặt lại lựa chọn
sendFrameSelection()
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};