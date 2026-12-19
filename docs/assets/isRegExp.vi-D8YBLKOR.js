import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isRegExp - Kiểm tra dữ liệu biểu thức chính quy`}),`
`,c.jsx(n.h1,{id:`isregexp`,children:c.jsx(n.code,{children:`isRegExp`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem giá trị được cung cấp có phải là đối tượng biểu thức chính quy (`,c.jsx(n.code,{children:`RegExp`}),`) hay không, bao gồm cả các thể hiện đa ngữ cảnh (cross-realm từ `,c.jsx(n.code,{children:`iframe`}),`, Web Workers hoặc ngữ cảnh `,c.jsx(n.code,{children:`node:vm`}),` riêng biệt).`]}),`
`,c.jsxs(n.p,{children:[`Hàm kết hợp phép kiểm tra `,c.jsx(n.code,{children:`value instanceof RegExp`}),` cùng với thẻ nguyên mẫu `,c.jsx(n.code,{children:`Object.prototype.toString.call(value) === '[object RegExp]'`}),`. Điều này đảm bảo nhận diện chính xác trong các môi trường biệt lập (chẳng hạn như giao diện plugin Figma hoặc micro-frontends), nơi toán tử `,c.jsx(n.code,{children:`instanceof`}),` trả về `,c.jsx(n.code,{children:`false`}),` do nguyên mẫu toàn cục khác nhau.`]}),`
`,c.jsxs(n.p,{children:[`Đối tượng có `,c.jsx(n.code,{children:`Symbol.toStringTag: "RegExp"`}),` được gán rõ ràng cũng vượt qua phép kiểm tra thẻ chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Giá trị đầu vào thuộc bất kỳ kiểu dữ liệu nào cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`value is RegExp`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Trả về `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`value`}),` là một biểu thức chính quy, ngược lại là `,c.jsx(n.code,{children:`false`}),`. Đóng vai trò là bộ bảo vệ kiểu (type guard) trong TypeScript, thu hẹp kiểu biến thành `,c.jsx(n.code,{children:`RegExp`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isRegExp } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};