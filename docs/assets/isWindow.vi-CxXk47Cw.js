import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isWindow - Kiểm tra thực thể Window`}),`
`,c.jsx(n.h1,{id:`iswindow`,children:c.jsx(n.code,{children:`isWindow`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem phần tử hoặc giá trị được truyền vào có phải là đối tượng `,c.jsx(n.code,{children:`window`}),` toàn cục của trình duyệt hay không.`]}),`
`,c.jsxs(n.p,{children:[`Trước tiên hàm kiểm tra qua `,c.jsx(n.code,{children:`isDomRuntime()`}),` để đảm bảo mã đang chạy trong môi trường DOM (ngăn ngừa lỗi trong quá trình Server-Side Rendering - SSR), sau đó so sánh `,c.jsx(n.code,{children:`element === window`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: E`}),` — Phần tử hoặc giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`element is E & Window`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Trả về `,c.jsx(n.code,{children:`true`}),` nếu đang chạy trong môi trường trình duyệt và `,c.jsx(n.code,{children:`element`}),` bằng nghiêm ngặt với `,c.jsx(n.code,{children:`window`}),`, ngược lại là `,c.jsx(n.code,{children:`false`}),`. Đóng vai trò là bộ bảo vệ kiểu (type guard) trong TypeScript, thu hẹp `,c.jsx(n.code,{children:`E`}),` thành `,c.jsx(n.code,{children:`E & Window`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isWindow } from '@dxtmisha/functional-basic'

// Đối tượng window hợp lệ
console.log(isWindow(window)) // true
console.log(isWindow(globalThis.window)) // true

// Các nút DOM và giá trị khác
console.log(isWindow(document)) // false
console.log(isWindow(document.body)) // false
console.log(isWindow({})) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};