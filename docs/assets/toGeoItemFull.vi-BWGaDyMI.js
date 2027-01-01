import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toGeoItemFull - Chuyển đổi GeoItem sang GeoItemFull`}),`
`,l.jsx(t.h1,{id:`togeoitemfull`,children:l.jsx(t.code,{children:`toGeoItemFull`})}),`
`,l.jsxs(t.p,{children:[`Chuyển đổi đối tượng địa lý cơ bản (`,l.jsx(t.code,{children:`GeoItem`}),`) thành đối tượng địa lý đầy đủ (`,l.jsx(t.code,{children:`GeoItemFull`}),`) với các trường vị trí đã phân giải (`,l.jsx(t.code,{children:`standard`}),`, `,l.jsx(t.code,{children:`location`}),`, `,l.jsx(t.code,{children:`locationCountry`}),`, `,l.jsx(t.code,{children:`locationLanguage`}),`) và giá trị mặc định (`,l.jsx(t.code,{children:`firstDay`}),`).`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`item: GeoItem`}),` — Đối tượng dữ liệu địa lý cơ bản.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: string`}),` — Mã định danh, quốc gia hoặc ngôn ngữ tùy chọn để phân giải vị trí hiện tại.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Trả về:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`GeoItemFull`}),` — Đối tượng dữ liệu địa lý đầy đủ với thông tin vị trí và định chuẩn.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toGeoItemFull } from '@dxtmisha/functional-basic'

const baseVn = { country: 'VN', language: 'vi', firstDay: 'Mo' }

// 1. Chuyển đổi mặc định
toGeoItemFull(baseVn)
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'vi-VN', location: 'vi-VN', locationCountry: 'VN', locationLanguage: 'vi' }

// 2. Ghi đè mã ngôn ngữ-quốc gia
toGeoItemFull(baseVn, 'en-VN')
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'en-VN', location: 'en-VN', locationCountry: 'VN', locationLanguage: 'en' }
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};