import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/nitro-basic/Composables/useHeaders - Lấy Header`}),`
`,c.jsx(n.h1,{id:`useheaders`,children:c.jsx(n.code,{children:`useHeaders`})}),`
`,c.jsxs(n.p,{children:[`Một hàm composable cung cấp quyền truy cập vào các header API của yêu cầu hiện tại. Nó có thể trả về toàn bộ đối tượng `,c.jsx(n.code,{children:`Headers`}),` hoặc giá trị của một header cụ thể theo tên của nó.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: T`}),` (`,c.jsx(n.code,{children:`T extends string | undefined = undefined`}),`) — Tên header (tùy chọn).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Headers | undefined`}),` — Nếu không cung cấp tên (hoặc `,c.jsx(n.code,{children:`undefined`}),`), trả về toàn bộ đối tượng headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | undefined`}),` — Nếu cung cấp tên, trả về giá trị của header đó (hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không tồn tại hoặc chuỗi rỗng).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ sử dụng:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useHeaders } from '@dxtmisha/nitro-basic'

// Lấy một header cụ thể
const contentType = useHeaders('Content-Type')

// Lấy tất cả các header
const headers = useHeaders()
if (headers) {
  console.log(headers.get('Authorization'))
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};