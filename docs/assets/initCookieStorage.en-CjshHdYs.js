import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/nitro-basic/Functions/initCookieStorage - Cookie Storage Initialization`}),`
`,c.jsx(n.h1,{id:`initcookiestorage`,children:c.jsx(n.code,{children:`initCookieStorage`})}),`
`,c.jsxs(n.p,{children:[`A function to initialize cookie storage in a Vue application. It extracts the `,c.jsx(n.code,{children:`Cookie`}),` string from the HTTP request and provides it via the `,c.jsx(n.code,{children:`provide`}),` mechanism using the `,c.jsx(n.code,{children:`NITRO_APP_COOKIE`}),` key. This allows components and composables to access cookies during server-side rendering.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App<T>`}),` — The Vue application instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request: Request`}),` — The HTTP request object.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initCookieStorage } from '@dxtmisha/nitro-basic'

// In a server handler
initCookieStorage(app, request)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};