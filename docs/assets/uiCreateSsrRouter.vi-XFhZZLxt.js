import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/nitro-basic/Functions/uiCreateSsrRouter - Tạo SSR Router`}),`
`,c.jsx(n.h1,{id:`uicreatessrrouter`,children:c.jsx(n.code,{children:`uiCreateSsrRouter`})}),`
`,c.jsxs(n.p,{children:[`Tạo một thực thể Vue router với loại lịch sử phù hợp cho môi trường thực thi hiện tại. Trên server, nó sử dụng `,c.jsx(n.code,{children:`createMemoryHistory`}),`, và trong trình duyệt, nó sử dụng `,c.jsx(n.code,{children:`createWebHistory`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`routes: RouteRecordRaw[]`}),` — Danh sách các tuyến đường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: NitroAppRouterOptions`}),` — Các tùy chọn router bổ sung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base?: string`}),` — Đường dẫn cơ sở cho router.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uiCreateSsrRouter } from '@dxtmisha/nitro-basic'

const router = uiCreateSsrRouter(routes, {}, '/base-path/')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};