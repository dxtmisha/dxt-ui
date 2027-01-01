import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Classes/CmsNitroRouter - CMS H3 Router Builder`}),`
`,c.jsx(t.h1,{id:`cmsnitrorouter-class`,children:`CmsNitroRouter Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsNitroRouter`}),` class is a `,c.jsx(t.strong,{children:`Server Router Builder`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),` extending `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`}),`. It registers CMS API handlers on an internal `,c.jsx(t.code,{children:`H3`}),` sub-application (`,c.jsx(t.code,{children:`app`}),`), mounts it onto a root `,c.jsx(t.code,{children:`H3`}),` router (`,c.jsx(t.code,{children:`router`}),`) under the normalized `,c.jsx(t.code,{children:`basePath`}),`, and exposes an idempotent `,c.jsx(t.code,{children:`init()`}),` lifecycle.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Extends `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`})]}),` — inherits `,c.jsx(t.code,{children:`getBasePath()`}),` and `,c.jsx(t.code,{children:`getDisplayBasePath()`}),` with consistent slash normalization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sub-Application Mounting`}),` — registers relative routes (`,c.jsx(t.code,{children:`/test`}),`) on `,c.jsx(t.code,{children:`app`}),` and mounts them at `,c.jsx(t.code,{children:`basePath`}),` on `,c.jsx(t.code,{children:`router`}),` via `,c.jsx(t.code,{children:`H3.mount(...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Idempotent Initialization`}),` — calling `,c.jsx(t.code,{children:`init()`}),` multiple times returns the configured `,c.jsx(t.code,{children:`H3`}),` router without duplicating routes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Extensible Protected Hooks`}),` — subclasses can override `,c.jsx(t.code,{children:`registerRoutes()`}),` and `,c.jsx(t.code,{children:`mountRouter()`}),` with fluent `,c.jsx(t.code,{children:`return this`}),` chaining.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsNitroRouter(options?: CmsNitroRuntimeConfig)
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroRuntimeConfig`}),` — Router configuration with an optional `,c.jsx(t.code,{children:`basePath?: string | null`}),` prefix (defaults to `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state--getters`,children:`State & Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInitialized(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`init()`}),` has already registered routes and mounted the sub-application.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getApp(): H3`}),` — Returns the internal CMS `,c.jsx(t.code,{children:`H3`}),` sub-application before mounting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBasePath(): string`}),` — Returns the normalized base URL path prefix (`,c.jsx(t.code,{children:`''`}),` for root `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDisplayBasePath(): string`}),` — Returns the display base URL path (`,c.jsx(t.code,{children:`'/'`}),` for root `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRouter(): H3`}),` — Returns the root `,c.jsx(t.code,{children:`H3`}),` router instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`init`,children:c.jsx(t.code,{children:`init`})}),`
`,c.jsxs(t.p,{children:[`Registers CMS API routes on `,c.jsx(t.code,{children:`app`}),`, mounts `,c.jsx(t.code,{children:`app`}),` onto `,c.jsx(t.code,{children:`router`}),` under `,c.jsx(t.code,{children:`basePath`}),`, and returns the root `,c.jsx(t.code,{children:`H3`}),` router. Subsequent calls return the already initialized router without re-mounting routes.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`H3`}),` — Configured root `,c.jsx(t.code,{children:`H3`}),` router instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroRouter } from '@dxtmisha/cms-nitro'

const router = new CmsNitroRouter({ basePath: '/api/cms' }).init()
const response = await router.request('/api/cms/test', { method: 'GET' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};