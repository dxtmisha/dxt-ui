import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Classes/CmsUiNitroVitePlugin - CMS Nitro Vite Plugin`}),`
`,c.jsx(t.h1,{id:`cmsuinitroviteplugin-class`,children:`CmsUiNitroVitePlugin Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsUiNitroVitePlugin`}),` class is a `,c.jsx(t.strong,{children:`Vite / Nitro Build Integration Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),` extending `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`}),`. It produces a Vite plugin descriptor with an integrated `,c.jsx(t.code,{children:`nitro.setup`}),` module hook that populates `,c.jsx(t.code,{children:`runtimeConfig.cms`}),`, registers the single catch-all `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/handler`}),` route, and registers the `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),` runtime plugin without string code generation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Extends `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`})]}),` — inherits `,c.jsx(t.code,{children:`getBasePath()`}),` and `,c.jsx(t.code,{children:`getDisplayBasePath()`}),` normalization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero String Codegen`}),` — mounts the compiled package subpath `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/handler`}),` directly on `,c.jsx(t.code,{children:"${basePath}/**"}),` and registers `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),` in `,c.jsx(t.code,{children:`nitro.options.plugins`}),` (can be disabled via `,c.jsx(t.code,{children:`plugin: false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Non-Destructive `,c.jsx(t.code,{children:`runtimeConfig.cms`}),` Merge`]}),` — preserves existing fields in `,c.jsx(t.code,{children:`runtimeConfig.cms`}),` while setting `,c.jsx(t.code,{children:`basePath`}),` and optional `,c.jsx(t.code,{children:`csrf`}),` / `,c.jsx(t.code,{children:`connectionString`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Idempotent Registration`}),` — prevents duplicate catch-all handler and runtime plugin entries if `,c.jsx(t.code,{children:`setup(nitro)`}),` runs more than once.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsUiNitroVitePlugin(options?: CmsNitroVitePluginOptions)
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroVitePluginOptions`}),` — Plugin configuration:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`basePath?: string | null`}),` — Optional base URL path prefix (defaults to `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`csrf?: boolean | CmsNitroCsrfOptions`}),` — Optional CSRF protection configuration passed via `,c.jsx(t.code,{children:`runtimeConfig.cms`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — Optional PostgreSQL connection string (prefer `,c.jsx(t.code,{children:`DATABASE_URL`}),` or `,c.jsx(t.code,{children:`NITRO_CMS_CONNECTION_STRING`}),` at runtime).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`plugin?: boolean`}),` — Whether to auto-register `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),` (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`getters`,children:`Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBasePath(): string`}),` — Returns the normalized base URL path prefix (`,c.jsx(t.code,{children:`''`}),` for root `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDisplayBasePath(): string`}),` — Returns the display base URL path (`,c.jsx(t.code,{children:`'/'`}),` for root `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`plugin-lifecycle`,children:`Plugin Lifecycle`}),`
`,c.jsx(t.h4,{id:`init`,children:c.jsx(t.code,{children:`init`})}),`
`,c.jsxs(t.p,{children:[`Builds and returns the Vite plugin descriptor (`,c.jsx(t.code,{children:`name: 'cms-ui-nitro-vite-plugin'`}),`) containing the integrated `,c.jsx(t.code,{children:`nitro.setup`}),` hook.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsNitroVitePlugin`}),` — Vite plugin object ready for `,c.jsx(t.code,{children:`vite.config.ts`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const vitePlugin = new CmsUiNitroVitePlugin({ basePath: '/api/cms' }).init()
`})}),`
`,c.jsx(t.h4,{id:`setup`,children:c.jsx(t.code,{children:`setup`})}),`
`,c.jsxs(t.p,{children:[`Configures `,c.jsx(t.code,{children:`nitro.options.runtimeConfig.cms`}),`, registers `,c.jsx(t.code,{children:"{ route: `${basePath}/**`, handler: '@dxtmisha/cms-nitro/handler' }"}),` in `,c.jsx(t.code,{children:`nitro.options.handlers`}),`, and registers `,c.jsx(t.code,{children:`'@dxtmisha/cms-nitro/plugin'`}),` in `,c.jsx(t.code,{children:`nitro.options.plugins`}),` (unless `,c.jsx(t.code,{children:`plugin: false`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nitro: Nitro`}),` — Nitro build instance.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`CmsUiNitroVitePlugin`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const plugin = new CmsUiNitroVitePlugin({ basePath: '/cms' })
plugin.setup(nitro)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};