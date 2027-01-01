import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Functions/initPluginCmsNitro - CMS Nitro Plugin Initializer`}),`
`,c.jsx(n.h1,{id:`initplugincmsnitro`,children:c.jsx(n.code,{children:`initPluginCmsNitro`})}),`
`,c.jsx(n.p,{children:`Initializes the CMS Nitro plugin by optionally registering request-level CSRF protection and running database seeding on server startup.`}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Optional CSRF Protection`}),`: Delegates `,c.jsx(n.code,{children:`options`}),` to `,c.jsx(n.code,{children:`const initOptions = initCmsCsrf(nitro, options)`}),`, registering a Nitro `,c.jsx(n.code,{children:`request`}),` lifecycle hook calling `,c.jsx(n.code,{children:`CmsNitroCsrf.verify(...)`}),` when `,c.jsx(n.code,{children:`options.csrf`}),` is `,c.jsx(n.code,{children:`true`}),` or a `,c.jsx(n.code,{children:`CmsNitroCsrfOptions`}),` object (by default targeting `,c.jsx(n.code,{children:`/api`}),` paths) and returning `,c.jsx(n.code,{children:`CmsApiInitOptions`}),` without `,c.jsx(n.code,{children:`csrf`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CMS Initialization & Seeding`}),`: Calls `,c.jsx(n.code,{children:`await initCmsNitro(initOptions)`}),` to normalize `,c.jsx(n.code,{children:`connectionString`}),` and run `,c.jsx(n.code,{children:`initCmsApi`}),` from `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for error causes, provider setup, and default database seeding.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Error Reporting`}),`: Catches initialization failures, logs structured details via `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'cms'`}),`, `,c.jsx(n.code,{children:`code: 'initPlugin'`}),`), and rethrows the error so server startup fails visibly.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nitro: N`}),` (`,c.jsx(n.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — Nitro application instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroOptions`}),` — Optional plugin configuration (`,c.jsx(n.code,{children:`CmsApiInitOptions`}),` fields plus `,c.jsx(n.code,{children:`csrf`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsNitroInitResult>`}),` — Lists of seeded permissions and roles.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginCmsNitro } from '@dxtmisha/cms-nitro'

export default definePlugin(async (nitroApp) => {
  await initPluginCmsNitro(nitroApp, {
    connectionString: process.env.DATABASE_URL,
    csrf: {
      allowedOrigins: ['https://admin.example.com']
    }
  })
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};