import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/figma/Functions/fetchFramesSelected - Lấy các frame đang được chọn`}),`
`,l.jsx(n.h1,{id:`fetchframesselected`,children:l.jsx(n.code,{children:`fetchFramesSelected`})}),`
`,l.jsx(n.p,{children:`Một tiện ích để lấy danh sách ID của các frame đang được chọn trong Figma. Nó tạo điều kiện giao tiếp giữa giao diện người dùng (UI) và phần plugin để truy cập vào lựa chọn hiện tại của người dùng.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (selected: string[]) => void`}),` — Hàm được thực thi sau khi nhận được danh sách ID của các frame được chọn.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { fetchFramesSelected } from '@dxtmisha/figma'

// Lấy các frame được chọn và log ID của chúng
fetchFramesSelected((selectedIds) => {
if (selectedIds.length === 0) {
  console.log('Không có frame nào được chọn')
} else {
  console.log('ID các frame được chọn:', selectedIds)
}
})
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};