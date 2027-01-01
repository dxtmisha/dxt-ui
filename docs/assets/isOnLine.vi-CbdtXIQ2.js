import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/isOnLine - Kiểm tra kết nối mạng`}),`
`,c.jsx(r.h1,{id:`isonline`,children:c.jsx(r.code,{children:`isOnLine`})}),`
`,c.jsx(r.p,{children:`Một công cụ tiện ích đơn giản để xác định trạng thái kết nối mạng hiện tại của thiết bị.`}),`
`,c.jsxs(r.p,{children:[`Hàm này kiểm tra thuộc tính `,c.jsx(r.code,{children:`navigator.onLine`}),`. Nếu môi trường không phải là trình duyệt (ví dụ: trong quá trình Server-Side Rendering - SSR), nó sẽ trả về `,c.jsx(r.code,{children:`true`}),` theo mặc định để đảm bảo rằng các logic phụ thuộc vào mạng không bị chặn sớm.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — Trả về `,c.jsx(r.code,{children:`true`}),` nếu thiết bị đang trực tuyến hoặc nếu môi trường không phải là trình duyệt. Trả về `,c.jsx(r.code,{children:`false`}),` nếu thiết bị đang ngoại tuyến.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { isOnLine } from '@dxtmisha/functional-basic'

if (isOnLine()) {
  console.log('Thiết bị đang trực tuyến!')
} else {
  console.log('Thiết bị đang ngoại tuyến.')
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};