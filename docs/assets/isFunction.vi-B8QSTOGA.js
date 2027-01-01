import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isFunction - Kiểm tra kiểu hàm`}),`
`,l.jsx(t.h1,{id:`isfunction`,children:l.jsx(t.code,{children:`isFunction`})}),`
`,l.jsx(t.p,{children:`Hàm bảo vệ kiểu nhận diện các đối tượng hàm, gồm hàm thông thường, hàm tạo của lớp và hàm từ ngữ cảnh JavaScript khác.`}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Kiểm tra giá trị`}),` — Dùng `,l.jsx(t.code,{children:`typeof callback === 'function'`}),` mà không cần duyệt chuỗi prototype.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ Cross-Realm & Iframe`}),` — Xác định chính xác các hàm đến từ các cửa sổ riêng biệt, iframe hoặc ngữ cảnh Node.js VM, nơi `,l.jsx(t.code,{children:`instanceof Function`}),` thường thất bại do cây prototype không đồng nhất.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ toàn diện các cấu trúc thực thi`}),` — Nhận diện tất cả các loại hàm: khai báo thông thường, hàm mũi tên, hàm `,l.jsx(t.code,{children:`async`}),`, hàm generator (`,l.jsx(t.code,{children:`function*`}),`), lớp ES6, hàm tạo tích hợp (`,l.jsx(t.code,{children:`Date`}),`, `,l.jsx(t.code,{children:`Array`}),`, `,l.jsx(t.code,{children:`Function`}),`), hàm đã liên kết (`,l.jsx(t.code,{children:`bind`}),`) và hàm được bọc bằng `,l.jsx(t.code,{children:`Proxy`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Thu hẹp kiểu trong TypeScript`}),` — Giữ nguyên chữ ký gọi hàm hoặc chữ ký hàm tạo đã biết khi thu hẹp kiểu hợp, và thu hẹp giá trị `,l.jsx(t.code,{children:`unknown`}),` hoặc `,l.jsx(t.code,{children:`any`}),` thành `,l.jsx(t.code,{children:`FunctionAnyType`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn trước các giá trị falsy và không thể gọi`}),` — Trả về `,l.jsx(t.code,{children:`false`}),` một cách an toàn cho `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`NaN`}),`, chuỗi rỗng, mảng, regex và các đối tượng giả lập phương thức `,l.jsx(t.code,{children:`call`}),`/`,l.jsx(t.code,{children:`apply`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, không phụ thuộc vào DOM hoặc môi trường trình duyệt.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: T`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`boolean`}),` — Trả về `,l.jsx(t.code,{children:`true`}),` cho đối tượng hàm (thu hẹp `,l.jsx(t.code,{children:`callback`}),` thành kiểu hàm/hàm tạo tương ứng hoặc `,l.jsx(t.code,{children:`FunctionAnyType`}),`) và `,l.jsx(t.code,{children:`false`}),` cho các giá trị khác.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};