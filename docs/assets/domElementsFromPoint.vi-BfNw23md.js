import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domElementsFromPoint - Lấy các phần tử theo tọa độ`}),`
`,c.jsx(t.h1,{id:`domelementsfrompoint`,children:c.jsx(t.code,{children:`domElementsFromPoint`})}),`
`,c.jsx(t.p,{children:`Trả về một mảng chứa tất cả các phần tử DOM nằm tại các tọa độ được chỉ định so với khung nhìn trình duyệt (viewport).`}),`
`,c.jsxs(t.p,{children:[`Trong môi trường không có DOM (chẳng hạn như kết xuất phía máy chủ SSR) hoặc khi phương thức `,c.jsx(t.code,{children:`document.elementsFromPoint`}),` không được trình duyệt hỗ trợ, hàm trả về một mảng rỗng `,c.jsx(t.code,{children:`[]`}),` một cách an toàn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`coordinator?: ImageCoordinator | null`}),` — Đối tượng tọa độ `,c.jsx(t.code,{children:`{ x: number, y: number }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Element[]`}),` — Một mảng các phần tử DOM được sắp xếp từ phần tử trên cùng đến phần tử dưới cùng theo trục Z.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domElementsFromPoint } from '@dxtmisha/functional-basic'

// Xác định các phần tử bên dưới tọa độ
const elements = domElementsFromPoint({ x: 150, y: 300 })
console.log('Các phần tử dưới tọa độ:', elements)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};