import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma/Functions/fetchFramesSelected - Lấy các frame đang được chọn`}),`
`,l.jsx(t.h1,{id:`fetchframesselected`,children:l.jsx(t.code,{children:`fetchFramesSelected`})}),`
`,l.jsx(t.p,{children:`Một tiện ích để lấy danh sách ID của các frame đang được chọn trong Figma. Nó tạo điều kiện giao tiếp giữa giao diện người dùng (UI) và phần plugin để truy cập vào lựa chọn hiện tại của người dùng.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (selected: string[]) => void`}),` — Hàm được thực thi sau khi nhận được danh sách ID của các frame được chọn.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchFramesSelected } from '@dxtmisha/figma'

// Lấy các frame được chọn và log ID của chúng
fetchFramesSelected((selectedIds) => {
if (selectedIds.length === 0) {
  console.log('Không có frame nào được chọn')
} else {
  console.log('ID các frame được chọn:', selectedIds)
}
})
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};