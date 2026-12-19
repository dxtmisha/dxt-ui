import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getLength - Độ dài hoặc kích thước của giá trị`}),`
`,c.jsx(n.h1,{id:`getlength`,children:c.jsx(n.code,{children:`getLength`})}),`
`,c.jsxs(n.p,{children:[`Trả về độ dài hoặc kích thước của các kiểu dữ liệu khác nhau bao gồm Mảng, Đối tượng (Object), Map, Set và Chuỗi. Nếu giá trị là null, undefined hoặc kiểu không được hỗ trợ (như số hoặc boolean), hàm trả về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Chuỗi dùng độ dài JavaScript gốc theo đơn vị mã UTF-16, nên `,c.jsx(n.code,{children:`getLength('🚀')`}),` là `,c.jsx(n.code,{children:`2`}),`. Mảng dùng length, Map/Set dùng size, còn đối tượng đếm khóa chuỗi riêng có thể liệt kê bằng `,c.jsx(n.code,{children:`Object.keys`}),`; khóa kế thừa, không thể liệt kê và symbol không được tính. Gọi không có đối số trả về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần đo; giá trị bị bỏ qua hoặc nullish trả về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Độ dài hoặc kích thước của giá trị.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getLength } from '@dxtmisha/functional-basic'

console.log(getLength('xin chào')) // 8
console.log(getLength([1, 2, 3])) // 3
console.log(getLength({ a: 1, b: 2 })) // 2

const map = new Map([['key', 'value']])
console.log(getLength(map)) // 1

const set = new Set([1, 2, 2])
console.log(getLength(set)) // 2

console.log(getLength(null)) // 0
console.log(getLength(123)) // 0
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};