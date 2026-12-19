import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toCountry - Trích xuất và xác thực mã quốc gia`}),`
`,l.jsx(n.h1,{id:`tocountry`,children:l.jsx(n.code,{children:`toCountry`})}),`
`,l.jsxs(n.p,{children:[`Trích xuất và xác thực mã quốc gia ISO 2 chữ cái viết hoa từ chuỗi vị trí, định danh ngôn ngữ (locale) hoặc mã quốc gia thông qua danh mục `,l.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ thẻ con BCP-47`}),` — Trích xuất chính xác mã khu vực 2 chữ cái từ các thẻ BCP-47 tiêu chuẩn và phức tạp (ví dụ: `,l.jsx(n.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(n.code,{children:`'CN'`}),`, `,l.jsx(n.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(n.code,{children:`'US'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ nhiều định dạng thẻ ngôn ngữ`}),` — Hoạt động với định dạng chuẩn (`,l.jsx(n.code,{children:`'en-US'`}),`), dấu gạch dưới (`,l.jsx(n.code,{children:`'en_US'`}),`), không phân biệt chữ hoa chữ thường (`,l.jsx(n.code,{children:`'en-gb'`}),` -> `,l.jsx(n.code,{children:`'GB'`}),`) và đảo ngược (`,l.jsx(n.code,{children:`'RU-ru'`}),` -> `,l.jsx(n.code,{children:`'RU'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Phân giải mã quốc gia thay thế`}),` — Tự động chuyển đổi các mã quốc gia thay thế hoặc lịch sử được khai báo trong `,l.jsx(n.code,{children:`GeoList`}),` (ví dụ: `,l.jsx(n.code,{children:`'UK'`}),` -> `,l.jsx(n.code,{children:`'GB'`}),`, `,l.jsx(n.code,{children:`'EN'`}),` -> `,l.jsx(n.code,{children:`'US'`}),`, `,l.jsx(n.code,{children:`'BY_BY'`}),` -> `,l.jsx(n.code,{children:`'BY'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Xác thực chặt chẽ qua `,l.jsx(n.code,{children:`GeoList`}),` hoặc trích xuất thô`]}),` — Phân biệt mã quốc gia với mã ngôn ngữ viết thường (`,l.jsx(n.code,{children:`'en'`}),` -> `,l.jsx(n.code,{children:`''`}),`, `,l.jsx(n.code,{children:`'ru'`}),` -> `,l.jsx(n.code,{children:`''`}),`). Mặc định xác thực qua `,l.jsx(n.code,{children:`GeoList`}),`, hoặc trả về mã quốc gia viết hoa trích xuất thô khi `,l.jsx(n.code,{children:`raw = true`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Tương thích SSR và kiểm tra kiểu an toàn`}),` — Hàm thuần túy không có tác dụng phụ, sử dụng `,l.jsx(n.code,{children:`isString()`}),` để loại bỏ an toàn các giá trị không phải chuỗi, `,l.jsx(n.code,{children:`null`}),` và `,l.jsx(n.code,{children:`undefined`}),` mà không gây ra ngoại lệ khi thực thi.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Chuỗi vị trí hoặc mã quốc gia cần phân tích và xác thực.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`raw?: boolean`}),` — Có bỏ qua tra cứu `,l.jsx(n.code,{children:`GeoList`}),` và trả về mã quốc gia trích xuất thô hay không.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Trả về:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Mã quốc gia viết hoa (ví dụ: `,l.jsx(n.code,{children:`'US'`}),`, `,l.jsx(n.code,{children:`'GB'`}),`, `,l.jsx(n.code,{children:`'VN'`}),`, `,l.jsx(n.code,{children:`'BY_BY'`}),`) hoặc chuỗi rỗng nếu không tìm thấy.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toCountry } from '@dxtmisha/functional-basic'

// 1. Mã quốc gia trực tiếp
toCountry('US') // 'US'
toCountry('VN') // 'VN'

// 2. Thẻ ngôn ngữ tiêu chuẩn và đảo ngược
toCountry('en-US') // 'US'
toCountry('en_US') // 'US'
toCountry('RU-ru') // 'RU'
toCountry('en-gb') // 'GB'

// 3. Thẻ BCP-47 phức tạp
toCountry('zh-Hans-CN')          // 'CN'
toCountry('en-US-u-ca-gregory')  // 'US'

// 4. Mã quốc gia thay thế (qua GeoList)
toCountry('UK')       // 'GB'
toCountry('en-UK')    // 'GB'
toCountry('BY_BY')    // 'BY'
toCountry('ru-BY_BY') // 'BY'

// 5. Chế độ trích xuất thô (raw = true)
toCountry('QQ-qq', true)    // 'QQ'
toCountry('ru-BY_BY', true) // 'BY_BY'
toCountry('BY_BY', true)    // 'BY_BY'
toCountry('vi', true)       // ''

// 6. Mã chỉ có ngôn ngữ hoặc giá trị không hợp lệ
toCountry('en')       // '' (chỉ là ngôn ngữ, không phải quốc gia)
toCountry('')         // ''
toCountry(undefined)  // ''
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};