import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms/Functions/dxtCmsPlugin - CMS Vue Plugin`}),`
`,c.jsx(n.h1,{id:`dxtcmsplugin`,children:c.jsx(n.code,{children:`dxtCmsPlugin`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxtCmsPlugin`}),` is a Vue 3 plugin that initializes `,c.jsx(n.code,{children:`@dxtmisha/cms`}),` by delegating to `,c.jsx(n.code,{children:`initCms`}),`. It registers default CMS UI components, logical icons, 16-language translation dictionaries, API endpoint paths, and process-wide `,c.jsx(n.code,{children:`GlobalServer`}),` settings before the application mounts.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App`}),` — The Vue application instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsInitOptions`}),` — Optional CMS initialization configuration (defaults to `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Plugin<[options?: CmsInitOptions]>`}),` — A Vue 3 plugin object compatible with `,c.jsx(n.code,{children:`app.use(...)`}),`.`]}),`
`,c.jsx(n.h2,{id:`installation`,children:`Installation`}),`
`,c.jsxs(n.p,{children:[`Register the plugin in `,c.jsx(n.code,{children:`main.ts`}),` before mounting the application:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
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
`,c.jsx(n.h2,{id:`initialization-flow`,children:`Initialization Flow`}),`
`,c.jsxs(n.p,{children:[`When installed, `,c.jsx(n.code,{children:`dxtCmsPlugin`}),` calls `,c.jsx(n.code,{children:`initCms(options)`}),`, which executes the following steps in order:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Components (`,c.jsx(n.code,{children:`initCmsComponents`}),`)`]}),` — Registers `,c.jsx(n.code,{children:`cmsComponentList`}),` in `,c.jsx(n.code,{children:`ComponentStorage`}),`, followed by optional `,c.jsx(n.code,{children:`options.components`}),` overrides.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Icons (`,c.jsx(n.code,{children:`initCmsIcons`}),`)`]}),` — Registers default logical CMS icons in `,c.jsx(n.code,{children:`CmsIcon`}),`, followed by optional `,c.jsx(n.code,{children:`options.icons`}),` overrides.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Translations (`,c.jsx(n.code,{children:`initCmsTranslate`}),`)`]}),` — Registers lazy translation loaders for all 16 locales and the default synchronous English dictionary, followed by optional `,c.jsx(n.code,{children:`options.translateFiles`}),` and `,c.jsx(n.code,{children:`options.translateLocations`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`API Paths (`,c.jsx(n.code,{children:`initCmsApiPath`}),`)`]}),` — Applies optional `,c.jsx(n.code,{children:`options.apiBasePath`}),` and `,c.jsx(n.code,{children:`options.apiPathList`}),` overrides to `,c.jsx(n.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Global Settings (`,c.jsx(n.code,{children:`initCmsGlobal`}),`)`]}),` — Stores merged `,c.jsx(n.code,{children:`CMS_GLOBAL_DEFAULTS`}),` and `,c.jsx(n.code,{children:`options.global`}),` values in `,c.jsx(n.code,{children:`GlobalServer`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(n.h3,{id:`cmsinitoptions`,children:c.jsx(n.code,{children:`CmsInitOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiBasePath?: string`}),` — Base CMS API path prefix override.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiPathList?: Readonly<CmsApiPathList>`}),` — Endpoint code-to-URL overrides for `,c.jsx(n.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: ComponentStorageList`}),` — Custom UI components registered after `,c.jsx(n.code,{children:`cmsComponentList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: Readonly<CmsIconList>`}),` — Custom logical icon overrides applied to `,c.jsx(n.code,{children:`CmsIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateFiles?: TranslateDataFile`}),` — Additional lazy translation file loaders registered after default `,c.jsx(n.code,{children:`translateList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Additional synchronous translation dictionaries by locale.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`global?: CmsGlobalOptions`}),` — Global process-wide configuration stored in `,c.jsx(n.code,{children:`GlobalServer`}),` (keyed by `,c.jsx(n.code,{children:`CmsGlobalKey`}),`).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};