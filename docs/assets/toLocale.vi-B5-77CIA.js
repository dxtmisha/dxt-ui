import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toLocale - Chuẩn hóa định dạng ngôn ngữ và quốc gia (aa-AA)`}),`
`,l.jsx(n.h1,{id:`tolocale`,children:l.jsx(n.code,{children:`toLocale`})}),`
`,l.jsxs(n.p,{children:[`Chuyển đổi chuỗi định danh ngôn ngữ đầy đủ thành định dạng chuẩn quy chuẩn `,l.jsx(n.code,{children:`aa-AA`}),` (ví dụ: `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'ru-RU'`}),`, `,l.jsx(n.code,{children:`'vi-VN'`}),`). Nếu chuỗi đầu vào không phải là định dạng đầy đủ (chỉ có quốc gia hoặc chỉ có ngôn ngữ) hoặc không hợp lệ, hàm sẽ trả về chuỗi rỗng `,l.jsx(n.code,{children:`''`}),`.`]}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Định dạng quy chuẩn `,l.jsx(n.code,{children:`aa-AA`})]}),` — Đảm bảo đầu ra theo chuẩn `,l.jsx(n.code,{children:`[mã ngôn ngữ 2 ký tự]-[mã quốc gia 2 ký tự]`}),` (ngôn ngữ chữ thường, quốc gia chữ hoa).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Yêu cầu định dạng đầy đủ`}),` — Bắt buộc phải có cả ngôn ngữ và quốc gia. Các đầu vào không đầy đủ như chỉ có mã quốc gia (`,l.jsx(n.code,{children:`'US'`}),`) hoặc chỉ có mã ngôn ngữ (`,l.jsx(n.code,{children:`'vi'`}),`) sẽ trả về chuỗi rỗng `,l.jsx(n.code,{children:`''`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ thẻ con BCP-47`}),` — Trích xuất chính xác từ các thẻ mở rộng (ví dụ: `,l.jsx(n.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(n.code,{children:`'zh-CN'`}),`, `,l.jsx(n.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Định dạng chuỗi linh hoạt`}),` — Hỗ trợ chuẩn (`,l.jsx(n.code,{children:`'en-US'`}),`), dấu gạch dưới (`,l.jsx(n.code,{children:`'en_US'`}),`), không phân biệt chữ hoa chữ thường (`,l.jsx(n.code,{children:`'en-gb'`}),` -> `,l.jsx(n.code,{children:`'en-GB'`}),`) và đảo ngược (`,l.jsx(n.code,{children:`'RU-ru'`}),` -> `,l.jsx(n.code,{children:`'ru-RU'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn và tương thích SSR`}),` — Xử lý an toàn các giá trị `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, chuỗi rỗng và kiểu không phải chuỗi mà không gây ra lỗi ngoại lệ.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Chuỗi định danh ngôn ngữ cần chuẩn hóa.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Trả về:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Mã quy chuẩn dạng `,l.jsx(n.code,{children:`aa-AA`}),` hoặc chuỗi rỗng nếu không đầy đủ hoặc không xác định được.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toLocale } from '@dxtmisha/functional-basic'

// 1. Thẻ ngôn ngữ đầy đủ tiêu chuẩn và đảo ngược
toLocale('en-US') // 'en-US'
toLocale('ru_RU') // 'ru-RU'
toLocale('RU-ru') // 'ru-RU'
toLocale('en-gb') // 'en-GB'

// 2. Thẻ BCP-47 phức tạp
toLocale('zh-Hans-CN')         // 'zh-CN'
toLocale('en-US-u-ca-gregory') // 'en-US'

// 3. Định dạng không đầy đủ (chỉ có quốc gia hoặc chỉ có ngôn ngữ) trả về chuỗi rỗng
toLocale('US') // ''
toLocale('RU') // ''
toLocale('ru') // ''
toLocale('vi') // ''

// 4. Giá trị không hợp lệ
toLocale('')         // ''
toLocale(undefined)  // ''
toLocale(null)       // ''
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};