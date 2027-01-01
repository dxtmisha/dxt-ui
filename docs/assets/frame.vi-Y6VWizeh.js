import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Bất đồng bộ & Bộ hẹn giờ/frame - Vòng lặp requestAnimationFrame`}),`
`,c.jsx(t.h1,{id:`frame`,children:c.jsx(t.code,{children:`frame`})}),`
`,c.jsxs(t.p,{children:[`Tiện ích này sẽ gọi vòng lặp `,c.jsx(t.code,{children:`requestAnimationFrame`}),` để thực hiện hoạt ảnh theo từng khung hình (frame-by-frame) trong trình duyệt.`]}),`
`,c.jsx(t.p,{children:`Trình duyệt tự động tối ưu hóa tốc độ khung hình (thường là 60 FPS) và dừng hoạt ảnh khi tab không hoạt động, giúp hiển thị mượt mà.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Hành vi trong SSR:`}),`
Trong các môi trường không có DOM (chẳng hạn như SSR), `,c.jsx(t.code,{children:`requestAnimationFrame`}),` sẽ không được sử dụng. Hàm thực thi `,c.jsx(t.code,{children:`callback`}),` một lần đồng bộ và gọi ngay lập tức hàm `,c.jsx(t.code,{children:`end`}),` (vòng lặp qua `,c.jsx(t.code,{children:`next`}),` không được bắt đầu) để ngăn chặn tràn ngăn xếp (stack overflow) và chặn luồng trên máy chủ (server thread blocking).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (timestamp: DOMHighResTimeStamp) => void`}),` — Hàm được gọi để cập nhật hoạt ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`next?: (timestamp: DOMHighResTimeStamp) => boolean`}),` — Hàm điều kiện. Nếu trả về `,c.jsx(t.code,{children:`true`}),` (chỉ trong trình duyệt), vòng lặp hoạt ảnh tiếp tục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end?: () => void`}),` — Hàm được thực thi một lần khi vòng lặp hoạt ảnh kết thúc.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { frame } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};