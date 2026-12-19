import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItemProperty - Thiết lập thuộc tính phần tử`}),`
`,c.jsx(n.h1,{id:`setelementitemproperty`,children:c.jsx(n.code,{children:`setElementItemProperty`})}),`
`,c.jsxs(n.p,{children:[`Thiết lập thuộc tính hoặc gộp các thuộc tính đối tượng lồng nhau trên một phần tử DOM (hoặc đối tượng) một cách an toàn với cơ chế bảo vệ chống `,c.jsx(n.strong,{children:`Prototype Pollution`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử DOM đích, đối tượng `,c.jsx(n.code,{children:`window`}),`, hoặc bộ chọn CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PropertyKey | null`}),` — Tên thuộc tính, chỉ số hoặc biểu tượng (`,c.jsx(n.code,{children:`string | number | symbol`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị thuộc tính hoặc hàm factory trả về giá trị.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu thuộc tính được thiết lập hoặc gộp thành công, ngược lại `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ chống Prototype Pollution`}),`: Tự động từ chối các khóa `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, và `,c.jsx(n.code,{children:`prototype`}),` ở cấp cao nhất và bỏ qua chúng khi gộp đối tượng lồng nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gộp đối tượng lồng nhau`}),`: Nếu cả thuộc tính hiện tại và giá trị truyền vào đều là đối tượng (không phải mảng), hàm sẽ gộp các khóa mà không thay thế toàn bộ tham chiếu đối tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hàm Factory`}),`: Tự động giải quyết giá trị hàm thông qua `,c.jsx(n.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Sử dụng `,c.jsx(n.code,{children:`Reflect.set`})]}),`: Ủy quyền thiết lập thuộc tính cho `,c.jsx(n.code,{children:`Reflect.set`}),`, trả về `,c.jsx(n.code,{children:`false`}),` nếu việc gán thất bại.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemProperty } from '@dxtmisha/functional-basic'

// 1. Thiết lập thuộc tính nguyên thủy
setElementItemProperty('#app', 'title', 'Bảng điều khiển')

// 2. Gộp các thuộc tính đối tượng lồng nhau
const element = document.createElement('div')
setElementItemProperty(element, 'customData', { a: 1 })
setElementItemProperty(element, 'customData', { b: 2 }) // customData hiện là { a: 1, b: 2 }

// 3. Getter động / hàm factory
setElementItemProperty(element, 'onclick', () => () => console.log('đã nhấp'))
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};