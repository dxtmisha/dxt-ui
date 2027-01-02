import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/initScriptsJson - Tạo kịch bản Hydrat hóa`}),`
`,c.jsx(t.h1,{id:`initscriptsjson`,children:c.jsx(t.code,{children:`initScriptsJson`})}),`
`,c.jsxs(t.p,{children:[`Một hàm để tạo các kịch bản JSON cần thiết cho việc hydrat hóa dữ liệu ở phía client. Nó thu thập trạng thái hiện tại từ `,c.jsx(t.code,{children:`ServerStorage`}),` và dữ liệu hydrat hóa của `,c.jsx(t.code,{children:`Api`}),`, kết hợp chúng thành một chuỗi duy nhất của các script HTML.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Một chuỗi chứa các script JSON (ví dụ: `,c.jsx(t.code,{children:`<script type="application/json">...<\/script>`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initScriptsJson } from '@dxtmisha/nitro-basic'

const hydrationScripts = initScriptsJson()
// Chèn hydrationScripts vào template HTML của bạn trước thẻ đóng </body>
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};