import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getHydrationData - Truy xuất dữ liệu hydration từ thẻ script`}),`
`,l.jsx(n.h1,{id:`gethydrationdata`,children:l.jsx(n.code,{children:`getHydrationData`})}),`
`,l.jsxs(n.p,{children:[`Đọc và phân tích dữ liệu JSON trong phần tử DOM `,l.jsx(n.code,{children:`<script type="application/json">`}),`. Mã gọi xác định kiểu kết quả dự kiến.`]}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn cho SSR & Đẳng hình (Isomorphic)`}),` — Được bảo vệ bởi `,l.jsx(n.code,{children:`isDomRuntime()`}),`, đảm bảo an toàn tuyệt đối khi thực thi trong môi trường Server-Side Rendering (Node.js, Nitro, Bun, Cloudflare Workers): hàm trả về ngay `,l.jsx(n.code,{children:`defaultValue`}),` mà không gây lỗi tham chiếu biến toàn cục `,l.jsx(n.code,{children:`document`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Xác thực thẻ DOM nghiêm ngặt`}),` — Kiểm tra chính xác tên thẻ của phần tử tìm thấy (`,l.jsx(n.code,{children:`script.tagName === 'SCRIPT'`}),`), loại trừ trường hợp đọc nhầm dữ liệu từ các phần tử giao diện khác có cùng ID (như `,l.jsx(n.code,{children:`<div>`}),`, `,l.jsx(n.code,{children:`<input>`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Tự động dọn dẹp DOM (Lifecycle Cleanup)`}),` — Mặc định (`,l.jsx(n.code,{children:`remove = true`}),`), hàm tự động xóa thẻ `,l.jsx(n.code,{children:`<script>`}),` khỏi cây DOM trong khối `,l.jsx(n.code,{children:`finally`}),` ngay sau khi đọc, giải phóng bộ nhớ và ngăn chặn việc đọc lặp lại dữ liệu cũ.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Điều phối lỗi tập trung qua ErrorCenter`}),` — Mọi sự cố phân tích cú pháp JSON hỏng đều được bắt giữ và gửi tới `,l.jsx(n.code,{children:`ErrorCenter`}),` theo mã `,l.jsx(n.code,{children:`group: 'hydration'`}),`, `,l.jsx(n.code,{children:`code: 'error'`}),`, ngăn chặn crash ứng dụng không mong muốn.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ định danh dạng số và chuỗi`}),` — Chấp nhận ID kiểu `,l.jsx(n.code,{children:`string | number`}),`, duy trì tính đối xứng đồng bộ với tiện ích phía server `,l.jsx(n.code,{children:`getElementSafeScript`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hợp đồng kiểu dữ liệu an toàn`}),` — Luôn trả về kiểu `,l.jsx(n.code,{children:`T`}),` có thể dự đoán được (hoặc dữ liệu đã giải mã, hoặc `,l.jsx(n.code,{children:`defaultValue`}),`), không bao giờ trả về `,l.jsx(n.code,{children:`undefined`}),` bất ngờ.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string | number`}),` — Thuộc tính ID duy nhất của thẻ `,l.jsx(n.code,{children:`<script>`}),` đích trong DOM.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`defaultValue: T`}),` — Giá trị mặc định trả về khi không tìm thấy thẻ, không đúng loại thẻ script, chạy trong môi trường SSR hoặc phân tích cú pháp JSON thất bại.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`remove: boolean = true`}),` — Có xóa phần tử script khỏi DOM sau khi đọc xong hay không.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`T`}),` — Đối tượng trạng thái đã được giải tuần tự hóa, hoặc `,l.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { getHydrationData, getElementSafeScript } from '@dxtmisha/functional-basic'

// 1. Hydration cơ bản phía client
// Giả sử phía máy chủ đã nhúng:
// <script id="app-config" type="application/json">{"theme":"dark","version":2}<\/script>

interface AppConfig {
theme: string
version: number
}

const config = getHydrationData<AppConfig>('app-config', {
theme: 'light',
version: 1
})
console.log(config.theme) // 'dark'
// Thẻ <script id="app-config"> lúc này đã tự động được xóa khỏi DOM

// 2. Giữ lại thẻ script trong DOM (remove = false)
const preserved = getHydrationData('static-data', { active: false }, false)
console.log(preserved)
// Thẻ <script id="static-data"> vẫn tồn tại trong DOM

// 3. Trả về giá trị mặc định khi thẻ script không tồn tại
const fallback = getHydrationData('missing-id', { status: 'idle' })
console.log(fallback) // { status: 'idle' }

// 4. Khôi phục trạng thái từ getElementSafeScript
document.body.innerHTML = getElementSafeScript('sync-token', { token: 'xyz123' })
const credentials = getHydrationData('sync-token', { token: '' })
console.log(credentials.token) // 'xyz123'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};