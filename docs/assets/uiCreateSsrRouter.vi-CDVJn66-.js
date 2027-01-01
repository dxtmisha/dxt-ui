import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/uiCreateSsrRouter - Tạo SSR Router`}),`
`,c.jsx(t.h1,{id:`uicreatessrrouter`,children:c.jsx(t.code,{children:`uiCreateSsrRouter`})}),`
`,c.jsxs(t.p,{children:[`Tạo một thực thể Vue router với loại lịch sử phù hợp cho môi trường thực thi hiện tại. Trên server, nó sử dụng `,c.jsx(t.code,{children:`createMemoryHistory`}),`, và trong trình duyệt, nó sử dụng `,c.jsx(t.code,{children:`createWebHistory`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`routes: RouteRecordRaw[]`}),` — Danh sách các tuyến đường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: NitroAppRouterOptions`}),` — Các tùy chọn router bổ sung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base?: string`}),` — Đường dẫn cơ sở cho router.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uiCreateSsrRouter } from '@dxtmisha/nitro-basic'

const router = uiCreateSsrRouter(routes, {}, '/base-path/')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};