import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectNull - Tạo đối tượng không có prototype`}),`
`,c.jsx(t.h1,{id:`getobjectnull`,children:c.jsx(t.code,{children:`getObjectNull`})}),`
`,c.jsxs(t.p,{children:[`Tạo một từ điển không có prototype bằng `,c.jsx(t.code,{children:`Object.create(null)`}),`. Các khóa như `,c.jsx(t.code,{children:`toString`}),`, `,c.jsx(t.code,{children:`valueOf`}),` và `,c.jsx(t.code,{children:`constructor`}),` được lưu dưới dạng mục thông thường. Nếu có dữ liệu ban đầu, hàm sao chép các thuộc tính riêng có thể liệt kê của dữ liệu đó.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Record<string, T> | null`}),` — Dữ liệu đối tượng ban đầu tùy chọn để sao chép thuộc tính.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, T>`}),` — Đối tượng sạch không có prototype.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectNull } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};