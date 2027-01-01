import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/initScriptsJson - Tạo kịch bản Hydrat hóa`}),`
`,c.jsx(r.h1,{id:`initscriptsjson`,children:c.jsx(r.code,{children:`initScriptsJson`})}),`
`,c.jsxs(r.p,{children:[`Một hàm để tạo các kịch bản JSON cần thiết cho việc hydrat hóa dữ liệu ở phía client. Nó thu thập trạng thái hiện tại từ `,c.jsx(r.code,{children:`ServerStorage`}),` và dữ liệu hydrat hóa của `,c.jsx(r.code,{children:`Api`}),`, kết hợp chúng thành một chuỗi duy nhất của các script HTML.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`string`}),` — Một chuỗi chứa các script JSON (ví dụ: `,c.jsx(r.code,{children:`<script type="application/json">...<\/script>`}),`).`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initScriptsJson } from '@dxtmisha/nitro-basic'

const hydrationScripts = initScriptsJson()
// Chèn hydrationScripts vào template HTML của bạn trước thẻ đóng </body>
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};