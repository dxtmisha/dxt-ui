import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms/Functions/dxtCmsPlugin - CMS Vue Plugin`}),`
`,c.jsx(t.h1,{id:`dxtcmsplugin`,children:c.jsx(t.code,{children:`dxtCmsPlugin`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxtCmsPlugin`}),` is a Vue 3 plugin that initializes `,c.jsx(t.code,{children:`@dxtmisha/cms`}),` by delegating to `,c.jsx(t.code,{children:`initCms`}),`. It registers default CMS UI components, logical icons, 16-language translation dictionaries, API endpoint paths, and process-wide `,c.jsx(t.code,{children:`GlobalServer`}),` settings before the application mounts.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App`}),` — The Vue application instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsInitOptions`}),` — Optional CMS initialization configuration (defaults to `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Plugin<[options?: CmsInitOptions]>`}),` — A Vue 3 plugin object compatible with `,c.jsx(t.code,{children:`app.use(...)`}),`.`]}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsxs(t.p,{children:[`Register the plugin in `,c.jsx(t.code,{children:`main.ts`}),` before mounting the application:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { CmsGlobalKey, dxtCmsPlugin } from '@dxtmisha/cms'
import App from './App.vue'

const app = createApp(App)

app.use(dxtCmsPlugin, {
  apiBasePath: '/api/cms',
  global: {
    [CmsGlobalKey.title]: 'My Admin Panel',
    [CmsGlobalKey.passwordResetSms]: true
  }
})

app.mount('#app')
`})}),`
`,c.jsx(t.h2,{id:`initialization-flow`,children:`Initialization Flow`}),`
`,c.jsxs(t.p,{children:[`When installed, `,c.jsx(t.code,{children:`dxtCmsPlugin`}),` calls `,c.jsx(t.code,{children:`initCms(options)`}),`, which executes the following steps in order:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Components (`,c.jsx(t.code,{children:`initCmsComponents`}),`)`]}),` — Registers `,c.jsx(t.code,{children:`cmsComponentList`}),` in `,c.jsx(t.code,{children:`ComponentStorage`}),`, followed by optional `,c.jsx(t.code,{children:`options.components`}),` overrides.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Icons (`,c.jsx(t.code,{children:`initCmsIcons`}),`)`]}),` — Registers default logical CMS icons in `,c.jsx(t.code,{children:`CmsIcon`}),`, followed by optional `,c.jsx(t.code,{children:`options.icons`}),` overrides.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Translations (`,c.jsx(t.code,{children:`initCmsTranslate`}),`)`]}),` — Registers lazy translation loaders for all 16 locales and the default synchronous English dictionary, followed by optional `,c.jsx(t.code,{children:`options.translateFiles`}),` and `,c.jsx(t.code,{children:`options.translateLocations`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`API Paths (`,c.jsx(t.code,{children:`initCmsApiPath`}),`)`]}),` — Applies optional `,c.jsx(t.code,{children:`options.apiBasePath`}),` and `,c.jsx(t.code,{children:`options.apiPathList`}),` overrides to `,c.jsx(t.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Global Settings (`,c.jsx(t.code,{children:`initCmsGlobal`}),`)`]}),` — Stores merged `,c.jsx(t.code,{children:`CMS_GLOBAL_DEFAULTS`}),` and `,c.jsx(t.code,{children:`options.global`}),` values in `,c.jsx(t.code,{children:`GlobalServer`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(t.h3,{id:`cmsinitoptions`,children:c.jsx(t.code,{children:`CmsInitOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiBasePath?: string`}),` — Base CMS API path prefix override.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiPathList?: Readonly<CmsApiPathList>`}),` — Endpoint code-to-URL overrides for `,c.jsx(t.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: ComponentStorageList`}),` — Custom UI components registered after `,c.jsx(t.code,{children:`cmsComponentList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: Readonly<CmsIconList>`}),` — Custom logical icon overrides applied to `,c.jsx(t.code,{children:`CmsIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateFiles?: TranslateDataFile`}),` — Additional lazy translation file loaders registered after default `,c.jsx(t.code,{children:`translateList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Additional synchronous translation dictionaries by locale.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`global?: CmsGlobalOptions`}),` — Global process-wide configuration stored in `,c.jsx(t.code,{children:`GlobalServer`}),` (keyed by `,c.jsx(t.code,{children:`CmsGlobalKey`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};