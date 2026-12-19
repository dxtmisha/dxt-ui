import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/nitro-basic/Functions/uiCreateSsrRouter - Create SSR Router`}),`
`,c.jsx(n.h1,{id:`uicreatessrrouter`,children:c.jsx(n.code,{children:`uiCreateSsrRouter`})}),`
`,c.jsxs(n.p,{children:[`Creates a Vue router instance with a history type suitable for the current runtime environment. On the server, it uses `,c.jsx(n.code,{children:`createMemoryHistory`}),`, and in the browser, it uses `,c.jsx(n.code,{children:`createWebHistory`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`routes: RouteRecordRaw[]`}),` — A list of routes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: NitroAppRouterOptions`}),` — Additional router options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base?: string`}),` — Base path for the router.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uiCreateSsrRouter } from '@dxtmisha/nitro-basic'

const router = uiCreateSsrRouter(routes, {}, '/base-path/')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};