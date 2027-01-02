import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElementSafeScript - Tạo một script an toàn cho hydration`}),`
`,l.jsx(t.h1,{id:`getelementsafescript`,children:l.jsx(t.code,{children:`getElementSafeScript`})}),`
`,l.jsxs(t.p,{children:[`Tạo chuỗi phần tử HTML `,l.jsx(t.code,{children:`<script type="application/json">`}),` an toàn chống chèn mã độc (injection-safe), được tối ưu hóa cho quá trình truyền dữ liệu từ máy chủ sang máy khách (SSR-to-client hydration), đồng bộ hóa trạng thái và nhúng dữ liệu được tuần tự hóa.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Mở chú thích HTML`}),` — Mã hóa `,l.jsx(t.code,{children:`<!--`}),` thành `,l.jsx(t.code,{children:`\\u003c!--`}),` để đoạn HTML đã lưu không nuốt phần đánh dấu sau script hydration. Khi đọc JSON, văn bản gốc được khôi phục.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Ngăn chặn XSS & Đóng thẻ script sớm`}),` — Vô hiệu hóa các cuộc tấn công phá vỡ ngữ cảnh script HTML bằng cách thoát toàn bộ các biến thể của thẻ đóng `,l.jsx(t.code,{children:`<\/script>`}),` thành `,l.jsx(t.code,{children:`<\\\\/script>`}),` (bao gồm chữ hoa/thường `,l.jsx(t.code,{children:`<\/Script>`}),`, khoảng trắng cuối `,l.jsx(t.code,{children:`<\/script >`}),`, dấu gạch chéo cuối `,l.jsx(t.code,{children:`<\/script/>`}),` và thẻ có thuộc tính `,l.jsx(t.code,{children:`<\/script attr="...">`}),`), ngăn parser HTML của trình duyệt đóng script trước thời hạn.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsxs(t.strong,{children:[`Thoát ký tự thuộc tính `,l.jsx(t.code,{children:`id`}),` mạnh mẽ`]}),` — Tận dụng tiện ích `,l.jsx(t.code,{children:`encodeAttribute`}),` để thoát toàn diện các ký tự đặc biệt (`,l.jsx(t.code,{children:`"`}),`, `,l.jsx(t.code,{children:`<`}),`, `,l.jsx(t.code,{children:`>`}),`, `,l.jsx(t.code,{children:`&`}),`, `,l.jsx(t.code,{children:`'`}),`) trong thuộc tính định danh, loại bỏ hoàn toàn nguy cơ thoát thuộc tính và tiêm thẻ HTML.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Tuần tự hóa JSON an toàn`}),` — Chuyển đổi an toàn các giá trị `,l.jsx(t.code,{children:`undefined`}),`, hàm, symbol và `,l.jsx(t.code,{children:`null`}),` thành chuỗi `,l.jsx(t.code,{children:`'null'`}),`, đảm bảo đầu ra JSON luôn hợp lệ.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Bảo toàn Unicode & Ký tự đa ngôn ngữ`}),` — Giữ nguyên vẹn văn bản tiếng Việt có dấu, chữ Cyrillic, ký tự CJK và các biểu tượng cảm xúc emoji đa byte (thuộc bình diện mở rộng astral plane) mà không bị lỗi font hay hỏng mã hóa.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsxs(t.strong,{children:[`Tích hợp đồng bộ với `,l.jsx(t.code,{children:`getHydrationData`})]}),` — Được thiết kế để làm việc đối xứng với tiện ích `,l.jsx(t.code,{children:`getHydrationData`}),` phía client, bảo đảm khôi phục dữ liệu nguyên vẹn không mất mát.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Thuần túy & Đẳng hình (Isomorphic)`}),` — Hàm thuần túy không có tác dụng phụ, không phụ thuộc vào DOM, thực thi với hiệu năng $O(n)$ trên Node.js, Nitro, Bun, Cloudflare Workers và trình duyệt.`]}),`
`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string | number`}),` — Định danh DOM duy nhất cho thẻ script. Các ký tự HTML đặc biệt được tự động mã hóa an toàn.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`data?: T`}),` — Dữ liệu cần tuần tự hóa sang JSON (`,l.jsx(t.code,{children:`<T = unknown>`}),`). Nếu bỏ trống hoặc là `,l.jsx(t.code,{children:`undefined`}),`, `,l.jsx(t.code,{children:`'null'`}),` sẽ được lưu trữ.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`string`}),` — Chuỗi thẻ HTML `,l.jsx(t.code,{children:`<script>`}),` an toàn, sẵn sàng để nhúng vào mã nguồn SSR.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { getElementSafeScript, getHydrationData } from '@dxtmisha/functional-basic'

// 1. Hydration trạng thái ứng dụng SSR cơ bản
const appState = {
theme: 'dark',
user: { id: 42, role: 'admin' },
counts: [10, 20, 30]
}
const htmlScript = getElementSafeScript('app-state', appState)
console.log(htmlScript)
// <script id="app-state" type="application/json">{"theme":"dark","user":{"id":42,"role":"admin"},"counts":[10,20,30]}<\/script>

// 2. Vô hiệu hóa XSS (thoát thẻ đóng script)
const untrustedPayload = {
comment: '<\/script><script>alert("XSS")<\/script>'
}
console.log(getElementSafeScript('safe-comment', untrustedPayload))
// <script id="safe-comment" type="application/json">{"comment":"<\\/script><script>alert(\\"XSS\\")<\\/script>"}<\/script>

// 3. Thoát thuộc tính ID an toàn
console.log(getElementSafeScript('user" onfocus="alert(1)', { ok: true }))
// <script id="user&quot; onfocus=&quot;alert(1)" type="application/json">{"ok":true}<\/script>

// 4. Khôi phục dữ liệu hoàn chỉnh phía máy khách
document.body.innerHTML = getElementSafeScript('sync-data', { counter: 100 })
const restored = getHydrationData<{ counter: number }>('sync-data', { counter: 0 })
console.log(restored.counter) // 100
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};