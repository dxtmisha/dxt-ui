import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/figma/Functions/fetchFrameStyles - Lấy styles của frame`}),`
`,l.jsx(n.h1,{id:`fetchframestyles`,children:l.jsx(n.code,{children:`fetchFrameStyles`})}),`
`,l.jsx(n.p,{children:`Một tiện ích để lấy thông tin style của các frame được chỉ định từ Figma plugin. Nó cho phép truy cập vào CSS styles, dữ liệu JSON và nội dung văn bản cho các node và các node con của chúng.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (value: UiFigmaFrameStylesMessengerResponse) => void`}),` — Hàm được thực thi sau khi nhận được dữ liệu style cho các frame được yêu cầu.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { fetchFrameStyles } from '@dxtmisha/figma'

// Lấy styles cho các frame và log kết quả
fetchFrameStyles((response) => {
response.forEach(item => {
  console.log('Frame ID:', item.id)
  console.log('Dữ liệu style:', item.data)
})
})
`}),`
`,l.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesmessengerresponse`,children:`UiFigmaFrameStylesMessengerResponse`}),`
`,l.jsxs(n.p,{children:[`Một mảng các đối tượng `,l.jsx(n.code,{children:`UiFigmaFrameStylesMessengerResponseItem`}),`.`]}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesmessengerresponseitem`,children:`UiFigmaFrameStylesMessengerResponseItem`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Định danh duy nhất của frame.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`data: UiFigmaFrameStylesList`}),` — Danh sách dữ liệu style cho frame.`]}),`
`]}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesitem`,children:`UiFigmaFrameStylesItem`}),`
`,l.jsxs(n.p,{children:[`Mở rộng từ `,l.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Tên của frame.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Định danh duy nhất của phần tử.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`json?: UiFigmaFrameStylesData`}),` — (Tùy chọn) Dữ liệu node thu gọn dưới định dạng JSON.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`text?: string`}),` — (Tùy chọn) Nội dung văn bản (đối với các node văn bản).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`styles?: UiFigmaFrameStylesCssItem`}),` — (Tùy chọn) Bản đồ các style CSS cho phần tử.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`childrenStyles?: UiFigmaFrameStylesCssList`}),` — (Tùy chọn) Bản đồ các style CSS của các phần tử con.`]}),`
`]})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};