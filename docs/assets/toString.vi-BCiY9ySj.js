import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/toString - Chuyển đổi một giá trị thành chuỗi`}),`
`,l.jsx(t.h1,{id:`tostring`,children:l.jsx(t.code,{children:`toString`})}),`
`,l.jsxs(t.p,{children:[`Tiện ích chuyển đổi an toàn bất kỳ giá trị nào thành chuỗi. Trả về một chuỗi rỗng `,l.jsx(t.code,{children:`''`}),` nếu giá trị là `,l.jsx(t.code,{children:`null`}),` hoặc `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`,l.jsxs(t.p,{children:[`Khác với các cách tiếp cận thông thường (như `,l.jsx(t.code,{children:`value || ''`}),` hoặc chuỗi nội suy `,l.jsx(t.code,{children:"${value}"}),`):`]}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`Các giá trị falsy (`,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`-0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`0n`}),`) được giữ nguyên chính xác và chuyển thành `,l.jsx(t.code,{children:`'0'`}),`, `,l.jsx(t.code,{children:`'false'`}),`, không bị biến thành chuỗi rỗng.`]}),`
`,l.jsxs(t.li,{children:[`Symbol (`,l.jsx(t.code,{children:`Symbol(...)`}),`) được chuyển đổi an toàn thành `,l.jsx(t.code,{children:`'Symbol(...)'`}),` mà không ném lỗi `,l.jsx(t.code,{children:`TypeError`}),` (khác với phép nối chuỗi `,l.jsx(t.code,{children:`value + ''`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`null`}),` và `,l.jsx(t.code,{children:`undefined`}),` trả về an toàn chuỗi rỗng `,l.jsx(t.code,{children:`''`}),` mà không gây lỗi.`]}),`
`,l.jsxs(t.li,{children:[`Hỗ trợ các đối tượng có phương thức `,l.jsx(t.code,{children:`toString()`}),` hoặc `,l.jsx(t.code,{children:`Symbol.toPrimitive`}),` tùy chỉnh.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: T`}),` — Giá trị cần chuyển đổi.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`string`}),` — Biểu diễn chuỗi của giá trị, hoặc chuỗi rỗng nếu là `,l.jsx(t.code,{children:`null`}),` / `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};