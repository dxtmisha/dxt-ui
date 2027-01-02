import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isObjectNotArray - Phân định đối tượng loại trừ mảng`}),`
`,l.jsx(t.h1,{id:`isobjectnotarray`,children:l.jsx(t.code,{children:`isObjectNotArray`})}),`
`,l.jsx(t.p,{children:`Tiện ích bảo vệ kiểu (type guard) hiệu năng cao, xác định xem một giá trị được cung cấp có phải là một đối tượng hay không, đồng thời loại trừ nghiêm ngặt các mảng JavaScript.`}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Loại trừ mảng nghiêm ngặt`}),` — Kết hợp `,l.jsx(t.code,{children:`isObject(value)`}),` với `,l.jsx(t.code,{children:`!isArray(value)`}),` để loại trừ mảng, giải quyết hạn chế của JavaScript khi `,l.jsx(t.code,{children:`typeof [] === 'object'`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ đa dạng đối tượng`}),` — Nhận diện chính xác đối tượng thông thường (`,l.jsx(t.code,{children:`{}`}),`), từ điển không có prototype (`,l.jsx(t.code,{children:`Object.create(null)`}),`), thể hiện của lớp và đối tượng tích hợp (`,l.jsx(t.code,{children:`Date`}),`, `,l.jsx(t.code,{children:`RegExp`}),`, `,l.jsx(t.code,{children:`Map`}),`, `,l.jsx(t.code,{children:`Set`}),`, `,l.jsx(t.code,{children:`Error`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Xử lý đối tượng dạng mảng & TypedArray`}),` — Phân loại các đối tượng dạng mảng (như `,l.jsx(t.code,{children:`arguments`}),` hoặc `,l.jsx(t.code,{children:`{ length: 2 }`}),`) và `,l.jsx(t.code,{children:`TypedArray`}),` (`,l.jsx(t.code,{children:`Uint8Array`}),`) là đối tượng, vì chúng không phải là thể hiện của mảng JavaScript chuẩn.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tương thích với Proxy`}),` — Trả về `,l.jsx(t.code,{children:`true`}),` cho `,l.jsx(t.code,{children:`Proxy`}),` bọc đối tượng và `,l.jsx(t.code,{children:`false`}),` cho `,l.jsx(t.code,{children:`Proxy`}),` bọc mảng theo đúng đặc tả ECMAScript Proxy.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Thu hẹp kiểu trong TypeScript`}),` — Thu hẹp `,l.jsx(t.code,{children:`unknown`}),` thành `,l.jsx(t.code,{children:`Record<string, unknown>`}),` và loại bỏ cả mảng có thể sửa và mảng `,l.jsx(t.code,{children:`readonly`}),` khỏi các kiểu hợp đã biết.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn trước giá trị falsy & nguyên thủy`}),` — Trả về `,l.jsx(t.code,{children:`false`}),` an toàn cho `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`NaN`}),`, chuỗi rỗng, số, boolean, symbol và hàm.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, hoàn toàn an toàn cho server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`boolean`}),` — Trả về `,l.jsx(t.code,{children:`true`}),` cho đối tượng, trừ mảng và `,l.jsx(t.code,{children:`null`}),`. Hàm bảo vệ kiểu giữ nguyên các kiểu đối tượng đã biết.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};