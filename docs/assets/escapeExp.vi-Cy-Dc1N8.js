import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/escapeExp - Thoát các ký tự đặc biệt trong RegExp`}),`
`,c.jsx(n.h1,{id:`escapeexp`,children:c.jsx(n.code,{children:`escapeExp`})}),`
`,c.jsxs(n.p,{children:[`Dấu gạch nối được mã hóa thành `,c.jsx(n.code,{children:`\\x2d`}),`: chuỗi escape này hợp lệ với cờ Unicode `,c.jsx(n.code,{children:`u`}),`, `,c.jsx(n.code,{children:`v`}),` và trong lớp ký tự. Ví dụ, `,c.jsx(n.code,{children:`new RegExp(escapeExp('Ho-Chi-Minh'), 'u')`}),` khớp chính xác văn bản gốc. Chuỗi đầu ra đã thay đổi: dấu gạch nối dùng hex thay cho dấu gạch chéo ngược đứng trước `,c.jsx(n.code,{children:`-`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Tiện ích thực hiện "thoát" (escape) tất cả các ký tự đặc biệt của biểu thức chính quy trong một chuỗi (`,c.jsx(n.code,{children:`.`}),` `,c.jsx(n.code,{children:`*`}),` `,c.jsx(n.code,{children:`+`}),` `,c.jsx(n.code,{children:`?`}),` `,c.jsx(n.code,{children:`^`}),` `,c.jsx(n.code,{children:`$`}),` `,c.jsx(n.code,{children:`{`}),` `,c.jsx(n.code,{children:`}`}),` `,c.jsx(n.code,{children:`(`}),` `,c.jsx(n.code,{children:`)`}),` `,c.jsx(n.code,{children:`|`}),` `,c.jsx(n.code,{children:`[`}),` `,c.jsx(n.code,{children:`]`}),` `,c.jsx(n.code,{children:`\\`}),` `,c.jsx(n.code,{children:`/`}),` `,c.jsx(n.code,{children:`-`}),`), để chuỗi đó có thể được sử dụng an toàn bên trong mẫu `,c.jsx(n.code,{children:`RegExp`}),` hoặc bên trong lớp ký tự (`,c.jsx(n.code,{children:`[...]`}),`).`]}),`
`,c.jsx(n.p,{children:`Rất hữu ích khi từ khóa tìm kiếm, truy vấn hoặc chuỗi đến từ người dùng hoặc nguồn bên ngoài và có thể chứa các ký tự mang ý nghĩa đặc biệt trong biểu thức chính quy.`}),`
`,c.jsx(n.h3,{id:`các-tính-năng-chính`,children:`Các tính năng chính:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thoát toàn diện 16 ký tự đặc biệt`}),`: Escape tất cả các ký tự cú pháp regex tiêu chuẩn (`,c.jsx(n.code,{children:`.`}),` `,c.jsx(n.code,{children:`*`}),` `,c.jsx(n.code,{children:`+`}),` `,c.jsx(n.code,{children:`?`}),` `,c.jsx(n.code,{children:`^`}),` `,c.jsx(n.code,{children:`$`}),` `,c.jsx(n.code,{children:`{}`}),` `,c.jsx(n.code,{children:`()`}),` `,c.jsx(n.code,{children:`|`}),` `,c.jsx(n.code,{children:`[]`}),` `,c.jsx(n.code,{children:`\\`}),`) cùng với dấu gạch chéo (`,c.jsx(n.code,{children:`/`}),`) và dấu gạch nối (`,c.jsx(n.code,{children:`-`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`An toàn trong lớp ký tự (`,c.jsx(n.code,{children:`[...]`}),`)`]}),`: Escape dấu gạch nối (`,c.jsx(n.code,{children:`-`}),`) thành `,c.jsx(n.code,{children:`\\x2d`}),`, ngăn chặn việc vô tình mở rộng phạm vi ký tự (ví dụ: `,c.jsx(n.code,{children:`[0-9]`}),`) hoặc lỗi cú pháp `,c.jsx(n.code,{children:`SyntaxError: Range out of order in character class`}),` khi nội suy các chuỗi có thứ tự ngược (ví dụ: `,c.jsx(n.code,{children:`[z-a]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ép kiểu an toàn`}),`: Chấp nhận chuỗi, số (bao gồm cả số `,c.jsx(n.code,{children:`0`}),` và số âm), `,c.jsx(n.code,{children:`null`}),`, và `,c.jsx(n.code,{children:`undefined`}),`, xử lý an toàn mà không gây ra ngoại lệ thời gian chạy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn trước ReDoS`}),`: Hoạt động với độ phức tạp tuyến tính xác định $O(N)$, không bị lỗi backtracking thảm khốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tương thích Isomorphic & SSR`}),`: Hàm thuần túy không có tác dụng phụ, không phụ thuộc vào các đối tượng toàn cục của trình duyệt (`,c.jsx(n.code,{children:`window`}),` hoặc `,c.jsx(n.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị cần escape.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Chuỗi đã được escape tất cả các ký tự đặc biệt, an toàn để dùng trong `,c.jsx(n.code,{children:`RegExp`}),`. Trả về chuỗi rỗng `,c.jsx(n.code,{children:`''`}),` nếu là `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { escapeExp } from '@dxtmisha/functional-basic'

// 1. Escape các ký tự đặc biệt của RegExp
console.log(escapeExp('user.name[0]')) // 'user\\\\.name\\\\[0\\\\]'
console.log(escapeExp('price $10.00')) // 'price \\\\$10\\\\.00'
console.log(escapeExp('C++ & C#'))     // 'C\\\\+\\\\+ & C#'
console.log(escapeExp('path/to/*.log')) // 'path\\\\/to\\\\/\\\\*\\\\.log'

// 2. Sử dụng an toàn trong hàm khởi tạo RegExp
const userInput = '[VIP] (Special) *promo*'
const regex = new RegExp(\`^\${escapeExp(userInput)}$\`, 'i')
regex.test('[VIP] (Special) *promo*') // true
regex.test('VIP Special promo')       // false

// 3. An toàn bên trong lớp ký tự ([...])
// Escape dấu gạch nối giúp tránh lỗi Range out of order
const reversedRange = 'z-a'
const safeBracketRegex = new RegExp(\`[\${escapeExp(reversedRange)}]\`)
safeBracketRegex.test('z') // true
safeBracketRegex.test('-') // true
safeBracketRegex.test('a') // true

// 4. Xử lý an toàn cho số và giá trị nullish
escapeExp(0)         // '0'
escapeExp(12345)     // '12345'
escapeExp(-42)       // '\\\\x2d42'
escapeExp(null)      // ''
escapeExp(undefined) // ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};