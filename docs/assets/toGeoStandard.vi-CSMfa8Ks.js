import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toGeoStandard - Chuyển đổi GeoItem thành chuỗi định danh chuẩn`}),`
`,l.jsx(n.h1,{id:`togeostandard`,children:l.jsx(n.code,{children:`toGeoStandard`})}),`
`,l.jsxs(n.p,{children:[`Chuyển đổi đối tượng dữ liệu địa lý (`,l.jsx(n.code,{children:`GeoItem`}),`) thành chuỗi định danh chuẩn dạng `,l.jsx(n.code,{children:`'ngôn ngữ-quốc gia'`}),` (ví dụ: `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'ru-RU'`}),`, `,l.jsx(n.code,{children:`'vi-VN'`}),`). Hỗ trợ ghi đè ngôn ngữ tùy chọn và cờ `,l.jsx(n.code,{children:`raw`}),` để bỏ qua chuẩn hóa ngôn ngữ trùng lặp.`]}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Định dạng `,l.jsx(n.code,{children:`'ngôn ngữ-quốc gia'`}),` tiêu chuẩn`]}),` — Tạo chuỗi quy chuẩn từ các thuộc tính `,l.jsx(n.code,{children:`language`}),` và `,l.jsx(n.code,{children:`country`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Ghi đè ngôn ngữ`}),` — Cho phép chỉ định ngôn ngữ thay thế cho quốc gia cụ thể, được xác thực qua `,l.jsx(n.code,{children:`toLanguage`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Cờ `,l.jsx(n.code,{children:`raw`})]}),` — Bỏ qua chuẩn hóa ngôn ngữ lần hai khi đã có giá trị đã xử lý trước.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Xử lý an toàn`}),` — Trả về chuỗi rỗng một cách an toàn khi đối tượng `,l.jsx(n.code,{children:`item`}),` không tồn tại.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`item?: GeoItem | null`}),` — Đối tượng dữ liệu địa lý.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`language?: string | null`}),` — Mã ngôn ngữ ghi đè tùy chọn.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`raw?: boolean`}),` — Có bỏ qua chuẩn hóa ngôn ngữ qua `,l.jsx(n.code,{children:`toLanguage`}),` khi là `,l.jsx(n.code,{children:`true`}),` hay không.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Trả về:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Chuỗi mã định danh chuẩn hoặc chuỗi rỗng.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};