import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/getOnlyText - Trích xuất các chữ cái, số và dấu cách từ một chuỗi`}),`
`,c.jsx(n.h1,{id:`getonlytext`,children:c.jsx(n.code,{children:`getOnlyText`})}),`
`,c.jsx(n.p,{children:`Một tiện ích giúp trích xuất chỉ các chữ cái (Unicode), dấu phụ, con số và dấu cách từ bất kỳ dữ liệu đầu vào nào, loại bỏ các dấu câu, ký tự đặc biệt cùng khoảng trắng ở hai đầu chuỗi.`}),`
`,c.jsx(n.p,{children:`Điều này rất hữu ích để làm sạch dữ liệu nhập từ người dùng hoặc chuẩn bị văn bản để xử lý đơn giản hơn khi chỉ cần nội dung chữ và số.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: unknown`}),` — Giá trị cần xử lý.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Một chuỗi đã cắt khoảng trắng hai đầu và chỉ chứa các ký tự là chữ cái, dấu phụ, số hoặc dấu cách.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getOnlyText } from '@dxtmisha/functional-basic'

console.log(getOnlyText('Hello, World!')) // 'Hello World'
console.log(getOnlyText('Giá: 100.000đ')) // 'Giá 100000đ'
console.log(getOnlyText('Văn bản với ký tự: #@!%')) // 'Văn bản với ký tự'
console.log(getOnlyText(12345)) // '12345'
console.log(getOnlyText(null)) // ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};