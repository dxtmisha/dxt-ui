import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/figma/Functions/fetchTopLevelFrames - Lấy các frame cấp cao nhất`}),`
`,l.jsx(n.h1,{id:`fetchtoplevelframes`,children:l.jsx(n.code,{children:`fetchTopLevelFrames`})}),`
`,l.jsx(n.p,{children:`Một tiện ích để lấy danh sách tất cả các frame cấp cao nhất hiện có trong tài liệu Figma. Nó tạo điều kiện giao tiếp giữa giao diện người dùng (UI) và phần plugin để truy cập vào cấu trúc tài liệu.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (frames: UiFigmaFramesList) => void`}),` — Hàm được thực thi sau khi nhận được danh sách các frame cấp cao nhất.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,l.jsx(n.h3,{id:`uifigmaframeslist`,children:`UiFigmaFramesList`}),`
`,l.jsxs(n.p,{children:[`Một mảng gồm các phần tử `,l.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsx(n.h3,{id:`uifigmaframesitem`,children:`UiFigmaFramesItem`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Tên của frame.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Định danh duy nhất của phần tử.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`image?: Uint8Array | string`}),` — (Tùy chọn) Hình ảnh xem trước của frame dưới dạng mảng byte hoặc chuỗi Base64.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { fetchTopLevelFrames } from '@dxtmisha/figma'

// Lấy tất cả các frame cấp cao nhất và log thông tin chi tiết
fetchTopLevelFrames((frames) => {
console.log('Tìm thấy các frame cấp cao nhất:', frames.length)

frames.forEach(frame => {
  console.log(\`Frame: \${frame.name} (ID: \${frame.id})\`)
})
})
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};