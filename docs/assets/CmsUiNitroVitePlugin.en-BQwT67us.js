import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Classes/CmsUiNitroVitePlugin - CMS Nitro Vite Plugin`}),`
`,c.jsx(n.h1,{id:`cmsuinitroviteplugin-class`,children:`CmsUiNitroVitePlugin Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsUiNitroVitePlugin`}),` class is a `,c.jsx(n.strong,{children:`Vite / Nitro Build Integration Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),` extending `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`}),`. It produces a Vite plugin descriptor with an integrated `,c.jsx(n.code,{children:`nitro.setup`}),` module hook that populates `,c.jsx(n.code,{children:`runtimeConfig.cms`}),`, registers the single catch-all `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/handler`}),` route, and registers the `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),` runtime plugin without string code generation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Extends `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`})]}),` — inherits `,c.jsx(n.code,{children:`getBasePath()`}),` and `,c.jsx(n.code,{children:`getDisplayBasePath()`}),` normalization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero String Codegen`}),` — mounts the compiled package subpath `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/handler`}),` directly on `,c.jsx(n.code,{children:"${basePath}/**"}),` and registers `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),` in `,c.jsx(n.code,{children:`nitro.options.plugins`}),` (can be disabled via `,c.jsx(n.code,{children:`plugin: false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Non-Destructive `,c.jsx(n.code,{children:`runtimeConfig.cms`}),` Merge`]}),` — preserves existing fields in `,c.jsx(n.code,{children:`runtimeConfig.cms`}),` while setting `,c.jsx(n.code,{children:`basePath`}),` and optional `,c.jsx(n.code,{children:`csrf`}),` / `,c.jsx(n.code,{children:`connectionString`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Idempotent Registration`}),` — prevents duplicate catch-all handler and runtime plugin entries if `,c.jsx(n.code,{children:`setup(nitro)`}),` runs more than once.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsUiNitroVitePlugin(options?: CmsNitroVitePluginOptions)
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroVitePluginOptions`}),` — Plugin configuration:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`basePath?: string | null`}),` — Optional base URL path prefix (defaults to `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`csrf?: boolean | CmsNitroCsrfOptions`}),` — Optional CSRF protection configuration passed via `,c.jsx(n.code,{children:`runtimeConfig.cms`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — Optional PostgreSQL connection string (prefer `,c.jsx(n.code,{children:`DATABASE_URL`}),` or `,c.jsx(n.code,{children:`NITRO_CMS_CONNECTION_STRING`}),` at runtime).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`plugin?: boolean`}),` — Whether to auto-register `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),` (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`getters`,children:`Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBasePath(): string`}),` — Returns the normalized base URL path prefix (`,c.jsx(n.code,{children:`''`}),` for root `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDisplayBasePath(): string`}),` — Returns the display base URL path (`,c.jsx(n.code,{children:`'/'`}),` for root `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`plugin-lifecycle`,children:`Plugin Lifecycle`}),`
`,c.jsx(n.h4,{id:`init`,children:c.jsx(n.code,{children:`init`})}),`
`,c.jsxs(n.p,{children:[`Builds and returns the Vite plugin descriptor (`,c.jsx(n.code,{children:`name: 'cms-ui-nitro-vite-plugin'`}),`) containing the integrated `,c.jsx(n.code,{children:`nitro.setup`}),` hook.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsNitroVitePlugin`}),` — Vite plugin object ready for `,c.jsx(n.code,{children:`vite.config.ts`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const vitePlugin = new CmsUiNitroVitePlugin({ basePath: '/api/cms' }).init()
`})}),`
`,c.jsx(n.h4,{id:`setup`,children:c.jsx(n.code,{children:`setup`})}),`
`,c.jsxs(n.p,{children:[`Configures `,c.jsx(n.code,{children:`nitro.options.runtimeConfig.cms`}),`, registers `,c.jsx(n.code,{children:`{ route: `}),`$`,basePath,`/**`,c.jsx(n.code,{children:`, handler: '@dxtmisha/cms-nitro/handler' }`}),` in `,c.jsx(n.code,{children:`nitro.options.handlers`}),`, and registers `,c.jsx(n.code,{children:`'@dxtmisha/cms-nitro/plugin'`}),` in `,c.jsx(n.code,{children:`nitro.options.plugins`}),` (unless `,c.jsx(n.code,{children:`plugin: false`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nitro: Nitro`}),` — Nitro build instance.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`CmsUiNitroVitePlugin`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const plugin = new CmsUiNitroVitePlugin({ basePath: '/cms' })
plugin.setup(nitro)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};