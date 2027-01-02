import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/dxtFunctionalPlugin - Unified Initialization`}),`
`,c.jsx(t.h1,{id:`dxtfunctionalplugin`,children:c.jsx(t.code,{children:`dxtFunctionalPlugin`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxtFunctionalPlugin`}),` is a Vue 3 plugin designed to centralize the configuration and initialization of all functional services (`,c.jsx(t.code,{children:`Api`}),`, `,c.jsx(t.code,{children:`Translate`}),`, `,c.jsx(t.code,{children:`Icons`}),`, `,c.jsx(t.code,{children:`Meta`}),`) in your application. It ensures that global singletons are properly set up before the app is mounted.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App`}),` — The Vue application instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: FunctionalPluginOptions`}),` — Configuration object for functional services.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Plugin<[options?: FunctionalPluginOptions]>`}),` — A Vue plugin object that integrates core functional logic into the application.`]}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsxs(t.p,{children:[`Add the plugin to your Vue application in `,c.jsx(t.code,{children:`main.ts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { dxtFunctionalPlugin } from '@dxtmisha/functional'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(dxtFunctionalPlugin, {
  api: { urlRoot: 'https://api.example.com' },
  metaSuffix: ' | My Portal',
  router
})

app.mount('#app')
`})}),`
`,c.jsx(t.h2,{id:`initialization-flow`,children:`Initialization Flow`}),`
`,c.jsx(t.p,{children:`When the plugin is installed, it performs the following steps in order:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Api`}),`: Calls `,c.jsx(t.code,{children:`Api.setConfig()`}),` with the provided `,c.jsx(t.code,{children:`ApiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Translate`}),`: Calls `,c.jsx(t.code,{children:`Translate.setConfig()`}),` with the provided `,c.jsx(t.code,{children:`TranslateConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Geo`}),`: Configures the default geographical location via `,c.jsx(t.code,{children:`GeoRef.setValueDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Icons`}),`: Calls `,c.jsx(t.code,{children:`Icons.setConfig()`}),` with `,c.jsx(t.code,{children:`IconsConfig`}),` and `,c.jsx(t.code,{children:`MediaSocial.addIcons()`}),` with `,c.jsx(t.code,{children:`InputSocialIcons`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Meta`}),`: Configures the default title suffix via `,c.jsx(t.code,{children:`useMeta().setSuffix()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Router`}),`: Registers the router instance in `,c.jsx(t.code,{children:`RouterItemRef`}),`, making it accessible globally.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ErrorCenter`}),`: Configures error causes (`,c.jsx(t.code,{children:`ErrorCenter.addList()`}),`), handlers (`,c.jsx(t.code,{children:`ErrorCenter.addHandlerList()`}),`), and callbacks (`,c.jsx(t.code,{children:`ErrorCenter.addCallback()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ComponentStorage`}),`: Registers the provided list of Vue components with default properties via `,c.jsx(t.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`executeUseGlobalInit`}),`: Triggers the batch initialization of all global singletons defined using `,c.jsx(t.code,{children:`executeUseGlobal`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(t.p,{children:`The plugin uses the following interfaces for configuration:`}),`
`,c.jsx(t.h3,{id:`functionalpluginoptions`,children:c.jsx(t.code,{children:`FunctionalPluginOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: ApiConfig`}),` — Configuration for the global `,c.jsx(t.code,{children:`Api`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translate?: TranslateConfig`}),` — Configuration for the global `,c.jsx(t.code,{children:`Translate`}),` service.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`location?: string | (() => string)`}),` — Default geographical location or language code for `,c.jsx(t.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: IconsConfig`}),` — Configuration for the global `,c.jsx(t.code,{children:`Icons`}),` registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`iconsSocial?: InputSocialIcons`}),` — Social icons configuration for `,c.jsx(t.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metaSuffix?: string`}),` — A string that will be appended to all page titles set via `,c.jsx(t.code,{children:`useMeta()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router?: Router`}),` — The Vue Router instance. If omitted, the plugin will attempt to extract it from `,c.jsx(t.code,{children:`app.config.globalProperties.$router`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — Predefined list of error causes for `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorHandlers?: ErrorCenterHandlerList`}),` — List of error handlers for `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCallbacks?: readonly ErrorCenterHandlerCallback[]`}),` — Global error callback functions for `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: ComponentStorageList`}),` — List of Vue components for registration in `,c.jsx(t.code,{children:`ComponentStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apiconfig`,children:c.jsx(t.code,{children:`ApiConfig`})}),`
`,c.jsx(t.p,{children:`Interface for API service configuration:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`urlRoot?: string`}),` — Base URL for API requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Default headers for all API requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefault?: Record<string, any>`}),` — Default request data to be sent with every request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — Hook called before every request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — Hook called after every request.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`translateconfig`,children:c.jsx(t.code,{children:`TranslateConfig`})}),`
`,c.jsx(t.p,{children:`Interface for translation service configuration:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — URL to the translation data script.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsName?: string`}),` — Key name in the local storage or state for translations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readApi?: boolean`}),` — Whether to read translations from the API.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`iconsconfig`,children:c.jsx(t.code,{children:`IconsConfig`})}),`
`,c.jsx(t.p,{children:`Interface for icon registry configuration:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Base URL for retrieving icon assets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: Record<string, IconsItem>`}),` — Object mapping icon names to their SVG content or loader.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};