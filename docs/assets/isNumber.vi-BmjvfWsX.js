import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isNumber - Kiểm tra tính chất con số`}),`
`,c.jsx(n.h1,{id:`isnumber`,children:c.jsx(n.code,{children:`isNumber`})}),`
`,c.jsx(n.p,{children:`Tiện ích chuyên biệt có khả năng nhìn thấu vấn đề liệu một yếu tố đưa qua phân tích trần định có hoàn toàn được cấu trúc dưới tư cách một bảng mạch thể loại con số chuẩn xác hay không.`}),`
`,c.jsxs(n.p,{children:[`Tính năng hoạt động tương thích hoàn hảo kiểu loại cấu thành `,c.jsx(n.code,{children:`typeof value === 'number'`}),` (loại trừ `,c.jsx(n.code,{children:`NaN`}),` và `,c.jsx(n.code,{children:`Infinity`}),`), hỗ trợ kiểu `,c.jsx(n.code,{children:`bigint`}),`, và xử lý tốt ngay cả những xâu chuỗi văn bản thông qua thuật toán RegEx để kiểm tra phần tử chuỗi có mang cấu trúc định dạng chuẩn số hay không (ủng hộ cả dấu `,c.jsx(n.code,{children:`+`}),`, `,c.jsx(n.code,{children:`-`}),` và số có phần thập phân).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Mức giá trị bất kỳ để khảo sát.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is number | string | bigint`}),`) — Giải phóng biến kiểm tra `,c.jsx(n.code,{children:`true`}),` nếu nguồn căn thuộc thể trạng chữ số lý thuyết, kiểu `,c.jsx(n.code,{children:`bigint`}),` hay hệ thống dải văn bản cấu tạo chỉ bởi số liệu đơn thuần. Sẽ cho ra `,c.jsx(n.code,{children:`false`}),` khi có bất trắc nào dính lẫn kí tự ngoại vi ngoài chữ số. Đóng vai trò là type guard trong TypeScript giúp thu hẹp kiểu về `,c.jsx(n.code,{children:`number | string | bigint`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isNumber } from '@dxtmisha/functional-basic'

console.log(isNumber(150)) // true
console.log(isNumber(3.14)) // true
console.log(isNumber('720')) // true (Chấp thuận dòng chuỗi số liệu)

console.log(isNumber('-50')) // true (Hỗ trợ chuỗi chứa số âm)
console.log(isNumber('3.14')) // true (Hỗ trợ cấu trúc số thập phân)
console.log(isNumber('15a')) // false (Vì pha trộn lẫn với kí tự chữ a)
console.log(isNumber(null)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};