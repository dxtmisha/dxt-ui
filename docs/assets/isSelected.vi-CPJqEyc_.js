import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isSelected - Kiểm tra dữ liệu được lựa chọn`}),`
`,c.jsx(t.h1,{id:`isselected`,children:c.jsx(t.code,{children:`isSelected`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem một giá trị có được chọn hay không bằng cách so sánh nó với một giá trị đích đơn lẻ hoặc một mảng các phần tử đã chọn. Hỗ trợ so sánh số thông minh cho cả số và chuỗi số:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ Null / Undefined:`}),` Nếu `,c.jsx(t.code,{children:`value`}),` là `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),` (kiểm tra qua `,c.jsx(t.code,{children:`isNull(value)`}),`), hàm trả về `,c.jsx(t.code,{children:`false`}),` ngay lập tức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`So sánh với mảng:`}),` Nếu `,c.jsx(t.code,{children:`selected`}),` là một mảng `,c.jsx(t.code,{children:`[]`}),`, hàm kiểm tra sự tồn tại trực tiếp qua `,c.jsx(t.code,{children:`.includes(value)`}),` và đối với giá trị số (`,c.jsx(t.code,{children:`isNumber(value)`}),`), thực hiện đối chiếu tương đương số học với các phần tử số trong mảng qua `,c.jsx(t.code,{children:`toNumber()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`So sánh số học:`}),` Nếu cả `,c.jsx(t.code,{children:`value`}),` và `,c.jsx(t.code,{children:`selected`}),` đều là dạng số (`,c.jsx(t.code,{children:`isNumber(value) && isNumber(selected)`}),`), chúng được chuyển đổi qua `,c.jsx(t.code,{children:`toNumber()`}),` và so sánh theo giá trị số (ví dụ: `,c.jsx(t.code,{children:`'5'`}),` khớp với `,c.jsx(t.code,{children:`5`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`So sánh bằng nghiêm ngặt:`}),` Trong các trường hợp còn lại, hàm sử dụng phép so sánh `,c.jsx(t.code,{children:`value === selected`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Giá trị đầu vào cần kiểm tra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: unknown`}),` — Giá trị đích hoặc mảng các giá trị đã chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu `,c.jsx(t.code,{children:`value`}),` khớp với `,c.jsx(t.code,{children:`selected`}),`, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isSelected } from '@dxtmisha/functional-basic'

// So sánh giá trị đơn
console.log(isSelected('apple', 'apple')) // true
console.log(isSelected('apple', 'banana')) // false

// So sánh với mảng
console.log(isSelected(2, [1, 2, 3])) // true
console.log(isSelected('5', [1, 2, 5])) // true
console.log(isSelected('dog', ['cat', 'mouse'])) // false

// So sánh số thông minh (chuỗi và số)
console.log(isSelected('5', 5)) // true

// Kiểm tra null / undefined
console.log(isSelected(null, 1)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};