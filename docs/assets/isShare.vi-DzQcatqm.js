import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/isShare - Kiểm tra hỗ trợ Web Share API`}),`
`,c.jsx(n.h1,{id:`isshare`,children:c.jsx(n.code,{children:`isShare`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem Web Share API có được hỗ trợ trong môi trường hiện tại hay không.`}),`
`,c.jsxs(n.p,{children:[`Trả về `,c.jsx(n.code,{children:`false`}),` ngoài môi trường DOM, khi không có `,c.jsx(n.code,{children:`navigator`}),` hoặc `,c.jsx(n.code,{children:`navigator.share`}),`. Phép kiểm tra không gọi `,c.jsx(n.code,{children:`share()`}),` hay `,c.jsx(n.code,{children:`canShare()`}),` và không xác thực dữ liệu cụ thể, quyền hoặc thao tác kích hoạt của người dùng mà trình duyệt yêu cầu để chia sẻ.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu Web Share API được hỗ trợ, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isShare } from '@dxtmisha/functional-basic'

if (isShare()) {
  console.log('Chia sẻ dữ liệu được hỗ trợ!')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};