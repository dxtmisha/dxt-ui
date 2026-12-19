import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isObjectNotArray - Phân định đối tượng loại trừ mảng`}),`
`,l.jsx(n.h1,{id:`isobjectnotarray`,children:l.jsx(n.code,{children:`isObjectNotArray`})}),`
`,l.jsx(n.p,{children:`Tiện ích bảo vệ kiểu (type guard) hiệu năng cao, xác định xem một giá trị được cung cấp có phải là một đối tượng hay không, đồng thời loại trừ nghiêm ngặt các mảng JavaScript.`}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Loại trừ mảng nghiêm ngặt`}),` — Kết hợp `,l.jsx(n.code,{children:`isObject(value)`}),` với `,l.jsx(n.code,{children:`!isArray(value)`}),` để loại trừ mảng, giải quyết hạn chế của JavaScript khi `,l.jsx(n.code,{children:`typeof [] === 'object'`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ đa dạng đối tượng`}),` — Nhận diện chính xác đối tượng thông thường (`,l.jsx(n.code,{children:`{}`}),`), từ điển không có prototype (`,l.jsx(n.code,{children:`Object.create(null)`}),`), thể hiện của lớp và đối tượng tích hợp (`,l.jsx(n.code,{children:`Date`}),`, `,l.jsx(n.code,{children:`RegExp`}),`, `,l.jsx(n.code,{children:`Map`}),`, `,l.jsx(n.code,{children:`Set`}),`, `,l.jsx(n.code,{children:`Error`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Xử lý đối tượng dạng mảng & TypedArray`}),` — Phân loại các đối tượng dạng mảng (như `,l.jsx(n.code,{children:`arguments`}),` hoặc `,l.jsx(n.code,{children:`{ length: 2 }`}),`) và `,l.jsx(n.code,{children:`TypedArray`}),` (`,l.jsx(n.code,{children:`Uint8Array`}),`) là đối tượng, vì chúng không phải là thể hiện của mảng JavaScript chuẩn.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Tương thích với Proxy`}),` — Trả về `,l.jsx(n.code,{children:`true`}),` cho `,l.jsx(n.code,{children:`Proxy`}),` bọc đối tượng và `,l.jsx(n.code,{children:`false`}),` cho `,l.jsx(n.code,{children:`Proxy`}),` bọc mảng theo đúng đặc tả ECMAScript Proxy.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Thu hẹp kiểu trong TypeScript`}),` — Thu hẹp `,l.jsx(n.code,{children:`unknown`}),` thành `,l.jsx(n.code,{children:`Record<string, unknown>`}),` và loại bỏ cả mảng có thể sửa và mảng `,l.jsx(n.code,{children:`readonly`}),` khỏi các kiểu hợp đã biết.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn trước giá trị falsy & nguyên thủy`}),` — Trả về `,l.jsx(n.code,{children:`false`}),` an toàn cho `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, `,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`NaN`}),`, chuỗi rỗng, số, boolean, symbol và hàm.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, hoàn toàn an toàn cho server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`boolean`}),` — Trả về `,l.jsx(n.code,{children:`true`}),` cho đối tượng, trừ mảng và `,l.jsx(n.code,{children:`null`}),`. Hàm bảo vệ kiểu giữ nguyên các kiểu đối tượng đã biết.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { isObjectNotArray } from '@dxtmisha/functional-basic'

// 1. Đối tượng thông thường và từ điển không có prototype
isObjectNotArray({ id: 1, name: 'Alice' })  // true
isObjectNotArray(Object.create(null))       // true

// 2. Thể hiện của lớp và đối tượng tích hợp
class User {}
isObjectNotArray(new User())                // true
isObjectNotArray(new Date())                // true
isObjectNotArray(new Map())                 // true
isObjectNotArray(/regex/)                   // true

// 3. Loại trừ mảng nghiêm ngặt (mảng trả về false)
isObjectNotArray([])                        // false
isObjectNotArray([1, 2, 3])                 // false
isObjectNotArray(new Array(5))              // false

// 4. Giá trị nguyên thủy, nullish và falsy
isObjectNotArray(null)                      // false
isObjectNotArray(undefined)                 // false
isObjectNotArray(0)                         // false
isObjectNotArray(false)                     // false
isObjectNotArray('')                        // false
isObjectNotArray('chuỗi')                   // false
isObjectNotArray(123)                       // false

// 5. Hàm bị loại trừ
isObjectNotArray(() => {})                  // false
isObjectNotArray(function named() {})       // false
isObjectNotArray(User)                      // false

// 6. Thu hẹp kiểu trong TypeScript (Type Guard)
function processItem(item: string | number[] | { title: string }) {
if (isObjectNotArray(item)) {
  // TypeScript thu hẹp item thành { title: string } an toàn
  console.log(item.title)
}
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};