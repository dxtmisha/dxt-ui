import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toCountry - Trích xuất và xác thực mã quốc gia`}),`
`,l.jsx(t.h1,{id:`tocountry`,children:l.jsx(t.code,{children:`toCountry`})}),`
`,l.jsxs(t.p,{children:[`Trích xuất và xác thực mã quốc gia ISO 2 chữ cái viết hoa từ chuỗi vị trí, định danh ngôn ngữ (locale) hoặc mã quốc gia thông qua danh mục `,l.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ thẻ con BCP-47`}),` — Trích xuất chính xác mã khu vực 2 chữ cái từ các thẻ BCP-47 tiêu chuẩn và phức tạp (ví dụ: `,l.jsx(t.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(t.code,{children:`'CN'`}),`, `,l.jsx(t.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(t.code,{children:`'US'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ nhiều định dạng thẻ ngôn ngữ`}),` — Hoạt động với định dạng chuẩn (`,l.jsx(t.code,{children:`'en-US'`}),`), dấu gạch dưới (`,l.jsx(t.code,{children:`'en_US'`}),`), không phân biệt chữ hoa chữ thường (`,l.jsx(t.code,{children:`'en-gb'`}),` -> `,l.jsx(t.code,{children:`'GB'`}),`) và đảo ngược (`,l.jsx(t.code,{children:`'RU-ru'`}),` -> `,l.jsx(t.code,{children:`'RU'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Phân giải mã quốc gia thay thế`}),` — Tự động chuyển đổi các mã quốc gia thay thế hoặc lịch sử được khai báo trong `,l.jsx(t.code,{children:`GeoList`}),` (ví dụ: `,l.jsx(t.code,{children:`'UK'`}),` -> `,l.jsx(t.code,{children:`'GB'`}),`, `,l.jsx(t.code,{children:`'EN'`}),` -> `,l.jsx(t.code,{children:`'US'`}),`, `,l.jsx(t.code,{children:`'BY_BY'`}),` -> `,l.jsx(t.code,{children:`'BY'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Xác thực chặt chẽ qua `,l.jsx(t.code,{children:`GeoList`}),` hoặc trích xuất thô`]}),` — Phân biệt mã quốc gia với mã ngôn ngữ viết thường (`,l.jsx(t.code,{children:`'en'`}),` -> `,l.jsx(t.code,{children:`''`}),`, `,l.jsx(t.code,{children:`'ru'`}),` -> `,l.jsx(t.code,{children:`''`}),`). Mặc định xác thực qua `,l.jsx(t.code,{children:`GeoList`}),`, hoặc trả về mã quốc gia viết hoa trích xuất thô khi `,l.jsx(t.code,{children:`raw = true`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tương thích SSR và kiểm tra kiểu an toàn`}),` — Hàm thuần túy không có tác dụng phụ, sử dụng `,l.jsx(t.code,{children:`isString()`}),` để loại bỏ an toàn các giá trị không phải chuỗi, `,l.jsx(t.code,{children:`null`}),` và `,l.jsx(t.code,{children:`undefined`}),` mà không gây ra ngoại lệ khi thực thi.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Chuỗi vị trí hoặc mã quốc gia cần phân tích và xác thực.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`raw?: boolean`}),` — Có bỏ qua tra cứu `,l.jsx(t.code,{children:`GeoList`}),` và trả về mã quốc gia trích xuất thô hay không.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Trả về:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Mã quốc gia viết hoa (ví dụ: `,l.jsx(t.code,{children:`'US'`}),`, `,l.jsx(t.code,{children:`'GB'`}),`, `,l.jsx(t.code,{children:`'VN'`}),`, `,l.jsx(t.code,{children:`'BY_BY'`}),`) hoặc chuỗi rỗng nếu không tìm thấy.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};