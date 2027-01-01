import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toLocale - Chuẩn hóa định dạng ngôn ngữ và quốc gia (aa-AA)`}),`
`,l.jsx(t.h1,{id:`tolocale`,children:l.jsx(t.code,{children:`toLocale`})}),`
`,l.jsxs(t.p,{children:[`Chuyển đổi chuỗi định danh ngôn ngữ đầy đủ thành định dạng chuẩn quy chuẩn `,l.jsx(t.code,{children:`aa-AA`}),` (ví dụ: `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'ru-RU'`}),`, `,l.jsx(t.code,{children:`'vi-VN'`}),`). Nếu chuỗi đầu vào không phải là định dạng đầy đủ (chỉ có quốc gia hoặc chỉ có ngôn ngữ) hoặc không hợp lệ, hàm sẽ trả về chuỗi rỗng `,l.jsx(t.code,{children:`''`}),`.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Định dạng quy chuẩn `,l.jsx(t.code,{children:`aa-AA`})]}),` — Đảm bảo đầu ra theo chuẩn `,l.jsx(t.code,{children:`[mã ngôn ngữ 2 ký tự]-[mã quốc gia 2 ký tự]`}),` (ngôn ngữ chữ thường, quốc gia chữ hoa).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Yêu cầu định dạng đầy đủ`}),` — Bắt buộc phải có cả ngôn ngữ và quốc gia. Các đầu vào không đầy đủ như chỉ có mã quốc gia (`,l.jsx(t.code,{children:`'US'`}),`) hoặc chỉ có mã ngôn ngữ (`,l.jsx(t.code,{children:`'vi'`}),`) sẽ trả về chuỗi rỗng `,l.jsx(t.code,{children:`''`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ thẻ con BCP-47`}),` — Trích xuất chính xác từ các thẻ mở rộng (ví dụ: `,l.jsx(t.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(t.code,{children:`'zh-CN'`}),`, `,l.jsx(t.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(t.code,{children:`'en-US'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Định dạng chuỗi linh hoạt`}),` — Hỗ trợ chuẩn (`,l.jsx(t.code,{children:`'en-US'`}),`), dấu gạch dưới (`,l.jsx(t.code,{children:`'en_US'`}),`), không phân biệt chữ hoa chữ thường (`,l.jsx(t.code,{children:`'en-gb'`}),` -> `,l.jsx(t.code,{children:`'en-GB'`}),`) và đảo ngược (`,l.jsx(t.code,{children:`'RU-ru'`}),` -> `,l.jsx(t.code,{children:`'ru-RU'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn và tương thích SSR`}),` — Xử lý an toàn các giá trị `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, chuỗi rỗng và kiểu không phải chuỗi mà không gây ra lỗi ngoại lệ.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Chuỗi định danh ngôn ngữ cần chuẩn hóa.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Trả về:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Mã quy chuẩn dạng `,l.jsx(t.code,{children:`aa-AA`}),` hoặc chuỗi rỗng nếu không đầy đủ hoặc không xác định được.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};