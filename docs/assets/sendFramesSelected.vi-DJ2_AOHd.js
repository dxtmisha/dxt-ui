import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/figma/Functions/sendFramesSelected - Cập nhật trạng thái chọn frame`}),`
`,l.jsx(n.h1,{id:`sendframesselected`,children:l.jsx(n.code,{children:`sendFramesSelected`})}),`
`,l.jsx(n.p,{children:`Một tiện ích để thông báo cho plugin Figma cập nhật trạng thái lựa chọn của một frame cụ thể. Điều này thường được sử dụng để thêm hoặc xóa các frame khỏi danh sách đa lựa chọn do plugin quản lý.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — ID của frame.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`selected: boolean`}),` — Trạng thái lựa chọn mong muốn (true để chọn, false để bỏ chọn).`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { sendFramesSelected } from '@dxtmisha/figma'

// Thêm một frame vào lựa chọn
sendFramesSelected('12:34', true)

// Loại bỏ một frame khỏi lựa chọn
sendFramesSelected('12:34', false)
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};