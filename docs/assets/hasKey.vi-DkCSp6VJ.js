import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/hasKey - Kiểm tra khóa thuộc tính riêng của đối tượng`}),`
`,l.jsx(n.h1,{id:`haskey`,children:l.jsx(n.code,{children:`hasKey`})}),`
`,l.jsx(n.p,{children:`Tiện ích bảo vệ kiểu (type guard) hiệu năng cao, xác định xem thuộc tính được chỉ định có tồn tại trực tiếp trên một đối tượng hoặc hàm dưới dạng thuộc tính riêng hay không.`}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Bảo vệ chống Prototype Pollution`}),` — Kiểm tra nghiêm ngặt các thuộc tính riêng thông qua `,l.jsx(n.code,{children:`Object.hasOwn`}),` gốc, loại bỏ các kết quả dương tính giả từ chuỗi prototype (`,l.jsx(n.code,{children:`toString`}),`, `,l.jsx(n.code,{children:`valueOf`}),`, `,l.jsx(n.code,{children:`constructor`}),`, `,l.jsx(n.code,{children:`__proto__`}),`, `,l.jsx(n.code,{children:`hasOwnProperty`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ đối tượng không có Prototype`}),` — Hoàn toàn an toàn với các từ điển tạo bởi `,l.jsx(n.code,{children:`Object.create(null)`}),` không kế thừa `,l.jsx(n.code,{children:`hasOwnProperty`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn với giá trị nguyên thủy & Falsy`}),` — Không bao giờ gây lỗi ngoại lệ khi truyền `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, số, chuỗi, boolean, symbol hoặc BigInt, trả về `,l.jsx(n.code,{children:`false`}),` một cách an toàn.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ đầy đủ các kiểu khóa`}),` — Hoạt động với chuỗi ký tự, chỉ mục số, `,l.jsx(n.code,{children:`Symbol`}),` và tên thuộc tính đa ngôn ngữ Unicode.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Rào chắn kiểu trong TypeScript`}),` — Hoạt động như một type guard `,l.jsx(n.code,{children:`object is T & Record<K, unknown>`}),`, cho phép truy cập thuộc tính an toàn mà không cần ép kiểu.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hàm và cấu trúc phức tạp`}),` — Xác định chính xác các thuộc tính riêng trên hàm, thể hiện của lớp, đối tượng đóng băng (`,l.jsx(n.code,{children:`Object.freeze`}),`) và thuộc tính không thể liệt kê (non-enumerable).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, hoàn toàn an toàn cho server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`object: unknown`}),` — Đối tượng, hàm hoặc giá trị bất kỳ cần kiểm tra.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`key: K`}),` (`,l.jsx(n.code,{children:`K extends PropertyKey = PropertyKey`}),`) — Khóa thuộc tính cần xác minh (`,l.jsx(n.code,{children:`string | number | symbol`}),`).`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`boolean`}),` (`,l.jsx(n.code,{children:`object is T & Record<K, unknown>`}),`) — Trả về `,l.jsx(n.code,{children:`true`}),` nếu thuộc tính tồn tại và thuộc trực tiếp về đối tượng; ngược lại trả về `,l.jsx(n.code,{children:`false`}),`.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};