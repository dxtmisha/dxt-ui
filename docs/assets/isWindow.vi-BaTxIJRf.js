import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isWindow - Kiểm tra thực thể Window`}),`
`,c.jsx(t.h1,{id:`iswindow`,children:c.jsx(t.code,{children:`isWindow`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem phần tử hoặc giá trị được truyền vào có phải là đối tượng `,c.jsx(t.code,{children:`window`}),` toàn cục của trình duyệt hay không.`]}),`
`,c.jsxs(t.p,{children:[`Trước tiên hàm kiểm tra qua `,c.jsx(t.code,{children:`isDomRuntime()`}),` để đảm bảo mã đang chạy trong môi trường DOM (ngăn ngừa lỗi trong quá trình Server-Side Rendering - SSR), sau đó so sánh `,c.jsx(t.code,{children:`element === window`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: E`}),` — Phần tử hoặc giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`element is E & Window`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Trả về `,c.jsx(t.code,{children:`true`}),` nếu đang chạy trong môi trường trình duyệt và `,c.jsx(t.code,{children:`element`}),` bằng nghiêm ngặt với `,c.jsx(t.code,{children:`window`}),`, ngược lại là `,c.jsx(t.code,{children:`false`}),`. Đóng vai trò là bộ bảo vệ kiểu (type guard) trong TypeScript, thu hẹp `,c.jsx(t.code,{children:`E`}),` thành `,c.jsx(t.code,{children:`E & Window`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isWindow } from '@dxtmisha/functional-basic'

// Đối tượng window hợp lệ
console.log(isWindow(window)) // true
console.log(isWindow(globalThis.window)) // true

// Các nút DOM và giá trị khác
console.log(isWindow(document)) // false
console.log(isWindow(document.body)) // false
console.log(isWindow({})) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};