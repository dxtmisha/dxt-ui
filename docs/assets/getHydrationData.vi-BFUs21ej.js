import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getHydrationData - Truy xuất dữ liệu hydration từ thẻ script`}),`
`,l.jsx(t.h1,{id:`gethydrationdata`,children:l.jsx(t.code,{children:`getHydrationData`})}),`
`,l.jsxs(t.p,{children:[`Đọc và phân tích dữ liệu JSON trong phần tử DOM `,l.jsx(t.code,{children:`<script type="application/json">`}),`. Mã gọi xác định kiểu kết quả dự kiến.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn cho SSR & Đẳng hình (Isomorphic)`}),` — Được bảo vệ bởi `,l.jsx(t.code,{children:`isDomRuntime()`}),`, đảm bảo an toàn tuyệt đối khi thực thi trong môi trường Server-Side Rendering (Node.js, Nitro, Bun, Cloudflare Workers): hàm trả về ngay `,l.jsx(t.code,{children:`defaultValue`}),` mà không gây lỗi tham chiếu biến toàn cục `,l.jsx(t.code,{children:`document`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Xác thực thẻ DOM nghiêm ngặt`}),` — Kiểm tra chính xác tên thẻ của phần tử tìm thấy (`,l.jsx(t.code,{children:`script.tagName === 'SCRIPT'`}),`), loại trừ trường hợp đọc nhầm dữ liệu từ các phần tử giao diện khác có cùng ID (như `,l.jsx(t.code,{children:`<div>`}),`, `,l.jsx(t.code,{children:`<input>`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tự động dọn dẹp DOM (Lifecycle Cleanup)`}),` — Mặc định (`,l.jsx(t.code,{children:`remove = true`}),`), hàm tự động xóa thẻ `,l.jsx(t.code,{children:`<script>`}),` khỏi cây DOM trong khối `,l.jsx(t.code,{children:`finally`}),` ngay sau khi đọc, giải phóng bộ nhớ và ngăn chặn việc đọc lặp lại dữ liệu cũ.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Điều phối lỗi tập trung qua ErrorCenter`}),` — Mọi sự cố phân tích cú pháp JSON hỏng đều được bắt giữ và gửi tới `,l.jsx(t.code,{children:`ErrorCenter`}),` theo mã `,l.jsx(t.code,{children:`group: 'hydration'`}),`, `,l.jsx(t.code,{children:`code: 'error'`}),`, ngăn chặn crash ứng dụng không mong muốn.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ định danh dạng số và chuỗi`}),` — Chấp nhận ID kiểu `,l.jsx(t.code,{children:`string | number`}),`, duy trì tính đối xứng đồng bộ với tiện ích phía server `,l.jsx(t.code,{children:`getElementSafeScript`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hợp đồng kiểu dữ liệu an toàn`}),` — Luôn trả về kiểu `,l.jsx(t.code,{children:`T`}),` có thể dự đoán được (hoặc dữ liệu đã giải mã, hoặc `,l.jsx(t.code,{children:`defaultValue`}),`), không bao giờ trả về `,l.jsx(t.code,{children:`undefined`}),` bất ngờ.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string | number`}),` — Thuộc tính ID duy nhất của thẻ `,l.jsx(t.code,{children:`<script>`}),` đích trong DOM.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`defaultValue: T`}),` — Giá trị mặc định trả về khi không tìm thấy thẻ, không đúng loại thẻ script, chạy trong môi trường SSR hoặc phân tích cú pháp JSON thất bại.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`remove: boolean = true`}),` — Có xóa phần tử script khỏi DOM sau khi đọc xong hay không.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`T`}),` — Đối tượng trạng thái đã được giải tuần tự hóa, hoặc `,l.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};