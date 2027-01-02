import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Functions/createCmsPlugin - Automatic CMS Nitro Runtime Plugin`}),`
`,c.jsx(t.h1,{id:`createcmsplugin`,children:c.jsx(t.code,{children:`createCmsPlugin`})}),`
`,c.jsxs(t.p,{children:[`Creates a Nitro runtime plugin using `,c.jsx(t.code,{children:`definePlugin(...)`}),` that initializes the CMS database, seeds default records, and optionally enables CSRF protection from `,c.jsx(t.code,{children:`useRuntimeConfig().cms`}),` and `,c.jsx(t.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Runtime Configuration Reading`}),`: Safely inspects `,c.jsx(t.code,{children:`useRuntimeConfig().cms`}),` via `,c.jsx(t.code,{children:`isObjectNotArray(...)`}),` inside the plugin callback so Nitro runtime config is always resolved cleanly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Connection String Fallback`}),`: Uses `,c.jsx(t.code,{children:`runtimeConfig.cms.connectionString`}),` when it is a non-empty string after trimming; otherwise falls back to `,c.jsx(t.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Initialization Delegation`}),`: Calls `,c.jsx(t.code,{children:`await initPluginCmsNitro(nitroApp, { connectionString, csrf })`}),` to register CSRF request protection (if enabled) and run database seeding on server startup.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`NitroAppPlugin`}),` — Nitro runtime plugin compatible with `,c.jsx(t.code,{children:`server/plugins/*.ts`}),` and `,c.jsx(t.code,{children:`nitro.plugins`}),` (`,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),`).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createCmsPlugin } from '@dxtmisha/cms-nitro'

// Export as a Nitro server plugin
export default /* #__PURE__ */ createCmsPlugin()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};