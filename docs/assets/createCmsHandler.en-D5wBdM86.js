import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Functions/createCmsHandler - Lazy CMS Nitro Catch-All Handler`}),`
`,c.jsx(t.h1,{id:`createcmshandler`,children:c.jsx(t.code,{children:`createCmsHandler`})}),`
`,c.jsxs(t.p,{children:[`Creates a lazy Nitro catch-all event handler that initializes `,c.jsx(t.code,{children:`CmsNitroRouter`}),` on the first incoming request using `,c.jsx(t.code,{children:`useRuntimeConfig().cms`}),` and caches the initialized router handler inside its closure.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Initialization`}),`: Defers `,c.jsx(t.code,{children:`useRuntimeConfig()`}),` reading and `,c.jsx(t.code,{children:`CmsNitroRouter`}),` construction until the first HTTP request arrives, ensuring Nitro runtime configuration is already loaded.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Closure-Scoped Caching`}),`: Caches both `,c.jsx(t.code,{children:`cachedBasePath`}),` and `,c.jsx(t.code,{children:`cachedHandler`}),` inside the returned handler's closure (no module-level mutable state). Rebuilds the router automatically if `,c.jsx(t.code,{children:`runtimeConfig.cms?.basePath`}),` changes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Delegation`}),`: Forwards every incoming `,c.jsx(t.code,{children:`H3Event`}),` to `,c.jsx(t.code,{children:`router.handler(event)`}),`, returning matched CMS API responses (`,c.jsx(t.code,{children:`CmsApiResponse`}),`) or `,c.jsx(t.code,{children:`404`}),` for unknown paths/methods.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`EventHandlerWithFetch<EventHandlerRequest, unknown>`}),` — Nitro / H3 event handler ready to export from a catch-all route or package entry (`,c.jsx(t.code,{children:`src/handler.ts`}),`).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createCmsHandler } from '@dxtmisha/cms-nitro'

// Export as a Nitro catch-all route handler
export default /* #__PURE__ */ createCmsHandler()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};