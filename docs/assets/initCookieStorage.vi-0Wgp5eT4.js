import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/initCookieStorage - Khởi tạo bộ lưu trữ Cookie`}),`
`,c.jsx(r.h1,{id:`initcookiestorage`,children:c.jsx(r.code,{children:`initCookieStorage`})}),`
`,c.jsxs(r.p,{children:[`Hàm để khởi tạo bộ lưu trữ cookie trong ứng dụng Vue. Nó trích xuất chuỗi `,c.jsx(r.code,{children:`Cookie`}),` từ yêu cầu HTTP và cung cấp nó thông qua cơ chế `,c.jsx(r.code,{children:`provide`}),` bằng khóa `,c.jsx(r.code,{children:`NITRO_APP_COOKIE`}),`. Điều này cho phép các thành phần và composables truy cập cookie trong quá trình render phía server.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`app: App<T>`}),` — Thực thể ứng dụng Vue.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`request: Request`}),` — Đối tượng yêu cầu HTTP.`]}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initCookieStorage } from '@dxtmisha/nitro-basic'

// Trong một handler server
initCookieStorage(app, request)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};