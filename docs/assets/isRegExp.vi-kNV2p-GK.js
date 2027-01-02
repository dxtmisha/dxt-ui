import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isRegExp - Kiểm tra dữ liệu biểu thức chính quy`}),`
`,c.jsx(t.h1,{id:`isregexp`,children:c.jsx(t.code,{children:`isRegExp`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem giá trị được cung cấp có phải là đối tượng biểu thức chính quy (`,c.jsx(t.code,{children:`RegExp`}),`) hay không, bao gồm cả các thể hiện đa ngữ cảnh (cross-realm từ `,c.jsx(t.code,{children:`iframe`}),`, Web Workers hoặc ngữ cảnh `,c.jsx(t.code,{children:`node:vm`}),` riêng biệt).`]}),`
`,c.jsxs(t.p,{children:[`Hàm kết hợp phép kiểm tra `,c.jsx(t.code,{children:`value instanceof RegExp`}),` cùng với thẻ nguyên mẫu `,c.jsx(t.code,{children:`Object.prototype.toString.call(value) === '[object RegExp]'`}),`. Điều này đảm bảo nhận diện chính xác trong các môi trường biệt lập (chẳng hạn như giao diện plugin Figma hoặc micro-frontends), nơi toán tử `,c.jsx(t.code,{children:`instanceof`}),` trả về `,c.jsx(t.code,{children:`false`}),` do nguyên mẫu toàn cục khác nhau.`]}),`
`,c.jsxs(t.p,{children:[`Đối tượng có `,c.jsx(t.code,{children:`Symbol.toStringTag: "RegExp"`}),` được gán rõ ràng cũng vượt qua phép kiểm tra thẻ chuỗi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Giá trị đầu vào thuộc bất kỳ kiểu dữ liệu nào cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`value is RegExp`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Trả về `,c.jsx(t.code,{children:`true`}),` nếu `,c.jsx(t.code,{children:`value`}),` là một biểu thức chính quy, ngược lại là `,c.jsx(t.code,{children:`false`}),`. Đóng vai trò là bộ bảo vệ kiểu (type guard) trong TypeScript, thu hẹp kiểu biến thành `,c.jsx(t.code,{children:`RegExp`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isRegExp } from '@dxtmisha/functional-basic'

// Các thể hiện biểu thức chính quy
console.log(isRegExp(/^[a-z]+$/i)) // true
console.log(isRegExp(new RegExp('test'))) // true

// Các thể hiện từ ngữ cảnh khác (ví dụ từ iframe)
const frame = document.createElement('iframe')
document.body.append(frame)
const iframeWindow = frame.contentWindow as Window & typeof globalThis
console.log(isRegExp(new iframeWindow.RegExp('foo'))) // true
frame.remove()

// Các kiểu không phải RegExp
console.log(isRegExp('/^[a-z]+$/')) // false (chuỗi ký tự, không phải RegExp)
console.log(isRegExp({ source: 'test', flags: 'i' })) // false
console.log(isRegExp(null)) // false
console.log(isRegExp(undefined)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};