import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/initCookieStorage - Cookie Storage Initialization`}),`
`,c.jsx(r.h1,{id:`initcookiestorage`,children:c.jsx(r.code,{children:`initCookieStorage`})}),`
`,c.jsxs(r.p,{children:[`A function to initialize cookie storage in a Vue application. It extracts the `,c.jsx(r.code,{children:`Cookie`}),` string from the HTTP request and provides it via the `,c.jsx(r.code,{children:`provide`}),` mechanism using the `,c.jsx(r.code,{children:`NITRO_APP_COOKIE`}),` key. This allows components and composables to access cookies during server-side rendering.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`app: App<T>`}),` — The Vue application instance.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`request: Request`}),` — The HTTP request object.`]}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initCookieStorage } from '@dxtmisha/nitro-basic'

// In a server handler
initCookieStorage(app, request)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};