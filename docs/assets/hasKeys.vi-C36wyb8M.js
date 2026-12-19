import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/hasKeys - Kiểm tra đối tượng có thuộc tính riêng`}),`
`,l.jsx(n.h1,{id:`haskeys`,children:l.jsx(n.code,{children:`hasKeys`})}),`
`,l.jsx(n.p,{children:`Hàm tiện ích bảo vệ kiểu (type guard), kiểm tra xem đối tượng hoặc hàm có ít nhất một thuộc tính riêng có thể liệt kê với khóa chuỗi hay không. Khóa symbol, thuộc tính không thể liệt kê và thuộc tính kế thừa không được tính.`}),`
`,l.jsx(n.h2,{id:`tính-năng-nổi-bật`,children:`Tính năng nổi bật`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đánh giá ngắt mạch (Short-circuit)`}),` — Dừng kiểm tra khi phát hiện thuộc tính riêng đầu tiên có thể liệt kê với khóa chuỗi, tránh tạo mảng trung gian `,l.jsx(n.code,{children:`Object.keys()`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Chỉ thuộc tính riêng`}),` — Dùng `,l.jsx(n.code,{children:`Object.hasOwn`}),` để bỏ qua thuộc tính kế thừa. Thuộc tính riêng có thể liệt kê mang tên `,l.jsx(n.code,{children:`toString`}),`, `,l.jsx(n.code,{children:`valueOf`}),` hoặc `,l.jsx(n.code,{children:`constructor`}),` vẫn được tính như bình thường.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ đối tượng không có prototype`}),` — Hoạt động an toàn với các đối tượng từ điển tạo bởi `,l.jsx(n.code,{children:`Object.create(null)`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn với giá trị nguyên thủy`}),` — Trả về `,l.jsx(n.code,{children:`false`}),` một cách an toàn khi nhận `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, số, chuỗi mà không gây ra lỗi ngoại lệ.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Thu hẹp kiểu trong TypeScript`}),` — Hoạt động như một type guard `,l.jsx(n.code,{children:`object is T`}),`, giúp thu hẹp kiểu `,l.jsx(n.code,{children:`unknown`}),` thành đối tượng có dữ liệu.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đẳng hình cho SSR`}),` — Hàm thuần túy không phụ thuộc vào DOM hoặc đối tượng trình duyệt toàn cục.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`object: unknown`}),` — Đối tượng hoặc giá trị thuộc bất kỳ kiểu nào cần kiểm tra.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`boolean`}),` (`,l.jsx(n.code,{children:`object is T`}),`) — Trả về `,l.jsx(n.code,{children:`true`}),` nếu đối tượng hoặc hàm có ít nhất một thuộc tính riêng có thể liệt kê với khóa chuỗi, ngược lại là `,l.jsx(n.code,{children:`false`}),`. Hàm không có thuộc tính riêng có thể liệt kê và mảng rỗng đều trả về `,l.jsx(n.code,{children:`false`}),`.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { hasKeys } from '@dxtmisha/functional-basic'

// 1. Đối tượng cơ bản
hasKeys({ name: 'Alice' }) // true
hasKeys({})                // false

// 2. Thuộc tính có giá trị falsy
hasKeys({ count: 0 })      // true
hasKeys({ flag: false })   // true
hasKeys({ text: '' })      // true

// 3. Bảo vệ khỏi thuộc tính kế thừa
hasKeys({})                // false (toString, valueOf bị bỏ qua)

// 4. An toàn với giá trị nguyên thủy và nullish
hasKeys(null)              // false
hasKeys(undefined)         // false
hasKeys('hello')           // false
hasKeys(123)               // false
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};