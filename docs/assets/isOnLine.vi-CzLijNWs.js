import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/isOnLine - Kiểm tra kết nối mạng`}),`
`,c.jsx(t.h1,{id:`isonline`,children:c.jsx(t.code,{children:`isOnLine`})}),`
`,c.jsx(t.p,{children:`Một công cụ tiện ích đơn giản để xác định trạng thái kết nối mạng hiện tại của thiết bị.`}),`
`,c.jsxs(t.p,{children:[`Hàm này kiểm tra thuộc tính `,c.jsx(t.code,{children:`navigator.onLine`}),`. Nếu môi trường không phải là trình duyệt (ví dụ: trong quá trình Server-Side Rendering - SSR), nó sẽ trả về `,c.jsx(t.code,{children:`true`}),` theo mặc định để đảm bảo rằng các logic phụ thuộc vào mạng không bị chặn sớm.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu thiết bị đang trực tuyến hoặc nếu môi trường không phải là trình duyệt. Trả về `,c.jsx(t.code,{children:`false`}),` nếu thiết bị đang ngoại tuyến.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isOnLine } from '@dxtmisha/functional-basic'

if (isOnLine()) {
  console.log('Thiết bị đang trực tuyến!')
} else {
  console.log('Thiết bị đang ngoại tuyến.')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};