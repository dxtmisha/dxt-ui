import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/initCookieStorage - Khởi tạo bộ lưu trữ Cookie`}),`
`,c.jsx(t.h1,{id:`initcookiestorage`,children:c.jsx(t.code,{children:`initCookieStorage`})}),`
`,c.jsxs(t.p,{children:[`Hàm để khởi tạo bộ lưu trữ cookie trong ứng dụng Vue. Nó trích xuất chuỗi `,c.jsx(t.code,{children:`Cookie`}),` từ yêu cầu HTTP và cung cấp nó thông qua cơ chế `,c.jsx(t.code,{children:`provide`}),` bằng khóa `,c.jsx(t.code,{children:`NITRO_APP_COOKIE`}),`. Điều này cho phép các thành phần và composables truy cập cookie trong quá trình render phía server.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App<T>`}),` — Thực thể ứng dụng Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request: Request`}),` — Đối tượng yêu cầu HTTP.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initCookieStorage } from '@dxtmisha/nitro-basic'

// Trong một handler server
initCookieStorage(app, request)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};