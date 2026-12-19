import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectNull - Tạo đối tượng không có prototype`}),`
`,c.jsx(n.h1,{id:`getobjectnull`,children:c.jsx(n.code,{children:`getObjectNull`})}),`
`,c.jsxs(n.p,{children:[`Tạo một từ điển không có prototype bằng `,c.jsx(n.code,{children:`Object.create(null)`}),`. Các khóa như `,c.jsx(n.code,{children:`toString`}),`, `,c.jsx(n.code,{children:`valueOf`}),` và `,c.jsx(n.code,{children:`constructor`}),` được lưu dưới dạng mục thông thường. Nếu có dữ liệu ban đầu, hàm sao chép các thuộc tính riêng có thể liệt kê của dữ liệu đó.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Record<string, T> | null`}),` — Dữ liệu đối tượng ban đầu tùy chọn để sao chép thuộc tính.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, T>`}),` — Đối tượng sạch không có prototype.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectNull } from '@dxtmisha/functional-basic'

// 1. Tạo đối tượng rỗng không có prototype
const registry = getObjectNull<number>()

// Các thuộc tính như toString, valueOf, constructor không tồn tại trên prototype
console.log('toString' in registry) // false
console.log('valueOf' in registry)  // false

// Thiết lập khóa tùy ý một cách an toàn
registry.toString = 42
console.log(registry.toString)      // 42

// 2. Tạo đối tượng không có prototype với dữ liệu ban đầu
const config = getObjectNull({ port: 3000, host: 'localhost' })
console.log(config.port) // 3000
console.log(Object.getPrototypeOf(config)) // null
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};