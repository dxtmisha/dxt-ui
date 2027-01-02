import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isDomRuntime - Xác định ngữ cảnh chạy trên trình duyệt`}),`
`,l.jsx(t.h1,{id:`isdomruntime`,children:l.jsx(t.code,{children:`isDomRuntime`})}),`
`,l.jsxs(t.p,{children:[`Tiện ích bảo vệ môi trường thực thi đẳng hình (isomorphic) nhanh chóng và đáng tin cậy, xác định xem mã hiện tại có đang chạy trong môi trường DOM trình duyệt hợp lệ nơi cả `,l.jsx(t.code,{children:`window`}),` và `,l.jsx(t.code,{children:`document`}),` đều khả dụng hay không.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Xác thực kép an toàn`}),` — Kiểm tra đồng thời cả `,l.jsx(t.code,{children:`typeof window !== 'undefined'`}),` và `,l.jsx(t.code,{children:`Boolean(window.document)`}),`, ngăn chặn báo nhận sai trong môi trường có đối tượng `,l.jsx(t.code,{children:`window`}),` giả lập mà không có cây DOM thực sự.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn tuyệt đối cho SSR & SSG`}),` — Ngăn chặn sập ứng dụng (crash) trong quá trình Kết xuất Phía máy chủ (Nuxt, Next.js, Nitro, Node.js) và tạo trang tĩnh bằng cách bao bọc an toàn các API phụ thuộc DOM như `,l.jsx(t.code,{children:`document.querySelector`}),`, `,l.jsx(t.code,{children:`window.localStorage`}),`, `,l.jsx(t.code,{children:`IntersectionObserver`}),` và bộ lắng nghe sự kiện.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Thực thi $O(1)$ cực nhanh`}),` — Vận hành ở mức độ opcodes cơ bản của engine mà không cấp phát bộ nhớ hay duyệt chuỗi prototype, an toàn cho các lệnh gọi tần suất cao trong lifecycle hook và trạng thái bảo vệ.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tương thích với Web Worker & Edge Worker`}),` — Trả về `,l.jsx(t.code,{children:`false`}),` chính xác trong môi trường Web Worker, Service Worker và Cloudflare Workers nơi đối tượng toàn cục `,l.jsx(t.code,{children:`self`}),` tồn tại nhưng không hỗ trợ thao tác DOM.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Thuần túy & Không có tác dụng phụ`}),` — Hàm kiểm tra thuần túy, không làm thay đổi trạng thái toàn cục và không gây rò rỉ bộ nhớ.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Tham số:`}),`
Hàm không nhận bất kỳ tham số nào.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`boolean`}),` — Trả về `,l.jsx(t.code,{children:`true`}),` nếu mã thực thi trong môi trường trình duyệt có hỗ trợ DOM; ngược lại trả về `,l.jsx(t.code,{children:`false`}),` (trong Node.js, SSR hoặc Web Worker).`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};