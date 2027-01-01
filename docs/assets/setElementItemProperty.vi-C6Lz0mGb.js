import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItemProperty - Thiết lập thuộc tính phần tử`}),`
`,c.jsx(t.h1,{id:`setelementitemproperty`,children:c.jsx(t.code,{children:`setElementItemProperty`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập thuộc tính hoặc gộp các thuộc tính đối tượng lồng nhau trên một phần tử DOM (hoặc đối tượng) một cách an toàn với cơ chế bảo vệ chống `,c.jsx(t.strong,{children:`Prototype Pollution`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử DOM đích, đối tượng `,c.jsx(t.code,{children:`window`}),`, hoặc bộ chọn CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: PropertyKey | null`}),` — Tên thuộc tính, chỉ số hoặc biểu tượng (`,c.jsx(t.code,{children:`string | number | symbol`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị thuộc tính hoặc hàm factory trả về giá trị.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu thuộc tính được thiết lập hoặc gộp thành công, ngược lại `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ chống Prototype Pollution`}),`: Tự động từ chối các khóa `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, và `,c.jsx(t.code,{children:`prototype`}),` ở cấp cao nhất và bỏ qua chúng khi gộp đối tượng lồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gộp đối tượng lồng nhau`}),`: Nếu cả thuộc tính hiện tại và giá trị truyền vào đều là đối tượng (không phải mảng), hàm sẽ gộp các khóa mà không thay thế toàn bộ tham chiếu đối tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hàm Factory`}),`: Tự động giải quyết giá trị hàm thông qua `,c.jsx(t.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Sử dụng `,c.jsx(t.code,{children:`Reflect.set`})]}),`: Ủy quyền thiết lập thuộc tính cho `,c.jsx(t.code,{children:`Reflect.set`}),`, trả về `,c.jsx(t.code,{children:`false`}),` nếu việc gán thất bại.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemProperty } from '@dxtmisha/functional-basic'

// 1. Thiết lập thuộc tính nguyên thủy
setElementItemProperty('#app', 'title', 'Bảng điều khiển')

// 2. Gộp các thuộc tính đối tượng lồng nhau
const element = document.createElement('div')
setElementItemProperty(element, 'customData', { a: 1 })
setElementItemProperty(element, 'customData', { b: 2 }) // customData hiện là { a: 1, b: 2 }

// 3. Getter động / hàm factory
setElementItemProperty(element, 'onclick', () => () => console.log('đã nhấp'))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};