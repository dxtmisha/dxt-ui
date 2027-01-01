import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma/Functions/sendFramesSelected - Cập nhật trạng thái chọn frame`}),`
`,l.jsx(r.h1,{id:`sendframesselected`,children:l.jsx(r.code,{children:`sendFramesSelected`})}),`
`,l.jsx(r.p,{children:`Một tiện ích để thông báo cho plugin Figma cập nhật trạng thái lựa chọn của một frame cụ thể. Điều này thường được sử dụng để thêm hoặc xóa các frame khỏi danh sách đa lựa chọn do plugin quản lý.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Tham số:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`id: string`}),` — ID của frame.`]}),`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`selected: boolean`}),` — Trạng thái lựa chọn mong muốn (true để chọn, false để bỏ chọn).`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Trả về:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFramesSelected } from '@dxtmisha/figma'

// Thêm một frame vào lựa chọn
sendFramesSelected('12:34', true)

// Loại bỏ một frame khỏi lựa chọn
sendFramesSelected('12:34', false)
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};