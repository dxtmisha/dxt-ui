import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domElementsFromPoint - Lấy các phần tử theo tọa độ`}),`
`,c.jsx(r.h1,{id:`domelementsfrompoint`,children:c.jsx(r.code,{children:`domElementsFromPoint`})}),`
`,c.jsx(r.p,{children:`Trả về một mảng chứa tất cả các phần tử DOM nằm tại các tọa độ được chỉ định so với khung nhìn trình duyệt (viewport).`}),`
`,c.jsxs(r.p,{children:[`Trong môi trường không có DOM (chẳng hạn như kết xuất phía máy chủ SSR) hoặc khi phương thức `,c.jsx(r.code,{children:`document.elementsFromPoint`}),` không được trình duyệt hỗ trợ, hàm trả về một mảng rỗng `,c.jsx(r.code,{children:`[]`}),` một cách an toàn.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`coordinator?: ImageCoordinator | null`}),` — Đối tượng tọa độ `,c.jsx(r.code,{children:`{ x: number, y: number }`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`Element[]`}),` — Một mảng các phần tử DOM được sắp xếp từ phần tử trên cùng đến phần tử dưới cùng theo trục Z.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { domElementsFromPoint } from '@dxtmisha/functional-basic'

// Xác định các phần tử bên dưới tọa độ
const elements = domElementsFromPoint({ x: 150, y: 300 })
console.log('Các phần tử dưới tọa độ:', elements)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};