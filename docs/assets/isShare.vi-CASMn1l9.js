import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/isShare - Kiểm tra hỗ trợ Web Share API`}),`
`,c.jsx(t.h1,{id:`isshare`,children:c.jsx(t.code,{children:`isShare`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem Web Share API có được hỗ trợ trong môi trường hiện tại hay không.`}),`
`,c.jsxs(t.p,{children:[`Trả về `,c.jsx(t.code,{children:`false`}),` ngoài môi trường DOM, khi không có `,c.jsx(t.code,{children:`navigator`}),` hoặc `,c.jsx(t.code,{children:`navigator.share`}),`. Phép kiểm tra không gọi `,c.jsx(t.code,{children:`share()`}),` hay `,c.jsx(t.code,{children:`canShare()`}),` và không xác thực dữ liệu cụ thể, quyền hoặc thao tác kích hoạt của người dùng mà trình duyệt yêu cầu để chia sẻ.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu Web Share API được hỗ trợ, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isShare } from '@dxtmisha/functional-basic'

if (isShare()) {
  console.log('Chia sẻ dữ liệu được hỗ trợ!')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};