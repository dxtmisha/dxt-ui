import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Địa lý & Ngôn ngữ/sanitizeLocation - Xác thực và chuẩn hóa mã định danh ngôn ngữ`}),`
`,l.jsx(t.h1,{id:`sanitizelocation`,children:l.jsx(t.code,{children:`sanitizeLocation`})}),`
`,l.jsxs(t.p,{children:[`Xác thực và làm sạch chuỗi mã vị trí/ngôn ngữ bên ngoài. Hàm đảm bảo tính an toàn cho URL và cấu trúc hợp lệ của thẻ định danh bằng cách loại bỏ khoảng trắng ở hai đầu, kiểm tra độ dài tối đa (`,l.jsx(t.code,{children:`64`}),` ký tự) và kiểm tra cấu trúc thẻ con được phân tách bằng dấu gạch nối (`,l.jsx(t.code,{children:`-`}),`) hoặc gạch dưới (`,l.jsx(t.code,{children:`_`}),`), đồng thời giữ nguyên chữ hoa/thường và dấu phân cách gốc.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Mã vị trí/ngôn ngữ cần kiểm tra.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`string | undefined`}),` — Mã vị trí hợp lệ đã cắt khoảng trắng (ví dụ: `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'ru-BY_BY'`}),`, `,l.jsx(t.code,{children:`'VN'`}),`) hoặc `,l.jsx(t.code,{children:`undefined`}),` nếu giá trị không hợp lệ hoặc không an toàn.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};