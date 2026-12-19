import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isSelected - Kiểm tra dữ liệu được lựa chọn`}),`
`,c.jsx(n.h1,{id:`isselected`,children:c.jsx(n.code,{children:`isSelected`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem một giá trị có được chọn hay không bằng cách so sánh nó với một giá trị đích đơn lẻ hoặc một mảng các phần tử đã chọn. Hỗ trợ so sánh số thông minh cho cả số và chuỗi số:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ Null / Undefined:`}),` Nếu `,c.jsx(n.code,{children:`value`}),` là `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` (kiểm tra qua `,c.jsx(n.code,{children:`isNull(value)`}),`), hàm trả về `,c.jsx(n.code,{children:`false`}),` ngay lập tức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`So sánh với mảng:`}),` Nếu `,c.jsx(n.code,{children:`selected`}),` là một mảng `,c.jsx(n.code,{children:`[]`}),`, hàm kiểm tra sự tồn tại trực tiếp qua `,c.jsx(n.code,{children:`.includes(value)`}),` và đối với giá trị số (`,c.jsx(n.code,{children:`isNumber(value)`}),`), thực hiện đối chiếu tương đương số học với các phần tử số trong mảng qua `,c.jsx(n.code,{children:`toNumber()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`So sánh số học:`}),` Nếu cả `,c.jsx(n.code,{children:`value`}),` và `,c.jsx(n.code,{children:`selected`}),` đều là dạng số (`,c.jsx(n.code,{children:`isNumber(value) && isNumber(selected)`}),`), chúng được chuyển đổi qua `,c.jsx(n.code,{children:`toNumber()`}),` và so sánh theo giá trị số (ví dụ: `,c.jsx(n.code,{children:`'5'`}),` khớp với `,c.jsx(n.code,{children:`5`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`So sánh bằng nghiêm ngặt:`}),` Trong các trường hợp còn lại, hàm sử dụng phép so sánh `,c.jsx(n.code,{children:`value === selected`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — Giá trị đầu vào cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: unknown`}),` — Giá trị đích hoặc mảng các giá trị đã chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`value`}),` khớp với `,c.jsx(n.code,{children:`selected`}),`, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isSelected } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};