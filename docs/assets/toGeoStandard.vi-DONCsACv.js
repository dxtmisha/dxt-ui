import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toGeoStandard - Chuyển đổi GeoItem thành chuỗi định danh chuẩn`}),`
`,l.jsx(t.h1,{id:`togeostandard`,children:l.jsx(t.code,{children:`toGeoStandard`})}),`
`,l.jsxs(t.p,{children:[`Chuyển đổi đối tượng dữ liệu địa lý (`,l.jsx(t.code,{children:`GeoItem`}),`) thành chuỗi định danh chuẩn dạng `,l.jsx(t.code,{children:`'ngôn ngữ-quốc gia'`}),` (ví dụ: `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'ru-RU'`}),`, `,l.jsx(t.code,{children:`'vi-VN'`}),`). Hỗ trợ ghi đè ngôn ngữ tùy chọn và cờ `,l.jsx(t.code,{children:`raw`}),` để bỏ qua chuẩn hóa ngôn ngữ trùng lặp.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Định dạng `,l.jsx(t.code,{children:`'ngôn ngữ-quốc gia'`}),` tiêu chuẩn`]}),` — Tạo chuỗi quy chuẩn từ các thuộc tính `,l.jsx(t.code,{children:`language`}),` và `,l.jsx(t.code,{children:`country`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Ghi đè ngôn ngữ`}),` — Cho phép chỉ định ngôn ngữ thay thế cho quốc gia cụ thể, được xác thực qua `,l.jsx(t.code,{children:`toLanguage`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Cờ `,l.jsx(t.code,{children:`raw`})]}),` — Bỏ qua chuẩn hóa ngôn ngữ lần hai khi đã có giá trị đã xử lý trước.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Xử lý an toàn`}),` — Trả về chuỗi rỗng một cách an toàn khi đối tượng `,l.jsx(t.code,{children:`item`}),` không tồn tại.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`item?: GeoItem | null`}),` — Đối tượng dữ liệu địa lý.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`language?: string | null`}),` — Mã ngôn ngữ ghi đè tùy chọn.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`raw?: boolean`}),` — Có bỏ qua chuẩn hóa ngôn ngữ qua `,l.jsx(t.code,{children:`toLanguage`}),` khi là `,l.jsx(t.code,{children:`true`}),` hay không.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Trả về:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Chuỗi mã định danh chuẩn hoặc chuỗi rỗng.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toGeoStandard } from '@dxtmisha/functional-basic'

const vietnam = { country: 'VN', language: 'vi' }
const usa = { country: 'US', language: 'en' }

// 1. Chuyển đổi tiêu chuẩn
toGeoStandard(vietnam) // 'vi-VN'
toGeoStandard(usa)     // 'en-US'

// 2. Ghi đè ngôn ngữ (chuẩn hóa qua toLanguage)
toGeoStandard(vietnam, 'en') // 'en-VN'
toGeoStandard(usa, 'ua')     // 'uk-US'

// 3. Cờ raw (không chuẩn hóa lại)
toGeoStandard(vietnam, 'custom-lang', true) // 'custom-lang-VN'

// 4. Trường hợp biên
toGeoStandard(undefined) // ''
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};