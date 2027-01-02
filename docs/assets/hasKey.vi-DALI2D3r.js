import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/hasKey - Kiểm tra khóa thuộc tính riêng của đối tượng`}),`
`,l.jsx(t.h1,{id:`haskey`,children:l.jsx(t.code,{children:`hasKey`})}),`
`,l.jsx(t.p,{children:`Tiện ích bảo vệ kiểu (type guard) hiệu năng cao, xác định xem thuộc tính được chỉ định có tồn tại trực tiếp trên một đối tượng hoặc hàm dưới dạng thuộc tính riêng hay không.`}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Bảo vệ chống Prototype Pollution`}),` — Kiểm tra nghiêm ngặt các thuộc tính riêng thông qua `,l.jsx(t.code,{children:`Object.hasOwn`}),` gốc, loại bỏ các kết quả dương tính giả từ chuỗi prototype (`,l.jsx(t.code,{children:`toString`}),`, `,l.jsx(t.code,{children:`valueOf`}),`, `,l.jsx(t.code,{children:`constructor`}),`, `,l.jsx(t.code,{children:`__proto__`}),`, `,l.jsx(t.code,{children:`hasOwnProperty`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ đối tượng không có Prototype`}),` — Hoàn toàn an toàn với các từ điển tạo bởi `,l.jsx(t.code,{children:`Object.create(null)`}),` không kế thừa `,l.jsx(t.code,{children:`hasOwnProperty`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn với giá trị nguyên thủy & Falsy`}),` — Không bao giờ gây lỗi ngoại lệ khi truyền `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, số, chuỗi, boolean, symbol hoặc BigInt, trả về `,l.jsx(t.code,{children:`false`}),` một cách an toàn.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ đầy đủ các kiểu khóa`}),` — Hoạt động với chuỗi ký tự, chỉ mục số, `,l.jsx(t.code,{children:`Symbol`}),` và tên thuộc tính đa ngôn ngữ Unicode.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Rào chắn kiểu trong TypeScript`}),` — Hoạt động như một type guard `,l.jsx(t.code,{children:`object is T & Record<K, unknown>`}),`, cho phép truy cập thuộc tính an toàn mà không cần ép kiểu.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hàm và cấu trúc phức tạp`}),` — Xác định chính xác các thuộc tính riêng trên hàm, thể hiện của lớp, đối tượng đóng băng (`,l.jsx(t.code,{children:`Object.freeze`}),`) và thuộc tính không thể liệt kê (non-enumerable).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, hoàn toàn an toàn cho server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`object: unknown`}),` — Đối tượng, hàm hoặc giá trị bất kỳ cần kiểm tra.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`key: K`}),` (`,l.jsx(t.code,{children:`K extends PropertyKey = PropertyKey`}),`) — Khóa thuộc tính cần xác minh (`,l.jsx(t.code,{children:`string | number | symbol`}),`).`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`boolean`}),` (`,l.jsx(t.code,{children:`object is T & Record<K, unknown>`}),`) — Trả về `,l.jsx(t.code,{children:`true`}),` nếu thuộc tính tồn tại và thuộc trực tiếp về đối tượng; ngược lại trả về `,l.jsx(t.code,{children:`false`}),`.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { hasKey } from '@dxtmisha/functional-basic'

// 1. Kiểm tra thuộc tính đối tượng cơ bản
const user = { name: 'Alice', age: 30 }
hasKey(user, 'name')                   // true
hasKey(user, 'email')                  // false

// 2. Bảo vệ chống Prototype Pollution (thuộc tính kế thừa trả về false)
hasKey({}, 'toString')                 // false
hasKey({}, 'valueOf')                  // false
hasKey({}, 'constructor')              // false
hasKey({}, '__proto__')                // false

// Thuộc tính riêng được ghi đè rõ ràng sẽ trả về true
hasKey({ toString: 'custom' }, 'toString') // true

// 3. Từ điển không có prototype (Object.create(null))
const dict = Object.create(null)
dict.item = 'giá trị'
hasKey(dict, 'item')                   // true
hasKey(dict, 'missing')                // false
hasKey(dict, 'toString')               // false

// 4. An toàn với null, undefined và kiểu nguyên thủy
hasKey(null, 'foo')                    // false
hasKey(undefined, 'foo')               // false
hasKey(123, 'toString')                // false
hasKey('chuỗi', 0)                     // false
hasKey(false, 'valueOf')               // false

// 5. Khóa Symbol và chỉ mục số của mảng
const sym = Symbol('secret')
hasKey({ [sym]: 42 }, sym)             // true
hasKey(['a', 'b', 'c'], 0)             // true
hasKey(['a', 'b', 'c'], 10)            // false
hasKey(['a', 'b', 'c'], 'length')      // true

// 6. Thuộc tính không thể liệt kê và đối tượng đóng băng
const target = Object.freeze({ key: 'val' })
hasKey(target, 'key')                  // true

// 7. Thu hẹp kiểu trong TypeScript (Type Guard)
function processData(data: unknown) {
if (hasKey(data, 'title')) {
  // TypeScript tự động thu hẹp data để truy cập thuộc tính title
  console.log(data.title)
}
}
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};