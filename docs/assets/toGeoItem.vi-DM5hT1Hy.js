import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toGeoItem - Lấy đối tượng GeoItem theo mã`}),`
`,l.jsx(n.h1,{id:`togeoitem`,children:l.jsx(n.code,{children:`toGeoItem`})}),`
`,l.jsxs(n.p,{children:[`Tìm dữ liệu địa lý quốc gia và ngôn ngữ (`,l.jsx(n.code,{children:`GeoItem`}),`) theo mã kết hợp ngôn ngữ-quốc gia, mã quốc gia hoặc mã ngôn ngữ thông qua `,l.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Tìm kiếm theo thẻ ngôn ngữ đầy đủ`}),` — Khớp các chuỗi định dạng kết hợp ngôn ngữ-quốc gia hoặc quốc gia-ngôn ngữ (ví dụ: `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'RU-ru'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Dự phòng theo mã quốc gia`}),` — Tìm dữ liệu quốc gia theo mã ISO 2 chữ cái hoặc các bí danh thay thế (ví dụ: `,l.jsx(n.code,{children:`'US'`}),`, `,l.jsx(n.code,{children:`'VN'`}),`, `,l.jsx(n.code,{children:`'UK'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Dự phòng theo mã ngôn ngữ`}),` — Tìm dữ liệu quốc gia mặc định theo mã ngôn ngữ (ví dụ: `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'vi'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Xử lý dữ liệu đầu vào an toàn`}),` — Hàm thuần túy không có tác dụng phụ, trả về `,l.jsx(n.code,{children:`undefined`}),` một cách an toàn cho các đầu vào không hợp lệ, chuỗi rỗng hoặc không phải chuỗi.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Mã định danh kết hợp, mã quốc gia hoặc mã ngôn ngữ để tìm kiếm.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Trả về:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`GeoItem | undefined`}),` — Đối tượng dữ liệu địa lý hoặc `,l.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toGeoItem } from '@dxtmisha/functional-basic'

// 1. Mã định danh đầy đủ (hỗ trợ dấu gạch dưới, chữ hoa/thường và BCP-47)
toGeoItem('en-US') // { country: 'US', language: 'en', ... }
toGeoItem('en_US') // { country: 'US', language: 'en', ... }
toGeoItem('RU-ru') // { country: 'RU', language: 'ru', ... }
toGeoItem('en-gb') // { country: 'GB', language: 'en', ... }
toGeoItem('zh-Hans-CN') // { country: 'CN', language: 'zh', ... }

// 2. Mã quốc gia
toGeoItem('VN')    // { country: 'VN', language: 'vi', ... }
toGeoItem('UK')    // { country: 'GB', language: 'en', ... }

// 3. Mã ngôn ngữ
toGeoItem('ru')    // { country: 'RU', language: 'ru', ... }

// 4. Mã không hợp lệ hoặc không khớp
toGeoItem('XYZ')   // undefined
toGeoItem(null)    // undefined
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};