import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Composables/useHeaders - Lấy Header`}),`
`,c.jsx(t.h1,{id:`useheaders`,children:c.jsx(t.code,{children:`useHeaders`})}),`
`,c.jsxs(t.p,{children:[`Một hàm composable cung cấp quyền truy cập vào các header API của yêu cầu hiện tại. Nó có thể trả về toàn bộ đối tượng `,c.jsx(t.code,{children:`Headers`}),` hoặc giá trị của một header cụ thể theo tên của nó.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: T`}),` (`,c.jsx(t.code,{children:`T extends string | undefined = undefined`}),`) — Tên header (tùy chọn).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Headers | undefined`}),` — Nếu không cung cấp tên (hoặc `,c.jsx(t.code,{children:`undefined`}),`), trả về toàn bộ đối tượng headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | undefined`}),` — Nếu cung cấp tên, trả về giá trị của header đó (hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tồn tại hoặc chuỗi rỗng).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ sử dụng:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useHeaders } from '@dxtmisha/nitro-basic'

// Lấy một header cụ thể
const contentType = useHeaders('Content-Type')

// Lấy tất cả các header
const headers = useHeaders()
if (headers) {
  console.log(headers.get('Authorization'))
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};