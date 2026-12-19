import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toLanguage - Trích xuất và xác thực mã ngôn ngữ`}),`
`,l.jsx(n.h1,{id:`tolanguage`,children:l.jsx(n.code,{children:`toLanguage`})}),`
`,l.jsxs(n.p,{children:[`Trích xuất và xác thực mã ngôn ngữ chuẩn viết thường từ chuỗi vị trí, định danh ngôn ngữ (locale) hoặc mã ngôn ngữ thông qua danh mục `,l.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ thẻ con BCP-47`}),` — Trích xuất chính xác mã ngôn ngữ chính 2 hoặc 3 chữ cái từ các thẻ BCP-47 tiêu chuẩn và nâng cao (ví dụ: `,l.jsx(n.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(n.code,{children:`'zh'`}),`, `,l.jsx(n.code,{children:`'cmn-SG'`}),` -> `,l.jsx(n.code,{children:`'cmn'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ nhiều định dạng thẻ ngôn ngữ`}),` — Hoạt động linh hoạt với định dạng chuẩn (`,l.jsx(n.code,{children:`'en-US'`}),`), dấu gạch dưới (`,l.jsx(n.code,{children:`'en_US'`}),`), không phân biệt chữ hoa chữ thường (`,l.jsx(n.code,{children:`'ru-ru'`}),` -> `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'EN-GB'`}),` -> `,l.jsx(n.code,{children:`'en'`}),`) và đảo ngược (`,l.jsx(n.code,{children:`'RU-ru'`}),` -> `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'VN_vi'`}),` -> `,l.jsx(n.code,{children:`'vi'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Phân giải mã ngôn ngữ thay thế`}),` — Tự động chuyển đổi các mã ngôn ngữ thay thế hoặc lịch sử được khai báo trong `,l.jsx(n.code,{children:`GeoList`}),` sang dạng chuẩn (ví dụ: `,l.jsx(n.code,{children:`'us'`}),` -> `,l.jsx(n.code,{children:`'en'`}),`, `,l.jsx(n.code,{children:`'ua'`}),` -> `,l.jsx(n.code,{children:`'uk'`}),`, `,l.jsx(n.code,{children:`'cz'`}),` -> `,l.jsx(n.code,{children:`'cs'`}),`, `,l.jsx(n.code,{children:`'il'`}),` -> `,l.jsx(n.code,{children:`'he'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Xác thực chặt chẽ qua `,l.jsx(n.code,{children:`GeoList`}),` hoặc trích xuất thô`]}),` — Phân biệt mã ngôn ngữ với mã quốc gia viết hoa (`,l.jsx(n.code,{children:`'US'`}),` -> `,l.jsx(n.code,{children:`''`}),`, `,l.jsx(n.code,{children:`'BY_BY'`}),` -> `,l.jsx(n.code,{children:`''`}),`). Mặc định kiểm tra ngôn ngữ qua `,l.jsx(n.code,{children:`GeoList`}),`, hoặc trả về mã ngôn ngữ chữ thường trích xuất thô khi `,l.jsx(n.code,{children:`raw = true`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Tương thích SSR và kiểm tra kiểu an toàn`}),` — Hàm thuần túy không có tác dụng phụ, sử dụng `,l.jsx(n.code,{children:`isString()`}),` để loại bỏ nhanh chóng các giá trị không phải chuỗi, `,l.jsx(n.code,{children:`null`}),` và `,l.jsx(n.code,{children:`undefined`}),` trong $O(1)$ mà không gây lỗi lúc chạy.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Chuỗi vị trí hoặc mã ngôn ngữ cần kiểm tra và xác thực.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`raw?: boolean`}),` — Có bỏ qua tra cứu `,l.jsx(n.code,{children:`GeoList`}),` và trả về mã ngôn ngữ trích xuất thô hay không.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Trả về:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Mã ngôn ngữ chữ thường (ví dụ: `,l.jsx(n.code,{children:`'en'`}),`, `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'vi'`}),`) hoặc chuỗi rỗng nếu không tìm thấy.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toLanguage } from '@dxtmisha/functional-basic'

// 1. Mã ngôn ngữ trực tiếp
toLanguage('en')  // 'en'
toLanguage('ru')  // 'ru'
toLanguage('cmn') // 'cmn'

// 2. Thẻ ngôn ngữ tiêu chuẩn và đảo ngược
toLanguage('en-US') // 'en'
toLanguage('en_US') // 'en'
toLanguage('RU-ru') // 'ru'
toLanguage('VN_vi') // 'vi'

// 3. Thẻ BCP-47 phức tạp
toLanguage('zh-Hans-CN')         // 'zh'
toLanguage('en-US-u-ca-gregory') // 'en'
toLanguage('cmn-SG')             // 'cmn'

// 4. Mã ngôn ngữ thay thế (qua GeoList)
toLanguage('ua')    // 'uk'
toLanguage('ua-UA') // 'uk'
toLanguage('cz')    // 'cs'
toLanguage('il')    // 'he'

// 5. Chế độ trích xuất thô (raw = true)
toLanguage('us-US', true) // 'us'
toLanguage('QQ-qq', true) // 'qq'
toLanguage('VN', true)    // ''
toLanguage('BY_BY', true) // ''

// 6. Mã chỉ có quốc gia hoặc giá trị không hợp lệ
toLanguage('US')      // '' (chỉ là quốc gia, không phải ngôn ngữ)
toLanguage('')        // ''
toLanguage(undefined) // ''
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};