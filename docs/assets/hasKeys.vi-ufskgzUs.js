import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/hasKeys - Kiểm tra đối tượng có thuộc tính riêng`}),`
`,l.jsx(t.h1,{id:`haskeys`,children:l.jsx(t.code,{children:`hasKeys`})}),`
`,l.jsx(t.p,{children:`Hàm tiện ích bảo vệ kiểu (type guard), kiểm tra xem đối tượng hoặc hàm có ít nhất một thuộc tính riêng có thể liệt kê với khóa chuỗi hay không. Khóa symbol, thuộc tính không thể liệt kê và thuộc tính kế thừa không được tính.`}),`
`,l.jsx(t.h2,{id:`tính-năng-nổi-bật`,children:`Tính năng nổi bật`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đánh giá ngắt mạch (Short-circuit)`}),` — Dừng kiểm tra khi phát hiện thuộc tính riêng đầu tiên có thể liệt kê với khóa chuỗi, tránh tạo mảng trung gian `,l.jsx(t.code,{children:`Object.keys()`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Chỉ thuộc tính riêng`}),` — Dùng `,l.jsx(t.code,{children:`Object.hasOwn`}),` để bỏ qua thuộc tính kế thừa. Thuộc tính riêng có thể liệt kê mang tên `,l.jsx(t.code,{children:`toString`}),`, `,l.jsx(t.code,{children:`valueOf`}),` hoặc `,l.jsx(t.code,{children:`constructor`}),` vẫn được tính như bình thường.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ đối tượng không có prototype`}),` — Hoạt động an toàn với các đối tượng từ điển tạo bởi `,l.jsx(t.code,{children:`Object.create(null)`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn với giá trị nguyên thủy`}),` — Trả về `,l.jsx(t.code,{children:`false`}),` một cách an toàn khi nhận `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, số, chuỗi mà không gây ra lỗi ngoại lệ.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Thu hẹp kiểu trong TypeScript`}),` — Hoạt động như một type guard `,l.jsx(t.code,{children:`object is T`}),`, giúp thu hẹp kiểu `,l.jsx(t.code,{children:`unknown`}),` thành đối tượng có dữ liệu.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đẳng hình cho SSR`}),` — Hàm thuần túy không phụ thuộc vào DOM hoặc đối tượng trình duyệt toàn cục.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`object: unknown`}),` — Đối tượng hoặc giá trị thuộc bất kỳ kiểu nào cần kiểm tra.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`boolean`}),` (`,l.jsx(t.code,{children:`object is T`}),`) — Trả về `,l.jsx(t.code,{children:`true`}),` nếu đối tượng hoặc hàm có ít nhất một thuộc tính riêng có thể liệt kê với khóa chuỗi, ngược lại là `,l.jsx(t.code,{children:`false`}),`. Hàm không có thuộc tính riêng có thể liệt kê và mảng rỗng đều trả về `,l.jsx(t.code,{children:`false`}),`.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};