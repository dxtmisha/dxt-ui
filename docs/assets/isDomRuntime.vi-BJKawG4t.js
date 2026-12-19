import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isDomRuntime - Xác định ngữ cảnh chạy trên trình duyệt`}),`
`,l.jsx(n.h1,{id:`isdomruntime`,children:l.jsx(n.code,{children:`isDomRuntime`})}),`
`,l.jsxs(n.p,{children:[`Tiện ích bảo vệ môi trường thực thi đẳng hình (isomorphic) nhanh chóng và đáng tin cậy, xác định xem mã hiện tại có đang chạy trong môi trường DOM trình duyệt hợp lệ nơi cả `,l.jsx(n.code,{children:`window`}),` và `,l.jsx(n.code,{children:`document`}),` đều khả dụng hay không.`]}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Xác thực kép an toàn`}),` — Kiểm tra đồng thời cả `,l.jsx(n.code,{children:`typeof window !== 'undefined'`}),` và `,l.jsx(n.code,{children:`Boolean(window.document)`}),`, ngăn chặn báo nhận sai trong môi trường có đối tượng `,l.jsx(n.code,{children:`window`}),` giả lập mà không có cây DOM thực sự.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn tuyệt đối cho SSR & SSG`}),` — Ngăn chặn sập ứng dụng (crash) trong quá trình Kết xuất Phía máy chủ (Nuxt, Next.js, Nitro, Node.js) và tạo trang tĩnh bằng cách bao bọc an toàn các API phụ thuộc DOM như `,l.jsx(n.code,{children:`document.querySelector`}),`, `,l.jsx(n.code,{children:`window.localStorage`}),`, `,l.jsx(n.code,{children:`IntersectionObserver`}),` và bộ lắng nghe sự kiện.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Thực thi $O(1)$ cực nhanh`}),` — Vận hành ở mức độ opcodes cơ bản của engine mà không cấp phát bộ nhớ hay duyệt chuỗi prototype, an toàn cho các lệnh gọi tần suất cao trong lifecycle hook và trạng thái bảo vệ.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Tương thích với Web Worker & Edge Worker`}),` — Trả về `,l.jsx(n.code,{children:`false`}),` chính xác trong môi trường Web Worker, Service Worker và Cloudflare Workers nơi đối tượng toàn cục `,l.jsx(n.code,{children:`self`}),` tồn tại nhưng không hỗ trợ thao tác DOM.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Thuần túy & Không có tác dụng phụ`}),` — Hàm kiểm tra thuần túy, không làm thay đổi trạng thái toàn cục và không gây rò rỉ bộ nhớ.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Tham số:`}),`
Hàm không nhận bất kỳ tham số nào.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`boolean`}),` — Trả về `,l.jsx(n.code,{children:`true`}),` nếu mã thực thi trong môi trường trình duyệt có hỗ trợ DOM; ngược lại trả về `,l.jsx(n.code,{children:`false`}),` (trong Node.js, SSR hoặc Web Worker).`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { isDomRuntime } from '@dxtmisha/functional-basic'

// 1. Thao tác an toàn với DOM và API trình duyệt
if (isDomRuntime()) {
document.body.classList.add('hydrated')
window.scrollTo({ top: 0, behavior: 'smooth' })
} else {
// Xử lý an toàn phía máy chủ
console.log('Đang thực thi trong ngữ cảnh Server-Side Rendering (SSR)')
}

// 2. Truy cập an toàn vào kho lưu trữ cục bộ
function getStoredTheme(): string {
if (isDomRuntime()) {
  return window.localStorage.getItem('theme') ?? 'light'
}
return 'light'
}

// 3. Đăng ký sự kiện cửa sổ có điều kiện
export function setupWindowResize(handler: () => void): () => void {
if (isDomRuntime()) {
  window.addEventListener('resize', handler)
  return () => window.removeEventListener('resize', handler)
}
return () => {}
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};