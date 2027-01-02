import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma/Functions/fetchFrameStyles - Lấy styles của frame`}),`
`,l.jsx(t.h1,{id:`fetchframestyles`,children:l.jsx(t.code,{children:`fetchFrameStyles`})}),`
`,l.jsx(t.p,{children:`Một tiện ích để lấy thông tin style của các frame được chỉ định từ Figma plugin. Nó cho phép truy cập vào CSS styles, dữ liệu JSON và nội dung văn bản cho các node và các node con của chúng.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (value: UiFigmaFrameStylesMessengerResponse) => void`}),` — Hàm được thực thi sau khi nhận được dữ liệu style cho các frame được yêu cầu.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchFrameStyles } from '@dxtmisha/figma'

// Lấy styles cho các frame và log kết quả
fetchFrameStyles((response) => {
response.forEach(item => {
  console.log('Frame ID:', item.id)
  console.log('Dữ liệu style:', item.data)
})
})
`}),`
`,l.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesmessengerresponse`,children:`UiFigmaFrameStylesMessengerResponse`}),`
`,l.jsxs(t.p,{children:[`Một mảng các đối tượng `,l.jsx(t.code,{children:`UiFigmaFrameStylesMessengerResponseItem`}),`.`]}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesmessengerresponseitem`,children:`UiFigmaFrameStylesMessengerResponseItem`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string`}),` — Định danh duy nhất của frame.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`data: UiFigmaFrameStylesList`}),` — Danh sách dữ liệu style cho frame.`]}),`
`]}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesitem`,children:`UiFigmaFrameStylesItem`}),`
`,l.jsxs(t.p,{children:[`Mở rộng từ `,l.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Tên của frame.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string`}),` — Định danh duy nhất của phần tử.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`json?: UiFigmaFrameStylesData`}),` — (Tùy chọn) Dữ liệu node thu gọn dưới định dạng JSON.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`text?: string`}),` — (Tùy chọn) Nội dung văn bản (đối với các node văn bản).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`styles?: UiFigmaFrameStylesCssItem`}),` — (Tùy chọn) Bản đồ các style CSS cho phần tử.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`childrenStyles?: UiFigmaFrameStylesCssList`}),` — (Tùy chọn) Bản đồ các style CSS của các phần tử con.`]}),`
`]})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};