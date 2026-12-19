import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domElementsFromPoint - Lấy các phần tử theo tọa độ`}),`
`,c.jsx(n.h1,{id:`domelementsfrompoint`,children:c.jsx(n.code,{children:`domElementsFromPoint`})}),`
`,c.jsx(n.p,{children:`Trả về một mảng chứa tất cả các phần tử DOM nằm tại các tọa độ được chỉ định so với khung nhìn trình duyệt (viewport).`}),`
`,c.jsxs(n.p,{children:[`Trong môi trường không có DOM (chẳng hạn như kết xuất phía máy chủ SSR) hoặc khi phương thức `,c.jsx(n.code,{children:`document.elementsFromPoint`}),` không được trình duyệt hỗ trợ, hàm trả về một mảng rỗng `,c.jsx(n.code,{children:`[]`}),` một cách an toàn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`coordinator?: ImageCoordinator | null`}),` — Đối tượng tọa độ `,c.jsx(n.code,{children:`{ x: number, y: number }`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Element[]`}),` — Một mảng các phần tử DOM được sắp xếp từ phần tử trên cùng đến phần tử dưới cùng theo trục Z.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domElementsFromPoint } from '@dxtmisha/functional-basic'

// Xác định các phần tử bên dưới tọa độ
const elements = domElementsFromPoint({ x: 150, y: 300 })
console.log('Các phần tử dưới tọa độ:', elements)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};