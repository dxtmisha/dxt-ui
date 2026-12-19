import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/getExactSearchExp - Tạo RegExp để khớp chính xác`}),`
`,c.jsx(n.h1,{id:`getexactsearchexp`,children:c.jsx(n.code,{children:`getExactSearchExp`})}),`
`,c.jsxs(n.p,{children:[`Tiện ích tạo một `,c.jsx(n.code,{children:`RegExp`}),` không phân biệt chữ hoa/thường để khớp chính xác cụm từ đã cho (không có ký tự neo `,c.jsx(n.code,{children:`^`}),` và `,c.jsx(n.code,{children:`$`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Khác với `,c.jsx(n.code,{children:`getSearchExp`}),`, hàm này khớp với toàn bộ cụm từ dưới dạng một chuỗi con liền mạch (với các ký tự đặc biệt được escape) mà không tách nó thành các từ riêng biệt.`]}),`
`,c.jsxs(n.p,{children:[`Giá trị rỗng, null hoặc undefined tạo mẫu `,c.jsx(n.code,{children:`()`}),`, khớp chuỗi con rỗng trong mọi văn bản. Cụm từ giữ nguyên khoảng trắng và không bị tách thành các từ. Không có cờ `,c.jsx(n.code,{children:`g`}),`, nên các lần gọi `,c.jsx(n.code,{children:`test()`}),` liên tiếp không bị ảnh hưởng bởi lastIndex.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: unknown`}),` — (tùy chọn) Chuỗi tìm kiếm hoặc giá trị để khớp chính xác cụm từ.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — Biểu thức chính quy với cờ `,c.jsx(n.code,{children:`i`}),` (không phân biệt chữ hoa/thường) và mẫu `,c.jsx(n.code,{children:`(:value)`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getExactSearchExp } from '@dxtmisha/functional-basic'

const regex = getExactSearchExp('hello world')

regex.test('say hello world!')      // true — chứa chính xác cụm từ
regex.test('HELLO WORLD')           // true — không phân biệt chữ hoa/thường
regex.test('hello beautiful world') // false — các từ bị tách rời
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};