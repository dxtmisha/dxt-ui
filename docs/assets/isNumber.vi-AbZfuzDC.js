import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isNumber - Kiểm tra tính chất con số`}),`
`,c.jsx(t.h1,{id:`isnumber`,children:c.jsx(t.code,{children:`isNumber`})}),`
`,c.jsx(t.p,{children:`Tiện ích chuyên biệt có khả năng nhìn thấu vấn đề liệu một yếu tố đưa qua phân tích trần định có hoàn toàn được cấu trúc dưới tư cách một bảng mạch thể loại con số chuẩn xác hay không.`}),`
`,c.jsxs(t.p,{children:[`Tính năng hoạt động tương thích hoàn hảo kiểu loại cấu thành `,c.jsx(t.code,{children:`typeof value === 'number'`}),` (loại trừ `,c.jsx(t.code,{children:`NaN`}),` và `,c.jsx(t.code,{children:`Infinity`}),`), hỗ trợ kiểu `,c.jsx(t.code,{children:`bigint`}),`, và xử lý tốt ngay cả những xâu chuỗi văn bản thông qua thuật toán RegEx để kiểm tra phần tử chuỗi có mang cấu trúc định dạng chuẩn số hay không (ủng hộ cả dấu `,c.jsx(t.code,{children:`+`}),`, `,c.jsx(t.code,{children:`-`}),` và số có phần thập phân).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Mức giá trị bất kỳ để khảo sát.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is number | string | bigint`}),`) — Giải phóng biến kiểm tra `,c.jsx(t.code,{children:`true`}),` nếu nguồn căn thuộc thể trạng chữ số lý thuyết, kiểu `,c.jsx(t.code,{children:`bigint`}),` hay hệ thống dải văn bản cấu tạo chỉ bởi số liệu đơn thuần. Sẽ cho ra `,c.jsx(t.code,{children:`false`}),` khi có bất trắc nào dính lẫn kí tự ngoại vi ngoài chữ số. Đóng vai trò là type guard trong TypeScript giúp thu hẹp kiểu về `,c.jsx(t.code,{children:`number | string | bigint`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isNumber } from '@dxtmisha/functional-basic'

console.log(isNumber(150)) // true
console.log(isNumber(3.14)) // true
console.log(isNumber('720')) // true (Chấp thuận dòng chuỗi số liệu)

console.log(isNumber('-50')) // true (Hỗ trợ chuỗi chứa số âm)
console.log(isNumber('3.14')) // true (Hỗ trợ cấu trúc số thập phân)
console.log(isNumber('15a')) // false (Vì pha trộn lẫn với kí tự chữ a)
console.log(isNumber(null)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};