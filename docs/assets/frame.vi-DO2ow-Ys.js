import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Bất đồng bộ & Bộ hẹn giờ/frame - Vòng lặp requestAnimationFrame`}),`
`,c.jsx(n.h1,{id:`frame`,children:c.jsx(n.code,{children:`frame`})}),`
`,c.jsxs(n.p,{children:[`Tiện ích này sẽ gọi vòng lặp `,c.jsx(n.code,{children:`requestAnimationFrame`}),` để thực hiện hoạt ảnh theo từng khung hình (frame-by-frame) trong trình duyệt.`]}),`
`,c.jsx(n.p,{children:`Trình duyệt tự động tối ưu hóa tốc độ khung hình (thường là 60 FPS) và dừng hoạt ảnh khi tab không hoạt động, giúp hiển thị mượt mà.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Hành vi trong SSR:`}),`
Trong các môi trường không có DOM (chẳng hạn như SSR), `,c.jsx(n.code,{children:`requestAnimationFrame`}),` sẽ không được sử dụng. Hàm thực thi `,c.jsx(n.code,{children:`callback`}),` một lần đồng bộ và gọi ngay lập tức hàm `,c.jsx(n.code,{children:`end`}),` (vòng lặp qua `,c.jsx(n.code,{children:`next`}),` không được bắt đầu) để ngăn chặn tràn ngăn xếp (stack overflow) và chặn luồng trên máy chủ (server thread blocking).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (timestamp: DOMHighResTimeStamp) => void`}),` — Hàm được gọi để cập nhật hoạt ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`next?: (timestamp: DOMHighResTimeStamp) => boolean`}),` — Hàm điều kiện. Nếu trả về `,c.jsx(n.code,{children:`true`}),` (chỉ trong trình duyệt), vòng lặp hoạt ảnh tiếp tục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end?: () => void`}),` — Hàm được thực thi một lần khi vòng lặp hoạt ảnh kết thúc.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { frame } from '@dxtmisha/functional-basic'

const element = document.getElementById('box')
let position = 0

// Hoạt ảnh: di chuyển khối 1px mỗi khung hình cho đến khi đến vị trí 100
frame(
  // callback (cập nhật khung hình)
  () => {
    position += 1
    if (element) {
      element.style.transform = \`translateX(\${position}px)\`
    }
  },
  // next (tiếp tục?)
  () => position < 100,
  // end (kết thúc)
  () => console.log('Hoạt ảnh đã hoàn thành!')
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};