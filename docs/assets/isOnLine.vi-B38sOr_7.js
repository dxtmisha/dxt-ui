import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/isOnLine - Kiểm tra kết nối mạng`}),`
`,c.jsx(n.h1,{id:`isonline`,children:c.jsx(n.code,{children:`isOnLine`})}),`
`,c.jsx(n.p,{children:`Một công cụ tiện ích đơn giản để xác định trạng thái kết nối mạng hiện tại của thiết bị.`}),`
`,c.jsxs(n.p,{children:[`Hàm này kiểm tra thuộc tính `,c.jsx(n.code,{children:`navigator.onLine`}),`. Nếu môi trường không phải là trình duyệt (ví dụ: trong quá trình Server-Side Rendering - SSR), nó sẽ trả về `,c.jsx(n.code,{children:`true`}),` theo mặc định để đảm bảo rằng các logic phụ thuộc vào mạng không bị chặn sớm.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu thiết bị đang trực tuyến hoặc nếu môi trường không phải là trình duyệt. Trả về `,c.jsx(n.code,{children:`false`}),` nếu thiết bị đang ngoại tuyến.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isOnLine } from '@dxtmisha/functional-basic'

if (isOnLine()) {
  console.log('Thiết bị đang trực tuyến!')
} else {
  console.log('Thiết bị đang ngoại tuyến.')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};