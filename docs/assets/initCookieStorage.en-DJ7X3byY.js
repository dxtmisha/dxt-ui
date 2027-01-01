import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/initCookieStorage - Cookie Storage Initialization`}),`
`,c.jsx(t.h1,{id:`initcookiestorage`,children:c.jsx(t.code,{children:`initCookieStorage`})}),`
`,c.jsxs(t.p,{children:[`A function to initialize cookie storage in a Vue application. It extracts the `,c.jsx(t.code,{children:`Cookie`}),` string from the HTTP request and provides it via the `,c.jsx(t.code,{children:`provide`}),` mechanism using the `,c.jsx(t.code,{children:`NITRO_APP_COOKIE`}),` key. This allows components and composables to access cookies during server-side rendering.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App<T>`}),` — The Vue application instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request: Request`}),` — The HTTP request object.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initCookieStorage } from '@dxtmisha/nitro-basic'

// In a server handler
initCookieStorage(app, request)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};