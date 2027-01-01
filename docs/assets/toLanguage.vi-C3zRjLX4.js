import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toLanguage - Trích xuất và xác thực mã ngôn ngữ`}),`
`,l.jsx(t.h1,{id:`tolanguage`,children:l.jsx(t.code,{children:`toLanguage`})}),`
`,l.jsxs(t.p,{children:[`Trích xuất và xác thực mã ngôn ngữ chuẩn viết thường từ chuỗi vị trí, định danh ngôn ngữ (locale) hoặc mã ngôn ngữ thông qua danh mục `,l.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ thẻ con BCP-47`}),` — Trích xuất chính xác mã ngôn ngữ chính 2 hoặc 3 chữ cái từ các thẻ BCP-47 tiêu chuẩn và nâng cao (ví dụ: `,l.jsx(t.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(t.code,{children:`'zh'`}),`, `,l.jsx(t.code,{children:`'cmn-SG'`}),` -> `,l.jsx(t.code,{children:`'cmn'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ nhiều định dạng thẻ ngôn ngữ`}),` — Hoạt động linh hoạt với định dạng chuẩn (`,l.jsx(t.code,{children:`'en-US'`}),`), dấu gạch dưới (`,l.jsx(t.code,{children:`'en_US'`}),`), không phân biệt chữ hoa chữ thường (`,l.jsx(t.code,{children:`'ru-ru'`}),` -> `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'EN-GB'`}),` -> `,l.jsx(t.code,{children:`'en'`}),`) và đảo ngược (`,l.jsx(t.code,{children:`'RU-ru'`}),` -> `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'VN_vi'`}),` -> `,l.jsx(t.code,{children:`'vi'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Phân giải mã ngôn ngữ thay thế`}),` — Tự động chuyển đổi các mã ngôn ngữ thay thế hoặc lịch sử được khai báo trong `,l.jsx(t.code,{children:`GeoList`}),` sang dạng chuẩn (ví dụ: `,l.jsx(t.code,{children:`'us'`}),` -> `,l.jsx(t.code,{children:`'en'`}),`, `,l.jsx(t.code,{children:`'ua'`}),` -> `,l.jsx(t.code,{children:`'uk'`}),`, `,l.jsx(t.code,{children:`'cz'`}),` -> `,l.jsx(t.code,{children:`'cs'`}),`, `,l.jsx(t.code,{children:`'il'`}),` -> `,l.jsx(t.code,{children:`'he'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Xác thực chặt chẽ qua `,l.jsx(t.code,{children:`GeoList`}),` hoặc trích xuất thô`]}),` — Phân biệt mã ngôn ngữ với mã quốc gia viết hoa (`,l.jsx(t.code,{children:`'US'`}),` -> `,l.jsx(t.code,{children:`''`}),`, `,l.jsx(t.code,{children:`'BY_BY'`}),` -> `,l.jsx(t.code,{children:`''`}),`). Mặc định kiểm tra ngôn ngữ qua `,l.jsx(t.code,{children:`GeoList`}),`, hoặc trả về mã ngôn ngữ chữ thường trích xuất thô khi `,l.jsx(t.code,{children:`raw = true`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tương thích SSR và kiểm tra kiểu an toàn`}),` — Hàm thuần túy không có tác dụng phụ, sử dụng `,l.jsx(t.code,{children:`isString()`}),` để loại bỏ nhanh chóng các giá trị không phải chuỗi, `,l.jsx(t.code,{children:`null`}),` và `,l.jsx(t.code,{children:`undefined`}),` trong $O(1)$ mà không gây lỗi lúc chạy.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Chuỗi vị trí hoặc mã ngôn ngữ cần kiểm tra và xác thực.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`raw?: boolean`}),` — Có bỏ qua tra cứu `,l.jsx(t.code,{children:`GeoList`}),` và trả về mã ngôn ngữ trích xuất thô hay không.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Trả về:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Mã ngôn ngữ chữ thường (ví dụ: `,l.jsx(t.code,{children:`'en'`}),`, `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'vi'`}),`) hoặc chuỗi rỗng nếu không tìm thấy.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};