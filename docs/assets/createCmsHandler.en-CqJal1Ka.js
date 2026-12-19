import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Functions/createCmsHandler - Lazy CMS Nitro Catch-All Handler`}),`
`,c.jsx(n.h1,{id:`createcmshandler`,children:c.jsx(n.code,{children:`createCmsHandler`})}),`
`,c.jsxs(n.p,{children:[`Creates a lazy Nitro catch-all event handler that initializes `,c.jsx(n.code,{children:`CmsNitroRouter`}),` on the first incoming request using `,c.jsx(n.code,{children:`useRuntimeConfig().cms`}),` and caches the initialized router handler inside its closure.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Initialization`}),`: Defers `,c.jsx(n.code,{children:`useRuntimeConfig()`}),` reading and `,c.jsx(n.code,{children:`CmsNitroRouter`}),` construction until the first HTTP request arrives, ensuring Nitro runtime configuration is already loaded.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Closure-Scoped Caching`}),`: Caches both `,c.jsx(n.code,{children:`cachedBasePath`}),` and `,c.jsx(n.code,{children:`cachedHandler`}),` inside the returned handler's closure (no module-level mutable state). Rebuilds the router automatically if `,c.jsx(n.code,{children:`runtimeConfig.cms?.basePath`}),` changes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Delegation`}),`: Forwards every incoming `,c.jsx(n.code,{children:`H3Event`}),` to `,c.jsx(n.code,{children:`router.handler(event)`}),`, returning matched CMS API responses (`,c.jsx(n.code,{children:`CmsApiResponse`}),`) or `,c.jsx(n.code,{children:`404`}),` for unknown paths/methods.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`EventHandlerWithFetch<EventHandlerRequest, unknown>`}),` — Nitro / H3 event handler ready to export from a catch-all route or package entry (`,c.jsx(n.code,{children:`src/handler.ts`}),`).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createCmsHandler } from '@dxtmisha/cms-nitro'

// Export as a Nitro catch-all route handler
export default /* #__PURE__ */ createCmsHandler()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};