import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Functions/createCmsPlugin - Automatic CMS Nitro Runtime Plugin`}),`
`,c.jsx(n.h1,{id:`createcmsplugin`,children:c.jsx(n.code,{children:`createCmsPlugin`})}),`
`,c.jsxs(n.p,{children:[`Creates a Nitro runtime plugin using `,c.jsx(n.code,{children:`definePlugin(...)`}),` that initializes the CMS database, seeds default records, and optionally enables CSRF protection from `,c.jsx(n.code,{children:`useRuntimeConfig().cms`}),` and `,c.jsx(n.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Runtime Configuration Reading`}),`: Safely inspects `,c.jsx(n.code,{children:`useRuntimeConfig().cms`}),` via `,c.jsx(n.code,{children:`isObjectNotArray(...)`}),` inside the plugin callback so Nitro runtime config is always resolved cleanly.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Connection String Fallback`}),`: Uses `,c.jsx(n.code,{children:`runtimeConfig.cms.connectionString`}),` when it is a non-empty string after trimming; otherwise falls back to `,c.jsx(n.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Initialization Delegation`}),`: Calls `,c.jsx(n.code,{children:`await initPluginCms(nitroApp, { connectionString, csrf })`}),` to register CSRF request protection (if enabled) and run database seeding on server startup.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`NitroAppPlugin`}),` — Nitro runtime plugin compatible with `,c.jsx(n.code,{children:`server/plugins/*.ts`}),` and `,c.jsx(n.code,{children:`nitro.plugins`}),` (`,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),`).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createCmsPlugin } from '@dxtmisha/cms-nitro'

// Export as a Nitro server plugin
export default /* #__PURE__ */ createCmsPlugin()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};