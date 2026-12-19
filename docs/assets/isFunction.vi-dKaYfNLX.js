import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFunction - Kiểm tra kiểu hàm`}),`
`,l.jsx(n.h1,{id:`isfunction`,children:l.jsx(n.code,{children:`isFunction`})}),`
`,l.jsx(n.p,{children:`Hàm bảo vệ kiểu nhận diện các đối tượng hàm, gồm hàm thông thường, hàm tạo của lớp và hàm từ ngữ cảnh JavaScript khác.`}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Kiểm tra giá trị`}),` — Dùng `,l.jsx(n.code,{children:`typeof callback === 'function'`}),` mà không cần duyệt chuỗi prototype.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ Cross-Realm & Iframe`}),` — Xác định chính xác các hàm đến từ các cửa sổ riêng biệt, iframe hoặc ngữ cảnh Node.js VM, nơi `,l.jsx(n.code,{children:`instanceof Function`}),` thường thất bại do cây prototype không đồng nhất.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Hỗ trợ toàn diện các cấu trúc thực thi`}),` — Nhận diện tất cả các loại hàm: khai báo thông thường, hàm mũi tên, hàm `,l.jsx(n.code,{children:`async`}),`, hàm generator (`,l.jsx(n.code,{children:`function*`}),`), lớp ES6, hàm tạo tích hợp (`,l.jsx(n.code,{children:`Date`}),`, `,l.jsx(n.code,{children:`Array`}),`, `,l.jsx(n.code,{children:`Function`}),`), hàm đã liên kết (`,l.jsx(n.code,{children:`bind`}),`) và hàm được bọc bằng `,l.jsx(n.code,{children:`Proxy`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Thu hẹp kiểu trong TypeScript`}),` — Giữ nguyên chữ ký gọi hàm hoặc chữ ký hàm tạo đã biết khi thu hẹp kiểu hợp, và thu hẹp giá trị `,l.jsx(n.code,{children:`unknown`}),` hoặc `,l.jsx(n.code,{children:`any`}),` thành `,l.jsx(n.code,{children:`FunctionAnyType`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn trước các giá trị falsy và không thể gọi`}),` — Trả về `,l.jsx(n.code,{children:`false`}),` một cách an toàn cho `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, `,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`NaN`}),`, chuỗi rỗng, mảng, regex và các đối tượng giả lập phương thức `,l.jsx(n.code,{children:`call`}),`/`,l.jsx(n.code,{children:`apply`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, không phụ thuộc vào DOM hoặc môi trường trình duyệt.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: T`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`boolean`}),` — Trả về `,l.jsx(n.code,{children:`true`}),` cho đối tượng hàm (thu hẹp `,l.jsx(n.code,{children:`callback`}),` thành kiểu hàm/hàm tạo tương ứng hoặc `,l.jsx(n.code,{children:`FunctionAnyType`}),`) và `,l.jsx(n.code,{children:`false`}),` cho các giá trị khác.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { isFunction } from '@dxtmisha/functional-basic'

// 1. Hàm thông thường, hàm mũi tên và hàm bất đồng bộ
isFunction(function regular() {})        // true
isFunction(() => 'arrow')                // true
isFunction(async () => 'async')          // true
isFunction(function* generator() {})     // true

// 2. Lớp ES6 và các hàm tạo tích hợp
class MyService {}
isFunction(MyService)                    // true
isFunction(Date)                         // true
isFunction(Array)                        // true
isFunction(Math.max)                     // true

// 3. Hàm đã liên kết và bộ bọc Proxy
const greet = (name: string) => \`Xin chào, \${name}!\`
const boundGreet = greet.bind(null, 'Alice')
const proxiedGreet = new Proxy(greet, {})

isFunction(boundGreet)                   // true
isFunction(proxiedGreet)                 // true

// 4. Đối tượng không thể gọi, mảng và thể hiện của lớp
isFunction({})                           // false
isFunction(new MyService())              // false
isFunction([() => {}])                   // false
isFunction(/regex/)                      // false
isFunction({ call: () => {} })           // false

// 5. Kiểu nguyên thủy và giá trị falsy
isFunction(null)                         // false
isFunction(undefined)                    // false
isFunction(0)                            // false
isFunction(false)                        // false
isFunction('function() {}')              // false

// 6. Thu hẹp kiểu trong TypeScript
function execute(handler: string | (() => number)): number {
if (isFunction(handler)) {
  // TypeScript thu hẹp handler thành () => number
  return handler()
}

return Number(handler)
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};