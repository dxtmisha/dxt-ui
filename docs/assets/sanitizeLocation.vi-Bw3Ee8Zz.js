import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/sanitizeLocation - Xác thực và chuẩn hóa mã định danh ngôn ngữ`}),`
`,l.jsx(n.h1,{id:`sanitizelocation`,children:l.jsx(n.code,{children:`sanitizeLocation`})}),`
`,l.jsxs(n.p,{children:[`Xác thực và làm sạch chuỗi mã vị trí/ngôn ngữ bên ngoài. Hàm đảm bảo tính an toàn cho URL và cấu trúc hợp lệ của thẻ định danh bằng cách loại bỏ khoảng trắng ở hai đầu, kiểm tra độ dài tối đa (`,l.jsx(n.code,{children:`64`}),` ký tự) và kiểm tra cấu trúc thẻ con được phân tách bằng dấu gạch nối (`,l.jsx(n.code,{children:`-`}),`) hoặc gạch dưới (`,l.jsx(n.code,{children:`_`}),`), đồng thời giữ nguyên chữ hoa/thường và dấu phân cách gốc.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Mã vị trí/ngôn ngữ cần kiểm tra.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`string | undefined`}),` — Mã vị trí hợp lệ đã cắt khoảng trắng (ví dụ: `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'ru-BY_BY'`}),`, `,l.jsx(n.code,{children:`'VN'`}),`) hoặc `,l.jsx(n.code,{children:`undefined`}),` nếu giá trị không hợp lệ hoặc không an toàn.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { sanitizeLocation } from '@dxtmisha/functional-basic'

// 1. Loại bỏ khoảng trắng và giữ nguyên chữ hoa/thường cùng dấu phân cách
sanitizeLocation('  en-US  ')  // 'en-US'
sanitizeLocation('en_US')      // 'en_US'
sanitizeLocation('ru-BY_BY')   // 'ru-BY_BY'
sanitizeLocation('VN')         // 'VN'

// 2. Loại bỏ các chuỗi nguy hiểm hoặc ký tự không hợp lệ
sanitizeLocation('<script>alert(1)<\/script>') // undefined
sanitizeLocation('../en')                     // undefined
sanitizeLocation('en;drop table')             // undefined

// 3. Loại bỏ các giá trị không phải chuỗi hoặc cấu trúc sai
sanitizeLocation(undefined)   // undefined
sanitizeLocation(null)        // undefined
sanitizeLocation('12-34')     // undefined
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};