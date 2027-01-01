import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Functions/initPluginCmsNitro - CMS Nitro Plugin Initializer`}),`
`,c.jsx(t.h1,{id:`initplugincmsnitro`,children:c.jsx(t.code,{children:`initPluginCmsNitro`})}),`
`,c.jsx(t.p,{children:`Initializes the CMS Nitro plugin by optionally registering request-level CSRF protection and running database seeding on server startup.`}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Optional CSRF Protection`}),`: Delegates `,c.jsx(t.code,{children:`options`}),` to `,c.jsx(t.code,{children:`const initOptions = initCmsCsrf(nitro, options)`}),`, registering a Nitro `,c.jsx(t.code,{children:`request`}),` lifecycle hook calling `,c.jsx(t.code,{children:`CmsNitroCsrf.verify(...)`}),` when `,c.jsx(t.code,{children:`options.csrf`}),` is `,c.jsx(t.code,{children:`true`}),` or a `,c.jsx(t.code,{children:`CmsNitroCsrfOptions`}),` object (by default targeting `,c.jsx(t.code,{children:`/api`}),` paths) and returning `,c.jsx(t.code,{children:`CmsApiInitOptions`}),` without `,c.jsx(t.code,{children:`csrf`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CMS Initialization & Seeding`}),`: Calls `,c.jsx(t.code,{children:`await initCmsNitro(initOptions)`}),` to normalize `,c.jsx(t.code,{children:`connectionString`}),` and run `,c.jsx(t.code,{children:`initCmsApi`}),` from `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for error causes, provider setup, and default database seeding.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Error Reporting`}),`: Catches initialization failures, logs structured details via `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'cms'`}),`, `,c.jsx(t.code,{children:`code: 'initPlugin'`}),`), and rethrows the error so server startup fails visibly.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nitro: N`}),` (`,c.jsx(t.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — Nitro application instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroOptions`}),` — Optional plugin configuration (`,c.jsx(t.code,{children:`CmsApiInitOptions`}),` fields plus `,c.jsx(t.code,{children:`csrf`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsNitroInitResult>`}),` — Lists of seeded permissions and roles.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginCmsNitro } from '@dxtmisha/cms-nitro'

export default definePlugin(async (nitroApp) => {
  await initPluginCmsNitro(nitroApp, {
    connectionString: process.env.DATABASE_URL,
    csrf: {
      allowedOrigins: ['https://admin.example.com']
    }
  })
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};