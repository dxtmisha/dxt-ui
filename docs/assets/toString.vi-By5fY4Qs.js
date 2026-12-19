import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/toString - Chuyển đổi một giá trị thành chuỗi`}),`
`,l.jsx(n.h1,{id:`tostring`,children:l.jsx(n.code,{children:`toString`})}),`
`,l.jsxs(n.p,{children:[`Tiện ích chuyển đổi an toàn bất kỳ giá trị nào thành chuỗi. Trả về một chuỗi rỗng `,l.jsx(n.code,{children:`''`}),` nếu giá trị là `,l.jsx(n.code,{children:`null`}),` hoặc `,l.jsx(n.code,{children:`undefined`}),`.`]}),`
`,l.jsxs(n.p,{children:[`Khác với các cách tiếp cận thông thường (như `,l.jsx(n.code,{children:`value || ''`}),` hoặc chuỗi nội suy `,l.jsx(n.code,{children:"${value}"}),`):`]}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[`Các giá trị falsy (`,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`-0`}),`, `,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`0n`}),`) được giữ nguyên chính xác và chuyển thành `,l.jsx(n.code,{children:`'0'`}),`, `,l.jsx(n.code,{children:`'false'`}),`, không bị biến thành chuỗi rỗng.`]}),`
`,l.jsxs(n.li,{children:[`Symbol (`,l.jsx(n.code,{children:`Symbol(...)`}),`) được chuyển đổi an toàn thành `,l.jsx(n.code,{children:`'Symbol(...)'`}),` mà không ném lỗi `,l.jsx(n.code,{children:`TypeError`}),` (khác với phép nối chuỗi `,l.jsx(n.code,{children:`value + ''`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`null`}),` và `,l.jsx(n.code,{children:`undefined`}),` trả về an toàn chuỗi rỗng `,l.jsx(n.code,{children:`''`}),` mà không gây lỗi.`]}),`
`,l.jsxs(n.li,{children:[`Hỗ trợ các đối tượng có phương thức `,l.jsx(n.code,{children:`toString()`}),` hoặc `,l.jsx(n.code,{children:`Symbol.toPrimitive`}),` tùy chỉnh.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: T`}),` — Giá trị cần chuyển đổi.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`string`}),` — Biểu diễn chuỗi của giá trị, hoặc chuỗi rỗng nếu là `,l.jsx(n.code,{children:`null`}),` / `,l.jsx(n.code,{children:`undefined`}),`.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toString } from '@dxtmisha/functional-basic'

// Chuỗi và kiểu nguyên thủy cơ bản
toString('Xin chào')           // 'Xin chào'
toString(123)                  // '123'
toString(true)                 // 'true'

// Xử lý an toàn các giá trị falsy (không bị mất thành chuỗi rỗng)
toString(0)                    // '0'
toString(-0)                   // '0'
toString(false)                // 'false'
toString(0n)                   // '0'

// Giá trị nullish
toString(null)                 // ''
toString(undefined)            // ''

// Symbol (không gây lỗi TypeError)
toString(Symbol('id'))         // 'Symbol(id)'

// Mảng và đối tượng
toString([1, 2, 3])            // '1,2,3'
toString([])                   // ''
toString({ a: 1 })             // '[object Object]'
toString({ toString: () => 'custom' }) // 'custom'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};