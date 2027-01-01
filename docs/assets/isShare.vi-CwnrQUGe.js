import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/isShare - Kiểm tra hỗ trợ Web Share API`}),`
`,c.jsx(r.h1,{id:`isshare`,children:c.jsx(r.code,{children:`isShare`})}),`
`,c.jsx(r.p,{children:`Kiểm tra xem Web Share API có được hỗ trợ trong môi trường hiện tại hay không.`}),`
`,c.jsxs(r.p,{children:[`Trả về `,c.jsx(r.code,{children:`false`}),` ngoài môi trường DOM, khi không có `,c.jsx(r.code,{children:`navigator`}),` hoặc `,c.jsx(r.code,{children:`navigator.share`}),`. Phép kiểm tra không gọi `,c.jsx(r.code,{children:`share()`}),` hay `,c.jsx(r.code,{children:`canShare()`}),` và không xác thực dữ liệu cụ thể, quyền hoặc thao tác kích hoạt của người dùng mà trình duyệt yêu cầu để chia sẻ.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — `,c.jsx(r.code,{children:`true`}),` nếu Web Share API được hỗ trợ, ngược lại là `,c.jsx(r.code,{children:`false`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { isShare } from '@dxtmisha/functional-basic'

if (isShare()) {
  console.log('Chia sẻ dữ liệu được hỗ trợ!')
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};