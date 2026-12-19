import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/toGeoItemFull - Chuyển đổi GeoItem sang GeoItemFull`}),`
`,l.jsx(n.h1,{id:`togeoitemfull`,children:l.jsx(n.code,{children:`toGeoItemFull`})}),`
`,l.jsxs(n.p,{children:[`Chuyển đổi đối tượng địa lý cơ bản (`,l.jsx(n.code,{children:`GeoItem`}),`) thành đối tượng địa lý đầy đủ (`,l.jsx(n.code,{children:`GeoItemFull`}),`) với các trường vị trí đã phân giải (`,l.jsx(n.code,{children:`standard`}),`, `,l.jsx(n.code,{children:`location`}),`, `,l.jsx(n.code,{children:`locationCountry`}),`, `,l.jsx(n.code,{children:`locationLanguage`}),`) và giá trị mặc định (`,l.jsx(n.code,{children:`firstDay`}),`).`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`item: GeoItem`}),` — Đối tượng dữ liệu địa lý cơ bản.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: string`}),` — Mã định danh, quốc gia hoặc ngôn ngữ tùy chọn để phân giải vị trí hiện tại.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Trả về:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`GeoItemFull`}),` — Đối tượng dữ liệu địa lý đầy đủ với thông tin vị trí và định chuẩn.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toGeoItemFull } from '@dxtmisha/functional-basic'

const baseVn = { country: 'VN', language: 'vi', firstDay: 'Mo' }

// 1. Chuyển đổi mặc định
toGeoItemFull(baseVn)
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'vi-VN', location: 'vi-VN', locationCountry: 'VN', locationLanguage: 'vi' }

// 2. Ghi đè mã ngôn ngữ-quốc gia
toGeoItemFull(baseVn, 'en-VN')
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'en-VN', location: 'en-VN', locationCountry: 'VN', locationLanguage: 'en' }
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};