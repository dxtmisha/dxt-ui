import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toNumber - Chuyển đổi giá trị sang kiểu số`}),`
`,l.jsx(r.h1,{id:`tonumber`,children:l.jsx(r.code,{children:`toNumber`})}),`
`,l.jsx(r.p,{children:`Chuyển đổi một giá trị thành một số thực (float) hữu hạn. Hàm được thiết kế để xử lý nhiều kiểu định dạng khác nhau, bao gồm các ký tự phân cách phần nghìn và các dấu thập phân khác nhau.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Tham số:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần chuyển đổi.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Trả về:`}),`
`,l.jsx(r.code,{children:`number`}),` — Số thực sau khi phân tách hoặc `,l.jsx(r.code,{children:`0`}),` nếu chuyển đổi thất bại hoặc giá trị là vô hạn.`]}),`
`,l.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toNumber } from '@dxtmisha/functional-basic'

// 1. Xử lý các loại dấu phân cách
toNumber('1 250,50')       // 1250.5
toNumber('1,000,000.99')   // 1000000.99
toNumber('1.250,50')       // 1250.5

// 2. Loại bỏ các ký tự không phải số
toNumber('abc-12.5')       // -12.5
toNumber('$1,234.56')      // 1234.56

// 3. Số và các giá trị đặc biệt
toNumber(123.45)           // 123.45
toNumber(-0)               // 0 (đã chuẩn hóa)
toNumber(Infinity)         // 0
toNumber(undefined)        // 0
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};