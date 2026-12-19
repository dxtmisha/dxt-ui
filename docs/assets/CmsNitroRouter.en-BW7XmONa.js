import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Classes/CmsNitroRouter - CMS H3 Router Builder`}),`
`,c.jsx(n.h1,{id:`cmsnitrorouter-class`,children:`CmsNitroRouter Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsNitroRouter`}),` class is a `,c.jsx(n.strong,{children:`Server Router Builder`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),` extending `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`}),`. It registers CMS API handlers on an internal `,c.jsx(n.code,{children:`H3`}),` sub-application (`,c.jsx(n.code,{children:`app`}),`), mounts it onto a root `,c.jsx(n.code,{children:`H3`}),` router (`,c.jsx(n.code,{children:`router`}),`) under the normalized `,c.jsx(n.code,{children:`basePath`}),`, and exposes an idempotent `,c.jsx(n.code,{children:`init()`}),` lifecycle.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Extends `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`})]}),` — inherits `,c.jsx(n.code,{children:`getBasePath()`}),` and `,c.jsx(n.code,{children:`getDisplayBasePath()`}),` with consistent slash normalization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sub-Application Mounting`}),` — registers relative routes (`,c.jsx(n.code,{children:`/test`}),`) on `,c.jsx(n.code,{children:`app`}),` and mounts them at `,c.jsx(n.code,{children:`basePath`}),` on `,c.jsx(n.code,{children:`router`}),` via `,c.jsx(n.code,{children:`H3.mount(...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Idempotent Initialization`}),` — calling `,c.jsx(n.code,{children:`init()`}),` multiple times returns the configured `,c.jsx(n.code,{children:`H3`}),` router without duplicating routes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Extensible Protected Hooks`}),` — subclasses can override `,c.jsx(n.code,{children:`registerRoutes()`}),` and `,c.jsx(n.code,{children:`mountRouter()`}),` with fluent `,c.jsx(n.code,{children:`return this`}),` chaining.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsNitroRouter(options?: CmsNitroRuntimeConfig)
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroRuntimeConfig`}),` — Router configuration with an optional `,c.jsx(n.code,{children:`basePath?: string | null`}),` prefix (defaults to `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state--getters`,children:`State & Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInitialized(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`init()`}),` has already registered routes and mounted the sub-application.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getApp(): H3`}),` — Returns the internal CMS `,c.jsx(n.code,{children:`H3`}),` sub-application before mounting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBasePath(): string`}),` — Returns the normalized base URL path prefix (`,c.jsx(n.code,{children:`''`}),` for root `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDisplayBasePath(): string`}),` — Returns the display base URL path (`,c.jsx(n.code,{children:`'/'`}),` for root `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRouter(): H3`}),` — Returns the root `,c.jsx(n.code,{children:`H3`}),` router instance.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`init`,children:c.jsx(n.code,{children:`init`})}),`
`,c.jsxs(n.p,{children:[`Registers CMS API routes on `,c.jsx(n.code,{children:`app`}),`, mounts `,c.jsx(n.code,{children:`app`}),` onto `,c.jsx(n.code,{children:`router`}),` under `,c.jsx(n.code,{children:`basePath`}),`, and returns the root `,c.jsx(n.code,{children:`H3`}),` router. Subsequent calls return the already initialized router without re-mounting routes.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`H3`}),` — Configured root `,c.jsx(n.code,{children:`H3`}),` router instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroRouter } from '@dxtmisha/cms-nitro'

const router = new CmsNitroRouter({ basePath: '/api/cms' }).init()
const response = await router.request('/api/cms/test', { method: 'GET' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};