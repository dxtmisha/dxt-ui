import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getLength - Độ dài hoặc kích thước của giá trị`}),`
`,c.jsx(t.h1,{id:`getlength`,children:c.jsx(t.code,{children:`getLength`})}),`
`,c.jsxs(t.p,{children:[`Trả về độ dài hoặc kích thước của các kiểu dữ liệu khác nhau bao gồm Mảng, Đối tượng (Object), Map, Set và Chuỗi. Nếu giá trị là null, undefined hoặc kiểu không được hỗ trợ (như số hoặc boolean), hàm trả về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Chuỗi dùng độ dài JavaScript gốc theo đơn vị mã UTF-16, nên `,c.jsx(t.code,{children:`getLength('🚀')`}),` là `,c.jsx(t.code,{children:`2`}),`. Mảng dùng length, Map/Set dùng size, còn đối tượng đếm khóa chuỗi riêng có thể liệt kê bằng `,c.jsx(t.code,{children:`Object.keys`}),`; khóa kế thừa, không thể liệt kê và symbol không được tính. Gọi không có đối số trả về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần đo; giá trị bị bỏ qua hoặc nullish trả về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number`}),` — Độ dài hoặc kích thước của giá trị.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getLength } from '@dxtmisha/functional-basic'

console.log(getLength('xin chào')) // 8
console.log(getLength([1, 2, 3])) // 3
console.log(getLength({ a: 1, b: 2 })) // 2

const map = new Map([['key', 'value']])
console.log(getLength(map)) // 1

const set = new Set([1, 2, 2])
console.log(getLength(set)) // 2

console.log(getLength(null)) // 0
console.log(getLength(123)) // 0
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};