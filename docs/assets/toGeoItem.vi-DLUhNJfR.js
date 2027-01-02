import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toGeoItem - Lấy đối tượng GeoItem theo mã`}),`
`,l.jsx(t.h1,{id:`togeoitem`,children:l.jsx(t.code,{children:`toGeoItem`})}),`
`,l.jsxs(t.p,{children:[`Tìm dữ liệu địa lý quốc gia và ngôn ngữ (`,l.jsx(t.code,{children:`GeoItem`}),`) theo mã kết hợp ngôn ngữ-quốc gia, mã quốc gia hoặc mã ngôn ngữ thông qua `,l.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tìm kiếm theo thẻ ngôn ngữ đầy đủ`}),` — Khớp các chuỗi định dạng kết hợp ngôn ngữ-quốc gia hoặc quốc gia-ngôn ngữ (ví dụ: `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'RU-ru'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Dự phòng theo mã quốc gia`}),` — Tìm dữ liệu quốc gia theo mã ISO 2 chữ cái hoặc các bí danh thay thế (ví dụ: `,l.jsx(t.code,{children:`'US'`}),`, `,l.jsx(t.code,{children:`'VN'`}),`, `,l.jsx(t.code,{children:`'UK'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Dự phòng theo mã ngôn ngữ`}),` — Tìm dữ liệu quốc gia mặc định theo mã ngôn ngữ (ví dụ: `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'vi'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Xử lý dữ liệu đầu vào an toàn`}),` — Hàm thuần túy không có tác dụng phụ, trả về `,l.jsx(t.code,{children:`undefined`}),` một cách an toàn cho các đầu vào không hợp lệ, chuỗi rỗng hoặc không phải chuỗi.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Mã định danh kết hợp, mã quốc gia hoặc mã ngôn ngữ để tìm kiếm.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Trả về:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`GeoItem | undefined`}),` — Đối tượng dữ liệu địa lý hoặc `,l.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};