import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng và Tập hợp/getSelectedByList - Giá trị thuộc danh sách cho phép`}),`
`,c.jsx(n.h1,{id:`getselectedbylist`,children:c.jsx(n.code,{children:`getSelectedByList`})}),`
`,c.jsx(n.p,{children:`Lấy một giá trị ứng viên (phần tử đầu tiên nếu truyền vào mảng) và chỉ trả về khi nó có trong danh sách cho phép. Hữu ích để kiểm tra tham số query và dữ liệu bên ngoài.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — giá trị hoặc mảng giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: readonly T[]`}),` — các giá trị cho phép.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T | undefined`}),` — giá trị ứng viên nếu hợp lệ, ngược lại `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getSelectedByList } from '@dxtmisha/functional-basic'

const sortList = ['name', 'date'] as const

getSelectedByList('date', sortList) // 'date'
getSelectedByList(['name', 'date'], sortList) // 'name'
getSelectedByList('size', sortList) // undefined
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};