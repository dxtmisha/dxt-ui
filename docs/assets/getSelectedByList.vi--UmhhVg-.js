import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng và Tập hợp/getSelectedByList - Giá trị thuộc danh sách cho phép`}),`
`,c.jsx(t.h1,{id:`getselectedbylist`,children:c.jsx(t.code,{children:`getSelectedByList`})}),`
`,c.jsx(t.p,{children:`Lấy một giá trị ứng viên (phần tử đầu tiên nếu truyền vào mảng) và chỉ trả về khi nó có trong danh sách cho phép. Hữu ích để kiểm tra tham số query và dữ liệu bên ngoài.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — giá trị hoặc mảng giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: readonly T[]`}),` — các giá trị cho phép.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T | undefined`}),` — giá trị ứng viên nếu hợp lệ, ngược lại `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getSelectedByList } from '@dxtmisha/functional-basic'

const sortList = ['name', 'date'] as const

getSelectedByList('date', sortList) // 'date'
getSelectedByList(['name', 'date'], sortList) // 'name'
getSelectedByList('size', sortList) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};