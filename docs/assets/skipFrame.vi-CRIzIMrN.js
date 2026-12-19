import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Bất đồng bộ & Bộ hẹn giờ/skipFrame - Bỏ qua khung hình hoạt ảnh`}),`
`,c.jsx(n.h1,{id:`skipframe`,children:c.jsx(n.code,{children:`skipFrame`})}),`
`,c.jsxs(n.p,{children:[`Tiện ích bất đồng bộ giúp bỏ qua số lượng khung hình hoạt ảnh đã chỉ định (`,c.jsx(n.code,{children:`requestAnimationFrame`}),`) hoặc thực thi hàm callback trong khung hình đó.`]}),`
`,c.jsx(n.p,{children:`Tiện ích này hữu ích cho việc chờ DOM cập nhật và trình duyệt vẽ lại (repaint) trước khi thực hiện thao tác tiếp theo (ví dụ: đo kích thước phần tử hoặc xử lý hiển thị), cũng như thực thi mã tại một khung hình cụ thể.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Hành vi trong SSR:`}),`
Trong các môi trường không có DOM (chẳng hạn như SSR), `,c.jsx(n.code,{children:`requestAnimationFrame`}),` sẽ không được sử dụng. Hàm sẽ giải quyết ngay lập tức mà không cần gọi `,c.jsx(n.code,{children:`requestAnimationFrame`}),` để ngăn chặn chặn luồng trên máy chủ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Hàm callback tùy chọn để thực thi tại khung hình hoạt ảnh đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`count?: number = 1`}),` — Số lượng khung hình hoạt ảnh cần bỏ qua (mặc định là `,c.jsx(n.code,{children:`1`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<T | void>`}),` — Một promise giải quyết tại khung hình hoạt ảnh với kết quả của callback (hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không cung cấp callback).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { skipFrame } from '@dxtmisha/functional-basic'

// Chờ khung hình hoạt ảnh tiếp theo (mặc định 1 khung hình)
await skipFrame()

// Bỏ qua nhiều khung hình (ví dụ: 2 khung hình)
await skipFrame(undefined, 2)

// Thực thi callback sau khi bỏ qua khung hình
const result = await skipFrame(() => {
  return document.getElementById('box')?.getBoundingClientRect()
}, 2)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};