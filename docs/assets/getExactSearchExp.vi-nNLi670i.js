import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/getExactSearchExp - Tạo RegExp để khớp chính xác`}),`
`,c.jsx(t.h1,{id:`getexactsearchexp`,children:c.jsx(t.code,{children:`getExactSearchExp`})}),`
`,c.jsxs(t.p,{children:[`Tiện ích tạo một `,c.jsx(t.code,{children:`RegExp`}),` không phân biệt chữ hoa/thường để khớp chính xác cụm từ đã cho (không có ký tự neo `,c.jsx(t.code,{children:`^`}),` và `,c.jsx(t.code,{children:`$`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Khác với `,c.jsx(t.code,{children:`getSearchExp`}),`, hàm này khớp với toàn bộ cụm từ dưới dạng một chuỗi con liền mạch (với các ký tự đặc biệt được escape) mà không tách nó thành các từ riêng biệt.`]}),`
`,c.jsxs(t.p,{children:[`Giá trị rỗng, null hoặc undefined tạo mẫu `,c.jsx(t.code,{children:`()`}),`, khớp chuỗi con rỗng trong mọi văn bản. Cụm từ giữ nguyên khoảng trắng và không bị tách thành các từ. Không có cờ `,c.jsx(t.code,{children:`g`}),`, nên các lần gọi `,c.jsx(t.code,{children:`test()`}),` liên tiếp không bị ảnh hưởng bởi lastIndex.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: unknown`}),` — (tùy chọn) Chuỗi tìm kiếm hoặc giá trị để khớp chính xác cụm từ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — Biểu thức chính quy với cờ `,c.jsx(t.code,{children:`i`}),` (không phân biệt chữ hoa/thường) và mẫu `,c.jsx(t.code,{children:`(:value)`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getExactSearchExp } from '@dxtmisha/functional-basic'

const regex = getExactSearchExp('hello world')

regex.test('say hello world!')      // true — chứa chính xác cụm từ
regex.test('HELLO WORLD')           // true — không phân biệt chữ hoa/thường
regex.test('hello beautiful world') // false — các từ bị tách rời
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};