import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/initServerRouter - Khởi tạo Router trên Server`}),`
`,c.jsx(r.h1,{id:`initserverrouter`,children:c.jsx(r.code,{children:`initServerRouter`})}),`
`,c.jsx(r.p,{children:`Một hàm bất đối xứng để khởi tạo Vue router trong quá trình render phía server. Nó đẩy router đến URL yêu cầu hiện tại và đợi cho đến khi nó sẵn sàng.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`request: Request`}),` — Đối tượng yêu cầu HTTP.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`router?: Router`}),` — Thực thể Vue Router (tùy chọn).`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`Promise<void>`})]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initServerRouter } from '@dxtmisha/nitro-basic'

await initServerRouter(request, router)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};